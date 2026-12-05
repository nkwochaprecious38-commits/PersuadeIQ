import { Page } from "@/components/PageKit";
export const metadata = { title: "Compliance & security · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "Compliance & security", title: "Your content stays", accent: "yours.", sub: "What we do today to protect your data, stated plainly.", cta: null }} blocks={[
  { eyebrow: "In place", title: "Controls we run now.", cols: 3, cards: [{ t: "Row-level security", d: "Every table is protected so users only read and write their own rows." }, { t: "Server-side secrets", d: "AI and service keys never reach the browser." }, { t: "Encrypted transport", d: "All traffic uses HTTPS. Passwords are hashed by Supabase Auth." }] },
  { eyebrow: "Not yet", title: "Certifications.", body: "We do not currently hold SOC 2 or ISO 27001 certifications. We will say so here when that changes. AI rewrites send your message text to Google’s Gemini API." }]} />; }
