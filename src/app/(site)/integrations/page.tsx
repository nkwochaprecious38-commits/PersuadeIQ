import { Page } from "@/components/PageKit";
export const metadata = { title: "Integrations · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "Integrations", title: "Works where you", accent: "already work.", sub: "Today PersuadeIQ runs in the web workspace and over an HTTP endpoint. Connectors are on the roadmap." }} blocks={[
  { eyebrow: "Available now", title: "Live today.", cols: 2, cards: [{ t: "Web workspace", d: "Score, rank, optimize and scan from the dashboard." }, { t: "HTTP endpoint", d: "POST /api/score for signed-in sessions." }] },
  { eyebrow: "Planned", title: "On the roadmap.", cols: 4, cards: [{ t: "Claude (MCP)", d: "Score and rewrite in chat." }, { t: "ChatGPT", d: "Custom action." }, { t: "Copilot", d: "Plugin." }, { t: "Gemini", d: "Extension." }] }]} />; }
