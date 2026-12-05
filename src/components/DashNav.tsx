"use client";
import Link from "next/link"; import { usePathname, useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
const items: [string, string][] = [["Overview", "/dashboard"], ["Score & optimize", "/dashboard/score"], ["Library", "/dashboard/library"], ["Market Scan", "/dashboard/scan"], ["Evaluate", "/dashboard/evaluate"], ["Brand rules", "/dashboard/brand-rules"], ["Usage", "/dashboard/usage"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export function DashNav({ unread }: { unread: number }) {
  const p = usePathname(); const router = useRouter();
  async function out() { await supabaseBrowser().auth.signOut(); router.push("/"); router.refresh(); }
  return (<nav className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
    {items.map(([l, h]) => <Link key={h} href={h} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[14px] font-medium ${(h === "/dashboard" ? p === h : p.startsWith(h)) ? "bg-navy text-white" : "text-navy hover:bg-wash"}`}>{l}</Link>)}
    <Link href="/dashboard/notifications" className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[14px] font-medium ${p.startsWith("/dashboard/notifications") ? "bg-navy text-white" : "text-navy hover:bg-wash"}`}>Notifications{unread > 0 && <span className="ml-2 rounded-full bg-brand px-1.5 py-0.5 text-[11px] text-white">{unread}</span>}</Link>
    <button onClick={out} className="whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-[14px] font-medium text-mute hover:bg-wash md:mt-4">Log out</button>
  </nav>);
}
