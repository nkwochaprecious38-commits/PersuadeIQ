"use client";
import { useMemo, useState } from "react"; import { evaluate, parseTests } from "@/lib/evaluate";
const SAMPLE = `Hello there. Your closet is calling. Complete your order now. || 1.1
Kat, your picks are still in your bag, and they ship free over $50. Check out today. || 2.4

Sign up for our newsletter. || 0.8
Get 20% off your first order when you join today. || 1.9
Learn more about our offers! || 0.6`;
export function EvaluateTool() {
  const [raw, setRaw] = useState(""); const tests = useMemo(() => parseTests(raw), [raw]); const out = useMemo(() => (tests.length ? evaluate(tests) : null), [tests]);
  return (<div className="max-w-[900px] space-y-5">
    <div className="rounded-2xl bg-wash p-5 text-[14px] text-navy"><p>Paste your own A/B tests. One variant per line as <code>message || observed conversion rate</code>. Separate tests with a blank line. We score each variant, then compare our ranking to what actually won. Runs in your browser; nothing is saved or charged.</p><button className="mt-2 font-medium text-blue" onClick={() => setRaw(SAMPLE)}>Load an example</button></div>
    <textarea aria-label="A/B tests" rows={12} className="input font-mono text-[13px]" value={raw} onChange={(e) => setRaw(e.target.value)} />
    {!out && <p className="text-mute">Add at least one test with two or more variants.</p>}
    {out && <><div className="grid gap-4 md:grid-cols-4">{[["Tests", String(out.results.length)], ["Top-1 accuracy", `${Math.round(out.top1 * 100)}%`], ["Chance level", `${Math.round(out.chance * 100)}%`], ["Mean rank correlation", out.meanSpearman === null ? "n/a" : out.meanSpearman.toFixed(2)]].map(([a, b]) => <div key={a} className="rounded-2xl border border-black/10 bg-white p-5"><p className="text-[12px] text-mute">{a}</p><p className="text-[26px] font-bold text-navy">{b}</p></div>)}</div>
      <p className="text-[13px] text-mute">Run-to-run stability: {out.stable ? "100% (identical scores on repeat)" : "unstable"}. {out.results.length < 40 && `With only ${out.results.length} tests this is anecdotal; use 40 or more before drawing conclusions.`}</p>
      <div className="space-y-3">{out.results.map((r, i) => <div key={i} className="rounded-2xl border border-black/10 bg-white p-4"><p className="mb-2 text-[13px] font-bold text-navy">Test {i + 1} · {r.hit ? "✓ picked the observed winner" : "✗ missed the winner"}</p>{r.variants.map((v, k) => <p key={k} className="flex justify-between gap-4 border-t border-black/5 py-1.5 text-[13px]"><span>{v.text}</span><span className="shrink-0 text-mute">score {v.score} · observed {v.observed}</span></p>)}</div>)}</div></>}
  </div>);
}
