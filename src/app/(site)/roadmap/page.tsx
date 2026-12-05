import { Page } from "@/components/PageKit";
export const metadata = { title: "Roadmap · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "Roadmap", title: "What’s live, what’s", accent: "next.", sub: "Plans can change. Nothing on the ‘next’ list is a commitment.", cta: null }} blocks={[
  { eyebrow: "Live", title: "Shipped.", cols: 3, cards: [{ t: "Scoring", d: "Deterministic score with drivers." }, { t: "AI optimize", d: "Five ranked rewrites with brand rules." }, { t: "Market Scan", d: "Bulk scoring and ranking." }] },
  { eyebrow: "Next", title: "Planned.", cols: 3, cards: [{ t: "MCP connector", d: "Use PersuadeIQ inside AI assistants." }, { t: "API keys", d: "External API access." }, { t: "Teams", d: "Shared workspaces and roles." }] }]} />; }
