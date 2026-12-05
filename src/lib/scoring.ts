/**
 * Deterministic, rule-based message scorer. Same input => same output.
 * It is a transparent heuristic over five dimensions (emotion, narrative, structure, tone, CTA)
 * plus offer clarity. It is NOT trained on campaign outcomes: predicted lift is a relative
 * estimate between versions, not a forecast of real conversions.
 */
export type Driver = { dimension: string; label: string; delta: number };
export type ScoreResult = { score: number; band: "Weak" | "Fair" | "Good" | "Strong"; drivers: Driver[]; issues: string[]; words: number };

const L = {
  emotion: { Achievement: ["earned", "upgrade", "achieve", "unlock", "win", "reward"], Gratitude: ["thank", "appreciate", "grateful"], Belonging: ["member", "community", "together", "join", "welcome"], Urgency: ["today", "ends", "last chance", "only", "hurry", "deadline", "by friday", "now"], Curiosity: ["discover", "secret", "find out", "inside", "revealed"], Trust: ["guarantee", "secure", "proven", "free returns", "no fee"] },
  generic: ["hello there", "dear customer", "hi there", "greetings", "newsletter", "click here", "learn more", "submit"],
  cta: ["get", "start", "claim", "check", "see", "book", "save", "shop", "reserve", "try", "download", "use"],
  weakCta: ["learn more", "click here", "submit", "read more", "continue"],
  offer: /(\$\s?\d+|\d+\s?%|free|\bsave\b|\bdiscount\b|\bbonus\b|\d+\s?points|\bno fee\b|\b0 down\b|\$0)/i,
  benefit: ["you", "your", "you'll", "you've", "get", "free", "save"],
};
const has = (t: string, list: string[]) => list.filter((w) => t.includes(w));
const clamp = (n: number, a = 0, b = 100) => Math.max(a, Math.min(b, n));

export function scoreText(raw: string): ScoreResult {
  const text = raw.trim();
  const t = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const drivers: Driver[] = []; const issues: string[] = [];
  let s = 38;
  if (!words) return { score: 0, band: "Weak", drivers: [], issues: ["Empty message"], words: 0 };

  // Emotion
  let best: [string, string[]] | null = null;
  for (const [k, w] of Object.entries(L.emotion)) { const h = has(t, w); if (h.length && (!best || h.length > best[1].length)) best = [k, h]; }
  if (best) { const d = 8 + Math.min(6, best[1].length * 2); s += d; drivers.push({ dimension: "Emotion", label: best[0], delta: d }); }
  else { s -= 4; drivers.push({ dimension: "Emotion", label: "None detected", delta: -4 }); issues.push("No clear emotional appeal."); }

  // Personalisation / narrative
  const you = (t.match(/\b(you|your|you'll|you've|you're)\b/g) || []).length;
  const gen = has(t, L.generic);
  if (you >= 1) { const d = Math.min(9, 4 + you * 2); s += d; drivers.push({ dimension: "Narrative", label: "Speaks to the reader", delta: d }); }
  else { s -= 5; drivers.push({ dimension: "Narrative", label: "Impersonal", delta: -5 }); issues.push("Never addresses the reader directly."); }
  if (gen.length) { const d = -6 * gen.length; s += d; drivers.push({ dimension: "Tone", label: `Generic phrasing ("${gen[0]}")`, delta: d }); issues.push(`Generic phrasing: "${gen[0]}".`); }

  // Offer + structure (benefit placed early)
  const m = text.match(L.offer);
  if (m) {
    const pos = (m.index ?? 0) / text.length; const d = pos < 0.6 ? 12 : 4;
    s += d; drivers.push({ dimension: "Offer", label: pos < 0.6 ? "Stated up front" : "Offer comes last", delta: d });
    if (pos >= 0.6) issues.push("The offer appears at the end; lead with it.");
  } else { s -= 3; drivers.push({ dimension: "Offer", label: "No concrete offer", delta: -3 }); issues.push("No concrete offer or benefit."); }

  // CTA
  const weak = has(t, L.weakCta);
  const last = t.slice(-70);
  const ctaHit = L.cta.some((v) => new RegExp(`\\b${v}\\b`).test(last));
  if (weak.length) { s -= 6; drivers.push({ dimension: "Call to action", label: `Vague ("${weak[0]}")`, delta: -6 }); issues.push(`Vague call to action: "${weak[0]}".`); }
  else if (ctaHit) { s += 7; drivers.push({ dimension: "Call to action", label: "Names the step", delta: 7 }); }
  else { s -= 3; drivers.push({ dimension: "Call to action", label: "No clear ask", delta: -3 }); issues.push("No clear next step."); }

  // Length / tone
  if (words > 45) { s -= 6; drivers.push({ dimension: "Structure", label: "Too long", delta: -6 }); issues.push("Long for a marketing message; trim it."); }
  else if (words >= 6) { s += 4; drivers.push({ dimension: "Structure", label: "Concise", delta: 4 }); }
  const excl = (text.match(/!/g) || []).length; const caps = (text.match(/\b[A-Z]{4,}\b/g) || []).length;
  if (excl > 1 || caps > 1) { s -= 5; drivers.push({ dimension: "Tone", label: "Shouty", delta: -5 }); issues.push("Too many exclamation marks or ALL CAPS."); }

  const score = Math.round(clamp(s));
  return { score, band: score >= 80 ? "Strong" : score >= 60 ? "Good" : score >= 45 ? "Fair" : "Weak", drivers, issues, words };
}

/** Relative estimate only: ~0.6% predicted conversion change per score point vs. a baseline. */
export const relativeLift = (score: number, baseline: number) => Math.round((score - baseline) * 0.6 * 10) / 10;

export type BrandRules = { banned?: string[]; required?: string[]; maxWords?: number };
export function checkBrand(text: string, r: BrandRules) {
  const t = text.toLowerCase(); const v: string[] = [];
  (r.banned || []).forEach((b) => b && t.includes(b.toLowerCase()) && v.push(`Uses banned term "${b}"`));
  (r.required || []).forEach((q) => q && !t.includes(q.toLowerCase()) && v.push(`Missing required term "${q}"`));
  if (r.maxWords && text.split(/\s+/).filter(Boolean).length > r.maxWords) v.push(`Over ${r.maxWords} words`);
  return v;
}
