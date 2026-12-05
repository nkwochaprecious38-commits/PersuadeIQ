import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { timingSafeEqual } from "crypto";
import { PLANS } from "@/lib/plans";
/**
 * Trusted payment confirmation. Does NOT trust a browser redirect.
 * Call from a verified source (Selar webhook relay / admin tool) with header `x-webhook-secret: $PAYMENT_WEBHOOK_SECRET`
 * and JSON { email, plan: "starter"|"growth"|"scale", reference }.
 * Requires SUPABASE_SERVICE_ROLE_KEY. Without both env vars the endpoint refuses every call.
 */
const Body = z.object({ email: z.string().email(), plan: z.enum(["starter", "growth", "scale"]), reference: z.string().min(3) });
export async function POST(req: Request) {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Payment confirmation is not configured" }, { status: 503 });
  const got = Buffer.from(req.headers.get("x-webhook-secret") ?? ""), want = Buffer.from(secret);
  if (got.length !== want.length || !timingSafeEqual(got, want)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc, { auth: { persistSession: false } });
  const { data: prof } = await admin.from("piq_profiles").select("id").eq("email", p.data.email).maybeSingle();
  if (!prof) return NextResponse.json({ error: "No user with that email" }, { status: 404 });
  const plan = PLANS.find((x) => x.id === p.data.plan)!;
  await admin.from("piq_subscriptions").update({ status: "expired" }).eq("user_id", prof.id).eq("status", "active");
  const end = new Date(Date.now() + 30 * 864e5).toISOString();
  const { error } = await admin.from("piq_subscriptions").insert({ user_id: prof.id, plan: plan.id, status: "active", credits_total: plan.credits, current_period_end: end, payment_ref: p.data.reference });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await admin.from("piq_notifications").insert({ user_id: prof.id, title: `${plan.name} plan activated`, body: `${plan.credits} credits are ready to use.` });
  return NextResponse.json({ ok: true });
}
