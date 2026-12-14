/**
 * ETAPA CANÔNICA DE PUBLICAÇÃO AGENDADA.
 *
 * `publicar` SEM dispatch ativo = pendente de agendamento e continua na fila
 * operacional; COM dispatch ativo = já agendado e sai da fila (Home → Agendamentos). A comparação é feita SEMPRE pela
 * `function_key` estável, nunca pelo label exibido.
 *
 * Nada é excluído/alterado no banco — apenas não é renderizado/contado ali.
 */

/** `function_key` da etapa de publicação agendada (área Mídia). */
export const SCHEDULED_PUBLISH_FUNCTION_KEY = "publicar";

/** `function_key` da conferência pós-agendamento. */
export const REVIEW_PUBLISH_FUNCTION_KEY = "revisar_publicacao";

export const OPERATIONAL_DISPATCH_STATUSES = ["scheduled", "dispatching", "failed", "cancelled", "published"];

interface OperationalDispatchRow {
  card_id: string;
  status: string;
  updated_at?: string | null;
  created_at?: string | null;
}

/** Active means ANY active dispatch; failures only apply to the latest dispatch. */
export function collectOperationalDispatchIds(rows: readonly OperationalDispatchRow[]) {
  const activeDispatchIds = new Set<string>();
  const failedOrCancelledDispatchIds = new Set<string>();
  const latest = new Map<string, OperationalDispatchRow>();
  const timestamp = (value?: string | null) => {
    const ts = Date.parse(value || "");
    return Number.isFinite(ts) ? ts : 0;
  };
  for (const row of rows) {
    if (!row.card_id) continue;
    if (row.status === "scheduled" || row.status === "dispatching") activeDispatchIds.add(row.card_id);
    const previous = latest.get(row.card_id);
    const updated = timestamp(row.updated_at || row.created_at);
    const previousUpdated = previous ? timestamp(previous.updated_at || previous.created_at) : -1;
    if (!previous || updated > previousUpdated ||
      (updated === previousUpdated && timestamp(row.created_at) > timestamp(previous.created_at))) {
      latest.set(row.card_id, row);
    }
  }
  for (const row of latest.values()) {
    if (!activeDispatchIds.has(row.card_id) && (row.status === "failed" || row.status === "cancelled")) {
      failedOrCancelledDispatchIds.add(row.card_id);
    }
  }
  return { activeDispatchIds, failedOrCancelledDispatchIds };
}

export function isScheduledPublishStageKey(key: string | null | undefined): boolean {
  return (key ?? null) === SCHEDULED_PUBLISH_FUNCTION_KEY;
}

/** Aceita qualquer objeto com `current_function_key`. */
export function isScheduledPublishStage(
  row: { current_function_key?: string | null } | null | undefined,
): boolean {
  return isScheduledPublishStageKey(row?.current_function_key ?? null);
}

/** Data de hoje (YYYY-MM-DD) no fuso do expediente. */
export function operationalToday(
  now: Date = new Date(),
  tz = "America/Sao_Paulo",
): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * `revisar_publicacao` = já agendado, aguardando a data para o responsável
 * conferir. Antes da data de publicação o card NÃO polui a coluna nem entra
 * em contagem; no dia da publicação (ou depois) volta a ser um card normal.
 * Sem `publish_date` nada é escondido.
 */
export function isPendingScheduledReview(
  row: { current_function_key?: string | null; publish_date?: string | null } | null | undefined,
  today: string = operationalToday(),
): boolean {
  if ((row?.current_function_key ?? null) !== REVIEW_PUBLISH_FUNCTION_KEY) return false;
  const publishDate = row?.publish_date ?? null;
  if (!publishDate) return false;
  return publishDate.slice(0, 10) > today;
}

/**
 * Predicado único usado pela Visão Geral (cards, agrupamentos, contadores,
 * reordenação e busca): ativo prevalece; último failed/cancelled sem ativo
 * exige ação. Nos demais casos, publicação pronta ou conferência futura sai da fila.
 */
export function isOutOfOperationalBoard(
  row: { id: string; current_function_key?: string | null; publish_date?: string | null; attachments?: unknown; dispatch_status?: string | null },
  activeDispatchIds?: Set<string> | ReadonlySet<string> | null,
  today?: string,
  failedOrCancelledDispatchIds?: ReadonlySet<string> | null,
): boolean {
  if (activeDispatchIds?.has(row.id)) return true;
  if (failedOrCancelledDispatchIds?.has(row.id) || row.dispatch_status === "failed" || row.dispatch_status === "cancelled") return false;
  if (isPendingScheduledReview(row, today)) return true;
  if (isReadyPlannedPublish(row, today)) return true;
  return false;
}


/** Anexo final válido (attachments, nunca reference_attachments): precisa de url/path. */
export function hasFinalAttachments(attachments: unknown): boolean {
  if (!Array.isArray(attachments)) return false;
  return attachments.some((a: any) => {
    if (!a || typeof a !== "object") return false;
    const ref = a.url ?? a.path ?? a.file_url ?? a.storage_path;
    return typeof ref === "string" && ref.trim().length > 0;
  });
}

/**
 * `publicar` com mídia final e data futura válida = pronto, só aguardando o
 * agendamento. Sai da fila operacional e aparece em Conteúdos agendados como
 * "Aguardando agendamento". No dia da publicação (ou atrasado) volta à fila.
 * Sem anexo final ou sem data válida continua na fila.
 */
export function isReadyPlannedPublish(
  row: { current_function_key?: string | null; publish_date?: string | null; attachments?: unknown; dispatch_status?: string | null } | null | undefined,
  today: string = operationalToday(),
): boolean {
  if (!isScheduledPublishStage(row)) return false;
  // Falha/cancelamento conhecido sem dispatch ativo: precisa de ação, não esconder.
  if (row?.dispatch_status === "failed" || row?.dispatch_status === "cancelled") return false;
  const d = (row?.publish_date ?? "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  if (d <= today) return false;
  return hasFinalAttachments(row?.attachments);
}
