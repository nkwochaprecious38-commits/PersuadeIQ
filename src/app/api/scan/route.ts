import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { scoreText } from "@/lib/scoring";
import { getAccount } from "@/lib/credits";
import { CREDIT_COST, planById } from "@/lib/plans";
const Body = z.object({ name: z.string().trim().min(1).max(100), items: z.array(z.object({ channel: z.string().max(40).default("Email"), content: z.string().trim().min(3).max(2000) })).min(1).max(500) });
export async function POST(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0].message }, { status: 400 });
  const acct = await getAccount(sb, user.id);
  if (acct.dbMissing) return NextResponse.json({ error: "Database not set up. Run supabase/schema.sql." }, { status: 503 });
  const plan = planById(acct.sub?.plan);
  const cap = plan.id === "scale" ? 500 : plan.id === "growth" ? 100 : 0;
  if (!cap) return NextResponse.json({ error: "Market Scan requires the Growth or Scale plan." }, { status: 403 });
  if (p.data.items.length > cap) return NextResponse.json({ error: `Your plan allows up to ${cap} assets per scan.` }, { status: 400 });
  const cost = p.data.items.length * CREDIT_COST.scanPerAsset;
  if (acct.remaining < cost) return NextResponse.json({ error: `Needs ${cost} credits, you have ${acct.remaining}.` }, { status: 402 });
  const scored = p.data.items.map((i) => ({ ...i, ...scoreText(i.content) })).sort((a, b) => a.score - b.score).map((s, idx) => ({ ...s, rank: idx + 1 }));
  const avg = scored.reduce((a, s) => a + s.score, 0) / scored.length;
  const { data: scan, error } = await sb.from("piq_scans").insert({ user_id: user.id, name: p.data.name, asset_count: scored.length, avg_score: Math.round(avg * 10) / 10 }).select().single();
  if (error || !scan) return NextResponse.json({ error: error?.message ?? "Could not save scan" }, { status: 500 });
  await sb.from("piq_scan_items").insert(scored.map((s) => ({ scan_id: scan.id, user_id: user.id, channel: s.channel, content: s.content, score: s.score, band: s.band, issues: s.issues, rank: s.rank })));
  await sb.from("piq_usage_events").insert({ user_id: user.id, action: "scan", credits: cost });
  return NextResponse.json({ scanId: scan.id });
}
