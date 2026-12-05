"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function Ring({ value, size = 64, label = true }: { value: number | null; size?: number; label?: boolean }) {
  const r = size / 2 - 5, c = 2 * Math.PI * r, v = value ?? 0;
  const col = v >= 80 ? "#0A8F8F" : v >= 60 ? "#3164FF" : v >= 45 ? "#E0A100" : "#D92B2B";
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} stroke="#eee" strokeWidth="5" fill="none" /><circle cx={size / 2} cy={size / 2} r={r} stroke={col} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset .9s ease, stroke .4s" }} /></svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none"><span className="font-bold text-navy" style={{ fontSize: size * 0.3 }}>{value ?? "–"}</span>{label && <span className="mt-0.5 text-[9px] text-mute">/100</span>}</div>
    </div>
  );
}

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const o = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), o.disconnect()), { threshold: 0.25 }); o.observe(el); return () => o.disconnect(); }, []);
  return [ref, seen] as const;
}
export function CountUp({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(); const [v, setV] = useState(0);
  useEffect(() => { if (!seen) return; const t0 = performance.now(); let f = 0; const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) f = requestAnimationFrame(tick); }; f = requestAnimationFrame(tick); return () => cancelAnimationFrame(f); }, [seen, to]);
  return <span ref={ref}>{prefix}{v.toFixed(decimals)}{suffix}</span>;
}
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`${className} transition duration-700 ${seen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>{children}</div>;
}
export function Dots() { return <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-black/10" /><i className="h-2.5 w-2.5 rounded-full bg-black/10" /><i className="h-2.5 w-2.5 rounded-full bg-black/10" /></span>; }

/** Hero: replays "weakest asset -> rewrite" (illustrative demo data, not live scoring). */
export function HeroDemo() {
  const [phase, setPhase] = useState(0); const [n, setN] = useState(0); const [run, setRun] = useState(true);
  useEffect(() => { if (!run) return; const id = setInterval(() => setPhase((p) => (p + 1) % 3), 2600); return () => clearInterval(id); }, [run]);
  useEffect(() => { if (phase !== 1) return setN(0); let v = 0; const id = setInterval(() => { v += 4; if (v >= 94) { v = 94; clearInterval(id); } setN(v); }, 25); return () => clearInterval(id); }, [phase]);
  return (
    <div className="relative">
      <p className="absolute -top-12 left-4 font-hand text-[26px] text-teal">Watch it fix the weakest one. <svg className="ml-1 inline" width="60" height="30" viewBox="0 0 60 30"><path d="M2 4c20-6 50-2 52 12 2 12-18 12-14 2s18-6 20 8" fill="none" stroke="#0A8F8F" strokeWidth="2" strokeLinecap="round" /></svg></p>
      <div className="window">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3"><div className="flex items-center gap-3"><Dots /><span className="text-[13px] font-medium text-navy">Your AI assistant</span></div><button aria-label={run ? "Pause demo" : "Play demo"} onClick={() => setRun(!run)} className="text-navy">{run ? "❚❚" : "▶"}</button></div>
        <div className="space-y-3 bg-[#FAFAF8] p-4 pb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-white px-3 py-1 text-[12px] text-navy"><b className="font-mono text-[10px] text-brand">[P]</b> PersuadeIQ · score, rank, optimize</span>
          <div className="flex gap-4 rounded-2xl border border-black/10 bg-white p-4"><Ring value={37} size={60} />
            <div><p className="font-mono text-[10px] uppercase tracking-wider text-mute">Weakest · cart reminder email</p><p className="mt-1.5 text-[15px] text-navy"><u className="decoration-brand/60 decoration-2 underline-offset-4">Hello there.</u> Your closet is calling. <u className="decoration-brand/60 decoration-2 underline-offset-4">Complete your order now.</u></p><p className="mt-2 text-[12px] text-mute"><span className="mr-2 rounded-full bg-brand/80 px-2 py-0.5 text-[10px] font-bold text-white">Fix first</span>A generic hello, and the free shipping comes last.</p></div></div>
          <div className={`flex gap-4 rounded-2xl border bg-white p-4 transition ${phase ? "border-teal shadow-[0_0_0_3px_rgba(10,143,143,.08)]" : "border-black/10"}`}><Ring value={phase ? n : null} size={60} />
            <div><p className="font-mono text-[10px] font-medium uppercase tracking-wider text-teal">PersuadeIQ rewrite</p><p className="mt-1.5 text-[15px] text-navy">Kat, <u className="decoration-teal decoration-2 underline-offset-4">your picks</u> are still in your bag, and they ship <u className="decoration-teal decoration-2 underline-offset-4">free</u> over $50.</p>{phase > 0 && <p className="mt-2 text-[12px] text-mute">Illustrative: ranked first of 5 versions.</p>}</div></div>
        </div>
      </div>
    </div>
  );
}

export function Steps({ steps }: { steps: { tag: string; title: string; body: string; visual: React.ReactNode }[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      <ol className="space-y-3">{steps.map((s, k) => (
        <li key={s.tag}><button onClick={() => setI(k)} aria-current={k === i} className={`w-full rounded-2xl p-5 text-left transition ${k === i ? "bg-white shadow-card" : "opacity-50 hover:opacity-80"}`}>
          <div className="flex items-center gap-3"><span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[13px] font-bold ${k === i ? "border-brand text-brand" : "border-black/30 text-mute"}`}>{k + 1}</span><span className="font-mono text-[12px] uppercase tracking-wider text-brand">{s.tag}</span></div>
          <h3 className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-navy md:text-[32px]">{s.title}</h3>{k === i && <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed text-ink/75">{s.body}</p>}
        </button></li>))}
      </ol>
      <div className="md:sticky md:top-28 md:self-start"><div className="window min-h-[340px] p-5">{steps[i].visual}</div></div>
    </div>
  );
}
export function CTABand({ title = "Know which message wins before you send.", sub = "Score your first message free. No card needed.", href = "/signup", label = "Start free trial" }: { title?: string; sub?: string; href?: string; label?: string }) {
  return (<section className="wrap mt-24"><div className="relative overflow-hidden rounded-[32px] bg-navy px-8 py-16 text-center md:py-20"><div className="pointer-events-none absolute inset-0 bg-aura opacity-60" /><h2 className="relative mx-auto max-w-[760px] text-[32px] font-bold leading-tight tracking-tight text-white md:text-[48px]">{title}</h2><p className="relative mt-4 text-white/70">{sub}</p><div className="relative mt-8 flex flex-wrap justify-center gap-3"><Link href={href} className="btn">{label}</Link><Link href="/contact" className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-white hover:bg-white/10">Book a demo</Link></div></div></section>);
}
