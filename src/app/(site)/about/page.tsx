import { Page } from "@/components/PageKit";
export const metadata = { title: "About · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "About", title: "About", accent: "PersuadeIQ.", sub: "Marketing teams make more content than they can test. We give them a fast, honest way to know what to fix first.", cta: { label: "Talk to us", href: "/contact" } }} blocks={[
  { eyebrow: "Mission", title: "Find the winning message before launch.", body: "PersuadeIQ scores, ranks and rewrites marketing messages so teams spend less on weak content and more on what works." },
  { eyebrow: "What we believe", title: "Principles.", panel: true, cols: 3, cards: [{ t: "Explain every score", d: "A number without reasons isn’t useful." }, { t: "Be honest about limits", d: "Estimates are estimates. We label them." }, { t: "Respect the brand", d: "Rewrites follow your rules." }] },
  { eyebrow: "Team", title: "Meet the team.", body: "We’ll introduce the team here soon." },
  { eyebrow: "Recognition", title: "Awards and accolades.", body: "None yet. We’ll list them here when we have them." },
]} />; }
