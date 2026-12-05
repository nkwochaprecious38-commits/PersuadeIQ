import { supabaseServer } from "@/lib/supabase/server";
import { Ring } from "@/components/ui";
export default async function Library() {
  const sb = supabaseServer(); const { data } = await sb.from("piq_assets").select("*").order("created_at", { ascending: false }).limit(100);
  const rows = data ?? [];
  return (<div className="max-w-[1000px]"><h1 className="text-[32px] font-bold tracking-tight text-navy">Library</h1><p className="mt-2 text-mute">Every message you’ve scored and every rewrite, newest first.</p>
    <div className="mt-8 divide-y divide-black/5 rounded-2xl border border-black/10 bg-white">{rows.length === 0 ? <p className="p-10 text-center text-mute">Your library is empty.</p> : rows.map((a) => <div key={a.id} className="flex gap-4 p-4"><Ring value={a.score} size={48} label={false} /><div className="min-w-0 flex-1"><p className="text-[15px] text-navy">{a.content}</p><p className="mt-1 text-[12px] text-mute">{a.channel} · {a.kind === "rewrite" ? "AI rewrite" : "Draft"} · {a.band} · {new Date(a.created_at).toLocaleString()}</p></div></div>)}</div></div>);
}
