import type { SupabaseClient } from "@supabase/supabase-js";
const MISSING = ["42P01", "PGRST205", "42501"];
export async function getAccount(sb: SupabaseClient, userId: string) {
  const { data: sub, error } = await sb.from("piq_subscriptions").select("*").eq("user_id", userId).eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle();
  let used = 0; let e2 = null as { code?: string } | null;
  if (sub) {
    const r = await sb.from("piq_usage_events").select("credits").eq("user_id", userId).gte("created_at", sub.created_at);
    e2 = r.error; used = (r.data ?? []).reduce((a: number, x: { credits: number }) => a + x.credits, 0);
  }
  const dbMissing = [error, e2].some((e) => e && MISSING.includes(e.code ?? ""));
  const total = sub?.credits_total ?? 0;
  const expired = sub?.current_period_end ? new Date(sub.current_period_end) < new Date() : false;
  return { sub, total, used, remaining: expired ? 0 : Math.max(0, total - used), expired, dbMissing };
}
