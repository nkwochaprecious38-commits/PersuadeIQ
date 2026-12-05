import { supabaseServer } from "@/lib/supabase/server"; import { getAccount } from "@/lib/credits";
export default async function Usage() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const a = await getAccount(sb, user!.id);
  const { data } = await sb.from("piq_usage_events").select("*").order("created_at", { ascending: false }).limit(50); const pct = a.total ? Math.min(100, (a.used / a.total) * 100) : 0;
  return (<div className="max-w-[760px]"><h1 className="text-[32px] font-bold tracking-tight text-navy">Usage</h1>
    <div className="mt-6 rounded-2xl border border-black/10 bg-white p-6"><div className="flex justify-between text-[14px]"><span className="font-medium text-navy">{a.used} of {a.total} credits used</span><span className="text-mute">{a.remaining} left</span></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-black/5"><div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} /></div>{a.sub?.current_period_end && <p className="mt-3 text-[13px] text-mute">{a.expired ? "Expired" : "Resets/ends"} {new Date(a.sub.current_period_end).toLocaleDateString()}</p>}</div>
    <div className="mt-6 divide-y divide-black/5 rounded-2xl border border-black/10 bg-white">{(data ?? []).length === 0 ? <p className="p-8 text-center text-mute">No usage yet.</p> : data!.map((e) => <div key={e.id} className="flex justify-between p-4 text-[14px]"><span className="capitalize text-navy">{e.action}</span><span className="text-mute">−{e.credits} · {new Date(e.created_at).toLocaleString()}</span></div>)}</div></div>);
}
