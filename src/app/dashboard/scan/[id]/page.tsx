import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { Pill } from "@/components/mocks";
export default async function ScanResult({ params }: { params: { id: string } }) {
  const sb = supabaseServer(); const { data: scan } = await sb.from("piq_scans").select("*").eq("id", params.id).maybeSingle(); if (!scan) notFound();
  const { data: items } = await sb.from("piq_scan_items").select("*").eq("scan_id", params.id).order("rank");
  const weak = (items ?? []).filter((i) => i.score < 45).length;
  return (<div className="max-w-[1000px]"><h1 className="text-[32px] font-bold tracking-tight text-navy">{scan.name}</h1>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{[["Assets scored", scan.asset_count], ["Average score", scan.avg_score], ["Act now (score < 45)", weak]].map(([a, b]) => <div key={String(a)} className="rounded-2xl border border-black/10 bg-white p-5"><p className="text-[12px] text-mute">{a}</p><p className="text-[28px] font-bold text-navy">{b}</p></div>)}</div>
    <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white"><table className="w-full text-[14px]"><thead className="bg-wash text-left text-[12px] text-mute"><tr><th className="p-3">Rank</th><th>Message</th><th>Channel</th><th>Score</th><th>Why</th></tr></thead><tbody>{(items ?? []).map((i) => <tr key={i.id} className="border-t border-black/5 align-top"><td className="p-3">{i.rank}</td><td className="max-w-[320px] py-3 pr-3">{i.content}</td><td>{i.channel}</td><td><Pill tone={i.score < 45 ? "red" : i.score >= 60 ? "green" : "gray"}>{i.score} · {i.band}</Pill></td><td className="max-w-[260px] py-3 pr-3 text-[13px] text-mute">{(i.issues as string[])[0] ?? "No major issues"}</td></tr>)}</tbody></table></div></div>);
}
