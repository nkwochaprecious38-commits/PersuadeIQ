import Link from "next/link";
import { Logo } from "./Logo";
const COLS: [string, [string, string][]][] = [
  ["Product", [["How it works", "/platform"], ["PersuadeIQ MCP", "/mcp"], ["Market Scan", "/market-scan"], ["API", "/api"], ["Integrations", "/integrations"], ["Model evaluation", "/model-evaluation"], ["Pricing", "/pricing"]]],
  ["Solutions", [["Financial services", "/solutions/financial-services"], ["Retail", "/solutions/retail"], ["Travel & hospitality", "/solutions/travel-hospitality"], ["Telecom", "/solutions/telecom"]]],
  ["Resources", [["Blog", "/articles"], ["Roadmap", "/roadmap"], ["Customer stories & reports", "/resource-library/case-studies"], ["Events", "/events"], ["Compliance & security", "/security"]]],
  ["Company", [["About", "/about"], ["Life at PersuadeIQ", "/company/life-at-persuadeiq"], ["Corporate responsibility", "/company/corporate-responsibility"], ["Contact", "/contact"], ["Log in", "/login"]]],
  ["Legal", [["Privacy policy", "/legal/privacy-policy"], ["Terms of service", "/legal/terms-of-service"], ["MCP terms", "/legal/mcp-terms"], ["API terms", "/legal/api-terms"], ["Refund policy", "/legal/refund-policy"], ["Market Scan terms", "/legal/market-scan-terms"], ["MCP privacy", "/legal/mcp-privacy-policy"], ["Sub-processors", "/legal/sub-processors"], ["Cookie policy", "/cookie-policy"]]],
];
export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-white">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div><Logo size={64} /><p className="mt-5 max-w-[260px] text-[14px] leading-relaxed text-white/60">Know how every message will land before you launch it.</p></div>
          {COLS.map(([t, ls]) => (<div key={t}><h3 className="eyebrow mb-4 !text-white/50">{t}</h3><ul className="space-y-2.5">{ls.map(([l, h]) => <li key={h}><Link href={h} className="text-[14px] text-white/85 hover:text-white">{l}</Link></li>)}</ul></div>))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row"><span>© {new Date().getFullYear()} PersuadeIQ. All rights reserved.</span><span>Scores are model-based estimates, not guarantees of campaign results.</span></div>
      </div>
    </footer>
  );
}
