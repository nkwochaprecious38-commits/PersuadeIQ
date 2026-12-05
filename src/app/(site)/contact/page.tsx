import { PageHero } from "@/components/PageKit"; import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact · PersuadeIQ" };
export default function P() { return (<><PageHero eyebrow="Contact" title="Book a demo or" accent="ask us anything." sub="Bring a live campaign and we’ll score and rank it with you." cta={null} /><section className="wrap max-w-[860px]"><ContactForm /></section></>); }
