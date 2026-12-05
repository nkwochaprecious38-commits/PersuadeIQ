import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/credits";
import { planById } from "@/lib/plans";
import { Ring } from "@/components/ui";
export default async function Overview() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const uid = user!.id;
  const acct = await getAccount(sb, uid); const plan = planById(acct.sub?.plan);
  const { data: assets } = await sb.from("piq_assets").select("id,title,channel,score,band,kind,created_at").eq("user_id", uid).order("created_at", { ascending: false }).limit(6);
  const { count: n } = await sb.from("piq_assets").select("id", { count: "exact", head: true }).eq("user_id", uid).eq("kind", "draft");
  const all = assets ?? []; const avg = all.length ? Math.round(all.reduce((a, x) => a + (x.score ?? 0), 0) / all.length) : null;
  const name = (user!.user_metadata?.full_name as string | undefined)?.split(" ")[0];
  return (<div className="max-w-[1000px]">
    <h1 className="text-[32px] font-bold tracking-tight text-navy">{name ? `Hi ${name}, ` : ""}let’s find your weakest message.</h1>
    <div className="mt-8 grid gap-4 md:grid-cols-4">{[["Credits left", `${acct.remaining}/${acct.total}`], ["Messages scored", String(n ?? 0)], ["Recent average", avg === null ? "–" : `${avg}/100`], ["Plan", plan.name]].map(([a, b]) => <div key={a} className="rounded-2xl border border-black/10 bg-white p-5"><p className="text-[12px] text-mute">{a}</p><p className="mt-1 text-[26px] font-bold text-navy">{b}</p></div>)}</div>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/dashboard/score" className="btn">Score a message</Link><Link href="/dashboard/scan" className="btn-ghost">Run a Market Scan</Link>{plan.id === "trial" && <Link href="/dashboard/billing" className="btn-ghost">Upgrade</Link>}</div>
    <h2 className="mt-12 text-[20px] font-bold text-navy">Recent activity</h2>
    <div className="mt-4 divide-y divide-black/5 rounded-2xl border border-black/10 bg-white">{all.length === 0 ? <p className="p-8 text-center text-mute">Nothing yet. Score your first message to see it here.</p> : all.map((a) => <Link key={a.id} href="/dashboard/library" className="flex items-center gap-4 p-4 hover:bg-wash"><Ring value={a.score} size={44} label={false} /><div className="min-w-0 flex-1"><p className="truncate font-medium text-navy">{a.title}</p><p className="text-[13px] text-mute">{a.channel} · {a.kind === "rewrite" ? "Rewrite" : "Draft"} · {new Date(a.created_at).toLocaleDateString()}</p></div><span className="chip">{a.band}</span></Link>)}</div>
  </div>);
}
