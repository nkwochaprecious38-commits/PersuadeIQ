import { supabaseServer } from "@/lib/supabase/server"; import { SettingsForm } from "@/components/SettingsForm";
export default async function S() { const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const { data: p } = await sb.from("piq_profiles").select("full_name,company").eq("id", user!.id).maybeSingle();
  return (<><h1 className="mb-8 text-[32px] font-bold tracking-tight text-navy">Settings</h1><SettingsForm name={p?.full_name ?? (user!.user_metadata?.full_name as string) ?? ""} company={p?.company ?? ""} email={user!.email!} /></>); }
