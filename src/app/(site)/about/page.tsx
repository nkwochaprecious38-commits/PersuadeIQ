import { Page } from "@/components/PageKit";
export const metadata = { title: "About · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "About", title: "We help teams find the winning message", accent: "before launch.", sub: "Marketing teams make more content than they can test. PersuadeIQ gives them a fast, honest way to know what to fix first.", cta: null }} blocks={[
  { eyebrow: "Our approach", title: "What we believe.", cols: 3, cards: [{ t: "Explain every score", d: "A number without reasons isn’t useful." }, { t: "Be honest about limits", d: "Estimates are estimates. We label them." }, { t: "Respect the brand", d: "Rewrites follow your rules, not ours." }] }]} />; }
