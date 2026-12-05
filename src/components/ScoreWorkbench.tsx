"use client";
import { useEffect, useState } from "react";
import { Ring } from "./ui";
import { supabaseBrowser } from "@/lib/supabase/client";
type Driver = { dimension: string; label: string; delta: number };
type Asset = { id: string; score: number; band: string; content: string; drivers: Driver[]; issues: string[] };
type Version = { id?: string; text: string; score: number; lift: number; rank: number; violations: string[] };
const CH = ["Email", "Web banner", "Push", "SMS", "Social ad", "Pop-up"];
export function ScoreWorkbench() {
  const [text, setText] = useState(""); const [channel, setChannel] = useState("Email"); const [ruleId, setRuleId] = useState("");
  const [rules, setRules] = useState<{ id: string; name: string }[]>([]);
  const [asset, setAsset] = useState<Asset | null>(null); const [versions, setVersions] = useState<Version[]>([]);
  const [busy, setBusy] = useState<"" | "score" | "opt">(""); const [err, setErr] = useState(""); const [left, setLeft] = useState<number | null>(null);
  useEffect(() => { supabaseBrowser().from("piq_brand_rules").select("id,name").then(({ data }) => setRules(data ?? [])); }, []);
  async function call(url: string, body: object) { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || `Request failed (${r.status})`); return j; }
  async function score() { setErr(""); setBusy("score"); setVersions([]); try { const j = await call("/api/score", { text, channel }); setAsset({ ...j.asset, ...j.result }); setLeft(j.remaining); } catch (e) { setErr((e as Error).message); } setBusy(""); }
  async function optimize() { if (!asset) return; setErr(""); setBusy("opt"); try { const j = await call("/api/optimize", { assetId: asset.id, ruleId: ruleId || undefined }); setVersions(j.versions); setLeft(j.remaining); } catch (e) { setErr((e as Error).message); } setBusy(""); }
  return (
    <div className="grid max-w-[1100px] gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div><label className="label" htmlFor="t">Your message</label><textarea id="t" value={text} onChange={(e) => setText(e.target.value)} rows={7} maxLength={2000} className="input resize-none" placeholder="Hello there. Your closet is calling. Complete your order now." /><p className="mt-1 text-right text-[12px] text-mute">{text.length}/2000</p></div>
        <div className="grid grid-cols-2 gap-3"><div><label className="label" htmlFor="c">Channel</label><select id="c" className="input" value={channel} onChange={(e) => setChannel(e.target.value)}>{CH.map((c) => <option key={c}>{c}</option>)}</select></div><div><label className="label" htmlFor="r">Brand rules</label><select id="r" className="input" value={ruleId} onChange={(e) => setRuleId(e.target.value)}><option value="">None</option>{rules.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div></div>
        <button className="btn w-full" onClick={score} disabled={busy !== "" || text.trim().length < 3}>{busy === "score" ? "Scoring…" : "Score it · 1 credit"}</button>
        {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-brand">{err}</p>}
        {left !== null && <p className="text-[13px] text-mute">{left} credits remaining.</p>}
      </div>
      <div className="space-y-4">
        {!asset && <div className="rounded-3xl border border-dashed border-black/20 p-10 text-center text-mute">Your score and its drivers will appear here.</div>}
        {asset && <div className="window p-6"><div className="flex items-center gap-5"><Ring value={asset.score} size={88} /><div><p className="text-[22px] font-bold text-navy">{asset.band}</p><p className="text-[13px] text-mute">Rule-based estimate, same input gives the same score.</p></div></div>
          <ul className="mt-5 space-y-2 text-[14px]">{asset.drivers.map((d, i) => <li key={i} className="flex justify-between border-t border-black/5 pt-2"><span><b className="text-navy">{d.dimension}</b> · {d.label}</span><b className={d.delta >= 0 ? "text-[#237804]" : "text-brand"}>{d.delta > 0 ? "+" : ""}{d.delta}</b></li>)}</ul>
          {asset.issues.length > 0 && <div className="mt-5 rounded-xl bg-wash p-4 text-[14px]"><p className="mb-1 font-bold text-navy">Fix first</p><ul className="list-disc pl-5">{asset.issues.map((i) => <li key={i}>{i}</li>)}</ul></div>}
          <button className="btn mt-5 w-full" onClick={optimize} disabled={busy !== ""}>{busy === "opt" ? "Writing 5 versions…" : "Optimize with AI · 3 credits"}</button></div>}
        {versions.map((v) => <div key={v.rank} className={`flex gap-4 rounded-2xl border bg-white p-4 ${v.rank === 1 ? "border-teal" : "border-black/10"}`}><Ring value={v.score} size={52} label={false} /><div className="min-w-0 flex-1"><p className="font-mono text-[10px] uppercase tracking-wider text-teal">#{v.rank} · {v.lift >= 0 ? "+" : ""}{v.lift}% relative</p><p className="mt-1 text-[15px] text-navy">{v.text}</p>{v.violations.map((x) => <p key={x} className="mt-1 text-[12px] text-brand">⚠ {x}</p>)}<button className="mt-2 text-[13px] font-medium text-blue" onClick={() => navigator.clipboard.writeText(v.text)}>Copy</button></div></div>)}
      </div>
    </div>
  );
}
