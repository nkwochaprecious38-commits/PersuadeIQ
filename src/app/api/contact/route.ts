import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
const Body = z.object({ name: z.string().trim().min(1).max(100), email: z.string().email(), company: z.string().max(120).optional(), topic: z.string().max(60).optional(), message: z.string().trim().min(5).max(3000) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0].message }, { status: 400 });
  const { error } = await supabaseServer().from("piq_contact_messages").insert(p.data);
  if (error) return NextResponse.json({ error: "Could not send right now. Please email us directly." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
