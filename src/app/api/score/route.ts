import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { scoreText } from "@/lib/scoring";
import { getAccount } from "@/lib/credits";
import { CREDIT_COST } from "@/lib/plans";
const Body = z.object({ text: z.string().trim().min(3, "Enter at least a few words").max(2000), channel: z.string().max(40).default("Email"), title: z.string().max(120).optional() });
export async function POST(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0].message }, { status: 400 });
  const acct = await getAccount(sb, user.id);
  if (acct.dbMissing) return NextResponse.json({ error: "Database not set up. Run supabase/schema.sql in the Supabase SQL editor." }, { status: 503 });
  if (acct.remaining < CREDIT_COST.score) return NextResponse.json({ error: "Out of credits. Upgrade your plan on the Billing page." }, { status: 402 });
  const r = scoreText(p.data.text);
  const { data: asset, error } = await sb.from("piq_assets").insert({ user_id: user.id, title: p.data.title || p.data.text.slice(0, 50), channel: p.data.channel, content: p.data.text, score: r.score, band: r.band, drivers: r.drivers, issues: r.issues }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await sb.from("piq_usage_events").insert({ user_id: user.id, action: "score", credits: CREDIT_COST.score });
  return NextResponse.json({ asset, result: r, remaining: acct.remaining - CREDIT_COST.score });
}
