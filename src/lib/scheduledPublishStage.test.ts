import { describe, it, expect } from "vitest";
import { isOutOfOperationalBoard } from "./scheduledPublishStage";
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
