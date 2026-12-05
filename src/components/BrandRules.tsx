"use client";
import { useEffect, useState } from "react"; import { supabaseBrowser } from "@/lib/supabase/client";
type R = { id: string; name: string; banned: string[]; required: string[]; max_words: number | null };
const list = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
export function BrandRules() {
  const sb = supabaseBrowser(); const [rows, setRows] = useState<R[]>([]); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const load = async () => { const { data, error } = await sb.from("piq_brand_rules").select("*").order("created_at"); if (error) setErr(error.message); else setRows(data as R[]); };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setErr(""); setBusy(true); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser();
    const mw = Number(f.get("max")) || null; const { error } = await sb.from("piq_brand_rules").insert({ user_id: user!.id, name: String(f.get("name")), banned: list(String(f.get("banned"))), required: list(String(f.get("required"))), max_words: mw }); setBusy(false);
    if (error) return setErr(error.message); (e.target as HTMLFormElement).reset(); load(); }
  async function del(id: string) { await sb.from("piq_brand_rules").delete().eq("id", id); load(); }
  return (<div className="max-w-[760px]">
    <form onSubmit={add} className="space-y-3 rounded-2xl border border-black/10 bg-white p-6"><div><label className="label" htmlFor="rn">Rule set name</label><input id="rn" name="name" required className="input" placeholder="Main brand voice" /></div>
      <div><label className="label" htmlFor="rb">Banned words (comma separated)</label><input id="rb" name="banned" className="input" placeholder="cheap, guaranteed" /></div>
      <div><label className="label" htmlFor="rr">Required words</label><input id="rr" name="required" className="input" /></div>
      <div><label className="label" htmlFor="rm">Max words</label><input id="rm" name="max" type="number" min={3} max={300} className="input" /></div>
      {err && <p role="alert" className="text-[14px] text-brand">{err}</p>}<button className="btn" disabled={busy}>Add rule set</button></form>
    <div className="mt-6 space-y-3">{rows.map((r) => <div key={r.id} className="flex items-start justify-between rounded-2xl border border-black/10 bg-white p-5"><div><p className="font-bold text-navy">{r.name}</p><p className="mt-1 text-[13px] text-mute">Banned: {r.banned.join(", ") || "none"} · Required: {r.required.join(", ") || "none"} · Max words: {r.max_words ?? "no limit"}</p></div><button onClick={() => del(r.id)} className="text-[13px] text-brand">Delete</button></div>)}</div></div>);
}
