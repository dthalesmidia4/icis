import { describe, it, expect } from "vitest";
import { collectOperationalDispatchIds, isOutOfOperationalBoard } from "./scheduledPublishStage";
import { countOperationalDemands } from "./operationalCount";

const TODAY = "2026-12-04";
const U = "leticia";

describe("publicar × dispatch ativo", () => {
  it("publicar sem dispatch fica visível e conta na fila", () => {
    const row = { id: "a", current_function_key: "publicar", assigned_to: U };
    expect(isOutOfOperationalBoard(row, new Set(), TODAY)).toBe(false);
    const c = countOperationalDemands([row], U, new Set(), TODAY);
    expect(c.operationalDemandCount).toBe(1);
    expect(c.scheduledDemandCount).toBe(0);
  });
  it("publicar com dispatch ativo fica oculto e conta como agendado", () => {
    const row = { id: "b", current_function_key: "publicar", assigned_to: U };
    const ids = new Set(["b"]);
    expect(isOutOfOperationalBoard(row, ids, TODAY)).toBe(true);
    const c = countOperationalDemands([row], U, ids, TODAY);
    expect(c.scheduledDemandCount).toBe(1);
    expect(c.operationalDemandCount).toBe(0);
  });
  it("revisar_publicacao com data futura fica oculta", () => {
    const row = { id: "c", current_function_key: "revisar_publicacao", publish_date: "2026-12-10", assigned_to: U };
    expect(isOutOfOperationalBoard(row, new Set(), TODAY)).toBe(true);
    expect(countOperationalDemands([row], U, new Set(), TODAY).scheduledDemandCount).toBe(1);
  });
  it("15 publicar sem dispatch + 23 normais = 38 na fila", () => {
    const rows = [
      ...Array.from({ length: 15 }, (_, i) => ({ id: `p${i}`, current_function_key: "publicar", assigned_to: U })),
      ...Array.from({ length: 23 }, (_, i) => ({ id: `n${i}`, current_function_key: "design", assigned_to: U })),
    ];
    expect(countOperationalDemands(rows, U, new Set(), TODAY).operationalDemandCount).toBe(38);
  });
});

import { isReadyPlannedPublish } from "./scheduledPublishStage";
describe("publicar pronto (anexo final + data futura)", () => {
  const T = "2026-12-14";
  const att = [{ url: "https://x/a.png", name: "a.png" }];
  it("Yön ANO NOVO: publicar + 1 anexo + 01/01/2027 sem dispatch sai da fila", () => {
    const r = { id: "e25b", current_function_key: "publicar", publish_date: "2027-01-01", attachments: att };
    expect(isReadyPlannedPublish(r, T)).toBe(true);
    expect(isOutOfOperationalBoard(r, new Set(), T)).toBe(true);
  });
  it("sem anexo, só referência vazia ou sem data continua na fila", () => {
    expect(isOutOfOperationalBoard({ id: "a", current_function_key: "publicar", publish_date: "2027-01-01", attachments: [] }, new Set(), T)).toBe(false);
    expect(isOutOfOperationalBoard({ id: "b", current_function_key: "publicar", publish_date: null, attachments: att }, new Set(), T)).toBe(false);
    expect(isOutOfOperationalBoard({ id: "c", current_function_key: "publicar", publish_date: "2027-01-01", attachments: [{ url: "" }] }, new Set(), T)).toBe(false);
  });
  it("dia da publicação ou atrasado volta à fila sem dispatch", () => {
    expect(isOutOfOperationalBoard({ id: "d", current_function_key: "publicar", publish_date: T, attachments: att }, new Set(), T)).toBe(false);
    expect(isOutOfOperationalBoard({ id: "e", current_function_key: "publicar", publish_date: "2026-12-01", attachments: att }, new Set(), T)).toBe(false);
  });
  it("Natal com dispatch scheduled fica oculto; outra etapa com anexo não", () => {
    expect(isOutOfOperationalBoard({ id: "b60a", current_function_key: "publicar", publish_date: T }, new Set(["b60a"]), T)).toBe(true);
    expect(isReadyPlannedPublish({ current_function_key: "criar_arte", publish_date: "2027-01-01", attachments: att }, T)).toBe(false);
  });
  it("revisar_publicacao futura continua oculta e conta como agendada", () => {
    const rows = [
      { id: "r", assigned_to: "u", current_function_key: "revisar_publicacao", publish_date: "2027-01-01" },
      { id: "p", assigned_to: "u", current_function_key: "publicar", publish_date: "2027-01-01", attachments: att },
      { id: "q", assigned_to: "u", current_function_key: "publicar", publish_date: "2027-01-01" },
    ];
    const c = countOperationalDemands(rows as any, "u", new Set(), T);
    expect(c.scheduledDemandCount).toBe(2);
    expect(c.operationalDemandCount).toBe(1);
  });
});

describe("último dispatch e prioridade operacional", () => {
  const row = { id: "checkup", assigned_to: U, current_function_key: "publicar", publish_date: "2026-12-28", attachments: [{ url: "final.png" }] };
  const dispatch = (status: string, updated_at = "2026-12-14T12:00:00Z", created_at = updated_at) => ({ card_id: row.id, status, updated_at, created_at });

  it.each(["failed", "cancelled"])("%s mais recente restaura publicação e conferência futura na fila", (status) => {
    const sets = collectOperationalDispatchIds([dispatch(status)]);
    expect(sets.failedOrCancelledDispatchIds.has(row.id)).toBe(true);
    for (const current_function_key of ["publicar", "revisar_publicacao"]) {
      expect(isOutOfOperationalBoard({ ...row, current_function_key }, sets.activeDispatchIds, TODAY, sets.failedOrCancelledDispatchIds)).toBe(false);
    }
    expect(countOperationalDemands([row], U, sets.activeDispatchIds, TODAY, sets.failedOrCancelledDispatchIds)).toMatchObject({ operationalDemandCount: 1, scheduledDemandCount: 0 });
  });

  it.each(["scheduled", "dispatching"])("qualquer %s ativo prevalece mesmo com falha mais nova", (status) => {
    const sets = collectOperationalDispatchIds([dispatch(status, "2026-12-13T12:00:00Z"), dispatch("failed")]);
    expect(sets.activeDispatchIds.has(row.id)).toBe(true);
    expect(sets.failedOrCancelledDispatchIds.size).toBe(0);
    expect(isOutOfOperationalBoard({ ...row, dispatch_status: "cancelled" }, sets.activeDispatchIds, TODAY, new Set([row.id]))).toBe(true);
  });

  it.each(["published", "scheduled"])("cancelamento histórico seguido de %s não bloqueia, em qualquer ordem", (status) => {
    const rows = [dispatch("cancelled", "2026-12-12T12:00:00Z"), dispatch(status)];
    for (const list of [rows, [...rows].reverse()]) {
      const sets = collectOperationalDispatchIds(list);
      expect(sets.failedOrCancelledDispatchIds.size).toBe(0);
      expect(isOutOfOperationalBoard(row, sets.activeDispatchIds, TODAY, sets.failedOrCancelledDispatchIds)).toBe(true);
    }
  });

  it("usa updated_at e desempata por created_at; aceita created_at sem atualização", () => {
    expect(collectOperationalDispatchIds([
      dispatch("published", "2026-12-13T12:00:00Z", "2026-12-13T12:00:00Z"),
      dispatch("cancelled", "2026-12-14T12:00:00Z", "2026-12-12T12:00:00Z"),
    ]).failedOrCancelledDispatchIds.has(row.id)).toBe(true);
    expect(collectOperationalDispatchIds([
      dispatch("cancelled", "2026-12-14T12:00:00Z", "2026-12-12T12:00:00Z"),
      dispatch("published", "2026-12-14T12:00:00Z", "2026-12-13T12:00:00Z"),
    ]).failedOrCancelledDispatchIds.size).toBe(0);
    expect(collectOperationalDispatchIds([{ ...dispatch("failed"), updated_at: null }]).failedOrCancelledDispatchIds.has(row.id)).toBe(true);
  });

  it("sem dispatch, publicação futura com mídia continua oculta", () => {
    const sets = collectOperationalDispatchIds([]);
    expect(isOutOfOperationalBoard(row, sets.activeDispatchIds, TODAY, sets.failedOrCancelledDispatchIds)).toBe(true);
  });

  it("status de falha conhecido na própria demanda também restaura conferência futura", () => {
    expect(isOutOfOperationalBoard({ ...row, current_function_key: "revisar_publicacao", dispatch_status: "failed" }, new Set(), TODAY)).toBe(false);
  });
});
