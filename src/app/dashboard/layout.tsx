import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/credits";
import { planById } from "@/lib/plans";
import { Logo } from "@/components/Logo"; import { DashNav } from "@/components/DashNav";
export const dynamic = "force-dynamic";
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const acct = await getAccount(sb, user.id); const plan = planById(acct.sub?.plan);
  const { count } = await sb.from("piq_notifications").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("read", false);
  return (
    <div className="min-h-screen bg-[#FAFAF8] md:grid md:grid-cols-[250px_1fr]">
      <aside className="border-b border-black/5 bg-white p-4 md:min-h-screen md:border-b-0 md:border-r md:p-5"><div className="mb-4 md:mb-8"><Logo size={52} /></div><DashNav unread={count ?? 0} /></aside>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 bg-white px-6 py-4"><p className="text-[14px] text-mute">{user.email}</p><div className="flex items-center gap-3 text-[13px]"><span className="chip">{plan.name}</span><span className="chip border-teal/40 text-teal">{acct.remaining} credits left</span></div></div>
        {acct.dbMissing && <div role="alert" className="m-6 rounded-2xl border border-brand/30 bg-red-50 p-4 text-[14px] text-brand"><b>Database not set up.</b> Run <code>supabase/schema.sql</code> in your Supabase SQL editor, then refresh. Login works, but saving data won’t until then.</div>}
        <div className="p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
