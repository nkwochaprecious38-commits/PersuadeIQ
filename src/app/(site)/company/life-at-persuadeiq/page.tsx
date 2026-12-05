import { Page } from "@/components/PageKit";
export const metadata = { title: "Life at PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "Company", title: "Life at", accent: "PersuadeIQ.", sub: "We’re a small team. Open roles will appear here.", cta: { label: "Get in touch", href: "/contact" } }} blocks={[{ eyebrow: "How we work", title: "Values.", cols: 3, cards: [{ t: "Plain language", d: "We write like people." }, { t: "Evidence first", d: "Claims need support." }, { t: "Ship small", d: "Learn from real use." }] }]} cta={false} />; }
