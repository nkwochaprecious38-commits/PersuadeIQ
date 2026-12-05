import { notFound } from "next/navigation"; import { Page } from "@/components/PageKit";
const S: Record<string, { name: string; title: string; accent: string; sub: string; msgs: string[]; risks: string[] }> = {
  "financial-services": { name: "Financial services", title: "Clear offers,", accent: "careful claims.", sub: "Banking and lending messages have to persuade without overpromising.", msgs: ["Account opening and onboarding", "Card offers and rewards", "Loan and mortgage nudges"], risks: ["Unsupported rate or approval claims", "False urgency", "Missing qualifiers"] },
  retail: { name: "Retail", title: "Turn carts and loyalty into", accent: "revenue.", sub: "Retail teams run hundreds of promos. Know which ones are weak before they ship.", msgs: ["Cart and browse reminders", "Loyalty and points", "Seasonal promotions"], risks: ["Offer buried at the end", "Generic greetings", "Shouty discount copy"] },
  "travel-hospitality": { name: "Travel & hospitality", title: "Urgency without", accent: "the noise.", sub: "Bookings are emotional and time-bound. Get the pull right without pressure tactics.", msgs: ["Booking recovery", "Upsells and upgrades", "Loyalty offers"], risks: ["Fake scarcity", "Vague calls to action", "Too long to read on mobile"] },
  telecom: { name: "Telecom", title: "Upgrades, plans and renewals that", accent: "convert.", sub: "Telecom messages compete in crowded inboxes. Lead with the benefit and name the step.", msgs: ["Upgrade eligibility", "Plan changes", "Renewal reminders"], risks: ["Jargon", "Hidden price details", "Weak CTA"] },
};
export function generateStaticParams() { return Object.keys(S).map((slug) => ({ slug })); }
export default function P({ params }: { params: { slug: string } }) { const s = S[params.slug]; if (!s) notFound();
  return <Page hero={{ eyebrow: s.name, title: s.title, accent: s.accent, sub: s.sub }} blocks={[
    { eyebrow: "Where it helps", title: `Messages ${s.name.toLowerCase()} teams write most.`, cards: s.msgs.map((t) => ({ t, d: "Score drafts, rank what to fix and generate stronger versions inside your brand rules." })) },
    { eyebrow: "What we flag", title: "Common problems we catch.", panel: true, cards: s.risks.map((t) => ({ t, d: "Shown as a named driver on the score so the writer can fix it." })) },
    { eyebrow: "Heads up", title: "Not legal review.", body: "PersuadeIQ flags wording patterns. It does not replace compliance review, which regulated industries still need." }]} />; }
