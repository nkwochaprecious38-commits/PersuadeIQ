"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Log in to score, rank and optimize your content.", cta: "Log in" },
  signup: { title: "Start your free trial", sub: "15 credits over 14 days. No card required.", cta: "Create account" },
  forgot: { title: "Reset your password", sub: "We’ll email you a link to choose a new one.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", cta: "Update password" },
};
function Form({ mode }: { mode: Mode }) {
  const router = useRouter(); const params = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  const c = COPY[mode];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setOk(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? "").trim(); const password = String(f.get("password") ?? "");
    const sb = supabaseBrowser(); const next = params.get("next") || "/dashboard";
    try {
      if ((mode === "signup" || mode === "reset") && password.length < 8) throw new Error("Password must be at least 8 characters.");
      if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); return; }
        setOk("Check your email to confirm your account, then log in.");
      } else if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push(next.startsWith("/") ? next : "/dashboard"); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setOk("If an account exists for that email, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.push("/dashboard"); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong. Try again."); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div><h1 className="text-[32px] font-bold tracking-tight text-navy">{c.title}</h1><p className="mt-2 text-mute">{c.sub}</p></div>
      {mode === "signup" && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" className="input" required /></div>}
      {mode !== "reset" && <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" className="input" required /></div>}
      {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} className="input" required minLength={mode === "login" ? undefined : 8} /></div>}
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-brand">{err}</p>}
      {ok && <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-[14px] text-[#237804]">{ok}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? "Please wait…" : c.cta}</button>
      <div className="flex justify-between text-[14px] text-mute">
        {mode === "login" && <><Link href="/forgot-password" className="text-blue">Forgot password?</Link><Link href="/signup" className="text-blue">Create an account</Link></>}
        {mode === "signup" && <span>Already have an account? <Link href="/login" className="text-blue">Log in</Link></span>}
        {mode === "forgot" && <Link href="/login" className="text-blue">Back to log in</Link>}
      </div>
    </form>
  );
}
export function AuthForm({ mode }: { mode: Mode }) { return <Suspense><Form mode={mode} /></Suspense>; }
