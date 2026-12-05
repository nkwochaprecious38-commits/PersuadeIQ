import { z } from "zod";
const Out = z.object({ versions: z.array(z.string().min(3)).min(1) });
export const geminiConfigured = () => !!process.env.GEMINI_API_KEY;
export async function generateVersions(opts: { text: string; channel: string; count: number; banned?: string[]; required?: string[]; maxWords?: number; issues: string[] }) {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new Error("GEMINI_API_KEY is not configured on the server.");
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const prompt = `You are a senior direct-response copywriter. Rewrite the ${opts.channel} message below into ${opts.count} distinct, stronger versions.
Fix these problems: ${opts.issues.join("; ") || "none flagged"}.
Rules: speak to the reader directly, lead with the concrete benefit/offer, end with a specific call to action, keep it concise, never invent facts, prices or deadlines that are not in the original.
${opts.banned?.length ? "Never use: " + opts.banned.join(", ") + "." : ""} ${opts.required?.length ? "Always include: " + opts.required.join(", ") + "." : ""} ${opts.maxWords ? "Max " + opts.maxWords + " words each." : ""}
Original: """${opts.text}"""
Return JSON: {"versions": ["..."]}`;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.8 } }),
  });
  if (!r.ok) throw new Error(`Gemini request failed (${r.status})`);
  const j = await r.json();
  const raw = j?.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = Out.safeParse(JSON.parse(raw ?? "{}"));
  if (!parsed.success) throw new Error("Gemini returned an unexpected format.");
  return parsed.data.versions.slice(0, opts.count);
}
