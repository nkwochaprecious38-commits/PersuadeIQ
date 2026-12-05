"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
const NAV = [
  { label: "Product", items: [["How it works", "/platform"], ["PersuadeIQ MCP", "/mcp"], ["Market Scan", "/market-scan"], ["API", "/api"], ["Integrations", "/integrations"], ["Model evaluation", "/model-evaluation"], ["Pricing", "/pricing"]] },
  { label: "Solutions", items: [["Financial services", "/solutions/financial-services"], ["Retail", "/solutions/retail"], ["Travel & hospitality", "/solutions/travel-hospitality"], ["Telecom", "/solutions/telecom"]] },
  { label: "Resources", items: [["Blog", "/articles"], ["Roadmap", "/roadmap"], ["Customer stories & reports", "/resource-library/case-studies"], ["Events", "/events"], ["Compliance & security", "/security"]] },
];
const Chev = () => <svg width="10" height="6" viewBox="0 0 10 6" className="ml-1.5 inline"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav className="relative flex w-full max-w-[850px] items-center justify-between rounded-full bg-white/95 py-2 pl-4 pr-2 shadow-pill backdrop-blur md:pl-6">
        <Logo size={46} />
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((g) => (
            <li key={g.label} className="group relative">
              <button className="px-4 py-3 text-[15px] font-medium text-navy" aria-haspopup="true">{g.label}<Chev /></button>
              <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="rounded-2xl border border-black/5 bg-white p-2 shadow-pill">
                  {g.items.map(([l, h]) => <li key={h}><Link href={h} className="block rounded-xl px-3 py-2.5 text-[14px] text-navy hover:bg-wash">{l}</Link></li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="px-3 text-[15px] font-medium text-navy">Log in</Link>
          <Link href="/contact" className="rounded-full bg-brand px-6 py-3 text-[15px] font-medium text-white hover:bg-[#c02424]">Book a demo</Link>
        </div>
        <button className="rounded-full p-3 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 22 22"><path d={open ? "M4 4l14 14M18 4L4 18" : "M3 6h16M3 11h16M3 16h16"} stroke="#1A1A2E" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        {open && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] max-h-[80vh] overflow-auto rounded-3xl bg-white p-5 shadow-pill md:hidden">
            {NAV.map((g) => (<div key={g.label} className="mb-4"><p className="eyebrow mb-2">{g.label}</p>{g.items.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-2 text-[16px] text-navy">{l}</Link>)}</div>))}
            <div className="flex gap-3"><Link href="/login" className="btn-ghost flex-1">Log in</Link><Link href="/contact" className="btn flex-1">Book a demo</Link></div>
          </div>
        )}
      </nav>
    </header>
  );
}
