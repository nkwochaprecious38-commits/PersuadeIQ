"use client";
import { useState } from "react"; import { useRouter } from "next/navigation";
export function ScanForm({ cap }: { cap: number }) {
  const router = useRouter(); const [name, setName] = useState(""); const [raw, setRaw] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const parse = (s: string) => s.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => { const m = l.match(/^"?([^",|]{2,20})"?\s*[|,]\s*(.+)$/); return m && /^(email|web|push|sms|social|display|banner|pop)/i.test(m[1]) ? { channel: m[1].trim(), content: m[2].replace(/^"|"$/g, "") } : { channel: "Email", content: l.replace(/^"|"$/g, "") }; });
  const items = parse(raw);
  async function file(e: React.ChangeEvent<HTMLInputElement>) { const f = e.target.files?.[0]; if (!f) return; if (f.size > 1_000_000) return setErr("File too large (1 MB max)."); setRaw(await f.text()); }
  async function run() { setErr(""); setBusy(true); const r = await fetch("/api/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, items }) }); const j = await r.json().catch(() => ({})); setBusy(false); if (!r.ok) return setErr(j.error || "Scan failed"); router.push(`/dashboard/scan/${j.scanId}`); }
  return (<div className="max-w-[760px] space-y-4">
    <div><label className="label" htmlFor="n">Scan name</label><input id="n" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Q1 lifecycle emails" /></div>
    <div><label className="label" htmlFor="raw">One message per line. Optional channel prefix, e.g. <code>Email | Your cart is waiting</code></label><textarea id="raw" rows={10} className="input font-mono text-[13px]" value={raw} onChange={(e) => setRaw(e.target.value)} /></div>
    <div className="flex flex-wrap items-center gap-4"><label className="btn-ghost cursor-pointer">Upload .txt / .csv<input type="file" accept=".txt,.csv" className="hidden" onChange={file} /></label><span className="text-[14px] text-mute">{items.length} messages · cost {items.length} credits · plan limit {cap}</span></div>
    {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-brand">{err}</p>}
    <button className="btn" disabled={busy || !name.trim() || items.length === 0} onClick={run}>{busy ? "Scanning…" : "Run scan"}</button></div>);
}
