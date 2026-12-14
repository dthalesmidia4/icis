import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useRealtimeScheduledDispatches, useDebouncedCallback } from "@/hooks/realtime";
import { collectOperationalDispatchIds, OPERATIONAL_DISPATCH_STATUSES } from "@/lib/scheduledPublishStage";

/**
 * Retorna um Set com os `card_id` (demands.id) que possuem um dispatch
 * de publicação atualmente ativo (status `scheduled` ou `dispatching`)
 * no tenant informado. Reagem em tempo real a mudanças na tabela
 * `scheduled_publication_dispatches`.
 * Também identifica o último failed/cancelled por card, somente sem ativo.
 */
export function useActiveDispatchIds(tenantId: string | null | undefined) {
  const [dispatchIds, setDispatchIds] = useState(() => collectOperationalDispatchIds([]));
  const [loading, setLoading] = useState(true);

  const fetchIds = useCallback(async () => {
    if (!tenantId) {
      setDispatchIds(collectOperationalDispatchIds([]));
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from("scheduled_publication_dispatches")
      .select("card_id,status,updated_at,created_at")
      .eq("tenant_id", tenantId)
      .in("status", OPERATIONAL_DISPATCH_STATUSES);
    if (error) {
      console.error("[useActiveDispatchIds] fetch error", error);
      setLoading(false);
      return;
    }
    setDispatchIds(collectOperationalDispatchIds(data || []));
    setLoading(false);
  }, [tenantId]);

  useEffect(() => {
    setLoading(true);
    fetchIds();
  }, [fetchIds]);

  const debouncedRefetch = useDebouncedCallback(() => {
    fetchIds();
  }, 250);

  useRealtimeScheduledDispatches({
    tenantId: tenantId || null,
    enabled: !!tenantId,
    onChange: () => debouncedRefetch(),
  });

  return { ...dispatchIds, count: dispatchIds.activeDispatchIds.size, loading };
}
