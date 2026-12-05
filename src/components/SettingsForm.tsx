"use client";
import { useState } from "react"; import { supabaseBrowser } from "@/lib/supabase/client";
export function SettingsForm({ name, company, email }: { name: string; company: string; email: string }) {
  const sb = supabaseBrowser(); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setErr(""); setMsg(""); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser();
    const full_name = String(f.get("name")); await sb.auth.updateUser({ data: { full_name } });
    const { error } = await sb.from("piq_profiles").upsert({ id: user!.id, email, full_name, company: String(f.get("company")) }); error ? setErr(error.message) : setMsg("Saved."); }
  async function pw(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setErr(""); setMsg(""); const p = String(new FormData(e.currentTarget).get("pw")); if (p.length < 8) return setErr("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password: p }); error ? setErr(error.message) : (setMsg("Password updated."), (e.target as HTMLFormElement).reset()); }
  return (<div className="max-w-[520px] space-y-8">
    <form onSubmit={save} className="space-y-3 rounded-2xl border border-black/10 bg-white p-6"><div><label className="label">Email</label><input className="input bg-black/5" value={email} disabled /></div><div><label className="label" htmlFor="sn">Full name</label><input id="sn" name="name" defaultValue={name} className="input" /></div><div><label className="label" htmlFor="sc">Company</label><input id="sc" name="company" defaultValue={company} className="input" /></div><button className="btn">Save profile</button></form>
    <form onSubmit={pw} className="space-y-3 rounded-2xl border border-black/10 bg-white p-6"><label className="label" htmlFor="pw">New password</label><input id="pw" name="pw" type="password" autoComplete="new-password" className="input" /><button className="btn-ghost">Change password</button></form>
    {msg && <p role="status" className="text-[14px] text-[#237804]">{msg}</p>}{err && <p role="alert" className="text-[14px] text-brand">{err}</p>}</div>);
}
