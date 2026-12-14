import { describe, it, expect, vi, beforeEach } from "vitest";

const rpc = vi.fn();
const maybeSingle = vi.fn();
vi.mock("@/integrations/supabase/client", () => {
  const chain: any = { select: () => chain, eq: () => chain, maybeSingle: () => maybeSingle() };
  return { supabase: { rpc: (...a: any[]) => rpc(...a), from: () => chain } };
});

import { previewStageForAssignee, hydrateStagePreviewCard } from "./demandTransition";
import { evaluateReassign } from "./reassignDemand";

const ID = "e25b0640-6fd2-4254-a44f-f0b745695e88";
beforeEach(() => { rpc.mockReset(); maybeSingle.mockReset(); });

describe("transferência com contexto incompleto", () => {
  it("tipo/área/origem reais do banco chegam ao RPC", async () => {
    maybeSingle.mockResolvedValue({ data: { demand_type_key: "desenvolvimento", work_area: "sistemas", origin: "cliente", current_function_key: "desenvolver" }, error: null });
    rpc.mockResolvedValue({ data: "testar", error: null });
    await previewStageForAssignee({ tenantId: "t", card: { id: ID, current_function_key: "desenvolver" }, userId: "eric" });
    const args = rpc.mock.calls[0][1];
    expect(args._demand_type_key).toBe("desenvolvimento");
    expect(args._work_area).toBe("sistemas");
    expect(args._origin).toBe("cliente");
  });
  it("erro de leitura vira mensagem clara no evaluateReassign, sem chamar o kernel", async () => {
    maybeSingle.mockResolvedValue({ data: null, error: { message: "permission denied" } });
    const r = await evaluateReassign({ tenantId: "t", card: { id: ID, current_function_key: "desenvolver" } as any, newAssignedTo: "eric", skipSuggestion: true });
    expect(r.allowed).toBe(false);
    expect(r.message).toContain("permission denied");
    expect(rpc).not.toHaveBeenCalled();
  });
  it("kernel sem etapa continua bloqueando (guard mantido)", async () => {
    maybeSingle.mockResolvedValue({ data: { demand_type_key: "post", work_area: "midia", origin: null }, error: null });
    rpc.mockResolvedValue({ data: null, error: null });
    const r = await evaluateReassign({ tenantId: "t", card: { id: ID, current_function_key: "revisar" } as any, newAssignedTo: "x", skipSuggestion: true });
    expect(r.allowed).toBe(false);
    expect(r.message).toContain("nenhuma etapa");
  });
  it("card sem id (rascunho) não consulta o banco", async () => {
    const r = await hydrateStagePreviewCard("t", { id: "", demand_type_key: null });
    expect(r.ok).toBe(true);
    expect(maybeSingle).not.toHaveBeenCalled();
  });
});
