import { notFound } from "next/navigation"; import { Prose } from "@/components/PageKit";
const DOCS: Record<string, [string, string[][]]> = {
  "privacy-policy": ["Privacy policy", [["What we collect", "Account email, name, the messages you submit, usage counts and support messages you send us."], ["How we use it", "To provide scoring, optimization and billing. Message text is sent to Google’s Gemini API when you use AI rewrites."], ["Your rights", "You can access, correct or delete your data by contacting us."]]],
  "terms-of-service": ["Terms of service", [["The service", "PersuadeIQ provides message scoring and AI rewriting tools."], ["No guarantees", "Scores are estimates and do not guarantee campaign results."], ["Acceptable use", "Do not use the service for unlawful, deceptive or harmful content."]]],
  "mcp-terms": ["MCP terms", [["Status", "The MCP connector is not yet released. These terms will apply when it is."]]],
  "api-terms": ["API terms", [["Status", "External API access is not yet released. These terms will apply when it is."]]],
  "refund-policy": ["Refund policy", [["Payments", "Payments are processed by Selar. Contact us within 7 days of purchase if you have a problem and we will review it."]]],
  "market-scan-terms": ["Market Scan terms", [["Scope", "Market Scan scores the messages you upload and stores the results in your account."], ["Your content", "You confirm you have the right to submit the content. Do not upload personal data of your customers."], ["Limits", "Scans are limited by your plan (100 or 500 messages) and consume 1 credit per message."]]],
  "mcp-privacy-policy": ["MCP privacy policy", [["Status", "The MCP connector is not yet released. When it is, messages sent through it will follow the main privacy policy."]]],
  "mcp-refund-policy": ["MCP refund policy", [["Status", "The MCP connector is not yet released and is not sold separately."]]],
  "api-refund-policy": ["API refund policy", [["Status", "External API access is not yet released and is not sold separately."]]],
  "sub-processors": ["Sub-processors", [["Supabase", "Authentication and database hosting."], ["Google (Gemini API)", "AI rewriting."], ["Selar", "Payment processing."], ["Vercel", "Application hosting."]]],
};
export function generateStaticParams() { return Object.keys(DOCS).map((slug) => ({ slug })); }
export default function L({ params }: { params: { slug: string } }) { const d = DOCS[params.slug]; if (!d) notFound(); return <Prose title={d[0]} updated="December 2026"><p className="rounded-xl bg-wash p-4 text-[14px]">Starter text. Have a lawyer review it before launch.</p>{d[1].map(([h, b]) => <section key={h}><h2>{h}</h2><p>{b}</p></section>)}</Prose>; }
