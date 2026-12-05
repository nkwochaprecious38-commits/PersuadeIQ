import { scoreText } from "./scoring.ts";
export type TestResult = { variants: { text: string; score: number; observed: number }[]; hit: boolean; spearman: number | null };
/** Input: tests separated by blank lines; each line `variant text || observed rate`. */
export function parseTests(raw: string) {
  const tests = raw.split(/\n\s*\n/).map((blk) => blk.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.lastIndexOf("||"); if (i < 0) return null; const v = parseFloat(l.slice(i + 2)); return Number.isFinite(v) ? { text: l.slice(0, i).trim(), observed: v } : null; }).filter((x): x is { text: string; observed: number } => !!x && x.text.length > 2)).filter((t) => t.length >= 2);
  return tests;
}
const rank = (a: number[]) => { const idx = a.map((v, i) => [v, i] as const).sort((x, y) => x[0] - y[0]); const r = new Array(a.length); let i = 0; while (i < idx.length) { let j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; const avg = (i + j) / 2 + 1; for (let k = i; k <= j; k++) r[idx[k][1]] = avg; i = j + 1; } return r as number[]; };
export function spearman(a: number[], b: number[]) { const ra = rank(a), rb = rank(b), n = a.length; const ma = ra.reduce((s, x) => s + x, 0) / n, mb = rb.reduce((s, x) => s + x, 0) / n; let num = 0, da = 0, db = 0; for (let i = 0; i < n; i++) { num += (ra[i] - ma) * (rb[i] - mb); da += (ra[i] - ma) ** 2; db += (rb[i] - mb) ** 2; } return da && db ? num / Math.sqrt(da * db) : null; }
export function evaluate(tests: { text: string; observed: number }[][]) {
  const results: TestResult[] = tests.map((t) => { const v = t.map((x) => ({ ...x, score: scoreText(x.text).score })); const topS = Math.max(...v.map((x) => x.score)), topO = Math.max(...v.map((x) => x.observed)); const tops = v.filter((x) => x.score === topS); const hit = tops.length === 1 && tops[0].observed === topO; return { variants: v, hit, spearman: spearman(v.map((x) => x.score), v.map((x) => x.observed)) }; });
  const sp = results.map((r) => r.spearman).filter((x): x is number => x !== null);
  const stable = tests.every((t) => t.every((x) => scoreText(x.text).score === scoreText(x.text).score));
  return { results, top1: results.length ? results.filter((r) => r.hit).length / results.length : 0, meanSpearman: sp.length ? sp.reduce((a, b) => a + b, 0) / sp.length : null, stable, chance: tests.length ? tests.reduce((a, t) => a + 1 / t.length, 0) / tests.length : 0 };
}
