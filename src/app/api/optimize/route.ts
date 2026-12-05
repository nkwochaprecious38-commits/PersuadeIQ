import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { scoreText, relativeLift, checkBrand } from "@/lib/scoring";
import { getAccount } from "@/lib/credits";
import { generateVersions, geminiConfigured } from "@/lib/gemini";
import { CREDIT_COST } from "@/lib/plans";
const Body = z.object({ assetId: z.string().uuid(), ruleId: z.string().uuid().optional(), count: z.number().int().min(1).max(5).default(5) });
export async function POST(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (!geminiConfigured()) return NextResponse.json({ error: "AI rewriting is not configured: the server has no GEMINI_API_KEY." }, { status: 503 });
  const acct = await getAccount(sb, user.id);
  if (acct.dbMissing) return NextResponse.json({ error: "Database not set up. Run supabase/schema.sql." }, { status: 503 });
  if (acct.remaining < CREDIT_COST.optimize) return NextResponse.json({ error: "Out of credits. Upgrade on the Billing page." }, { status: 402 });
  const { data: asset } = await sb.from("piq_assets").select("*").eq("id", p.data.assetId).eq("user_id", user.id).single();
  if (!asset) return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  let rules: { banned?: string[]; required?: string[]; max_words?: number } = {};
  if (p.data.ruleId) { const { data } = await sb.from("piq_brand_rules").select("*").eq("id", p.data.ruleId).eq("user_id", user.id).single(); if (data) rules = data; }
  try {
    const texts = await generateVersions({ text: asset.content, channel: asset.channel, count: p.data.count, banned: rules.banned, required: rules.required, maxWords: rules.max_words ?? undefined, issues: asset.issues ?? [] });
    const scored = texts.map((t) => { const r = scoreText(t); return { text: t, ...r, lift: relativeLift(r.score, asset.score ?? 0), violations: checkBrand(t, { banned: rules.banned, required: rules.required, maxWords: rules.max_words }) }; })
      .sort((a, b) => b.score - a.score);
    const { data: saved } = await sb.from("piq_assets").insert(scored.map((v) => ({ user_id: user.id, title: asset.title, channel: asset.channel, content: v.text, score: v.score, band: v.band, drivers: v.drivers, issues: v.issues, parent_id: asset.id, kind: "rewrite" }))).select();
    await sb.from("piq_usage_events").insert({ user_id: user.id, action: "optimize", credits: CREDIT_COST.optimize });
    return NextResponse.json({ original: { score: asset.score }, versions: scored.map((v, i) => ({ ...v, id: saved?.[i]?.id, rank: i + 1 })), remaining: acct.remaining - CREDIT_COST.optimize });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : "Optimization failed" }, { status: 502 }); }
}
