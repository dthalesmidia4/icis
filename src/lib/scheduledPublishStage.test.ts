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
