import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/credits";
import { ScanForm } from "@/components/ScanForm";
export default async function ScanPage() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const acct = await getAccount(sb, user!.id);
  const cap = acct.sub?.plan === "scale" ? 500 : acct.sub?.plan === "growth" ? 100 : 0;
  const { data: scans } = await sb.from("piq_scans").select("*").order("created_at", { ascending: false }).limit(20);
  return (<div><h1 className="text-[32px] font-bold tracking-tight text-navy">Market Scan</h1><p className="mb-8 mt-2 max-w-[640px] text-mute">Score many messages at once and see the weakest first.</p>
    {cap === 0 ? <div className="max-w-[640px] rounded-2xl border border-black/10 bg-white p-8"><p className="font-bold text-navy">Market Scan is on the Growth and Scale plans.</p><Link href="/dashboard/billing" className="btn mt-4">See plans</Link></div> : <ScanForm cap={cap} />}
    {scans && scans.length > 0 && <><h2 className="mb-3 mt-12 text-[20px] font-bold text-navy">Past scans</h2><div className="max-w-[760px] divide-y divide-black/5 rounded-2xl border border-black/10 bg-white">{scans.map((s) => <Link key={s.id} href={`/dashboard/scan/${s.id}`} className="flex justify-between p-4 hover:bg-wash"><span className="font-medium text-navy">{s.name}</span><span className="text-[13px] text-mute">{s.asset_count} assets · avg {s.avg_score}</span></Link>)}</div></>}</div>);
}
