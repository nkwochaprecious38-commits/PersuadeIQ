import { Page } from "@/components/PageKit";
export const metadata = { title: "Roadmap · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "Roadmap", title: "See what’s new and", accent: "what’s next.", sub: "Plans can change. Nothing under ‘Next’ is a commitment.", cta: null }} blocks={[
  { eyebrow: "Live now", title: "Analysis and content tools.", cols: 3, cards: [{ t: "Market Scan", d: "Bulk scoring and ranking, up to 500 messages." }, { t: "Blog and legal pages", d: "First articles and policies." }, { t: "Evaluate on your own tests", d: "Check the scorer against your A/B results." }] },
  { eyebrow: "Live now", title: "Writing and billing.", cols: 3, cards: [{ t: "Brand rules", d: "Banned, required terms and length limits." }, { t: "AI optimize", d: "Five ranked rewrites, re-scored." }, { t: "Credits and billing", d: "Plans, usage tracking, Selar checkout." }] },
  { eyebrow: "Live now", title: "Foundations.", cols: 3, cards: [{ t: "Deterministic scoring", d: "Score with named drivers." }, { t: "Accounts", d: "Sign up, log in, password reset." }, { t: "Library", d: "Every score and rewrite saved." }] },
  { eyebrow: "Next", title: "Planned.", panel: true, cols: 3, cards: [{ t: "MCP connector", d: "Use PersuadeIQ inside AI assistants." }, { t: "API keys", d: "Server-to-server access." }, { t: "Teams", d: "Shared workspaces and roles." }, { t: "Explain every Market Scan score", d: "Per-asset driver breakdown." }, { t: "More languages", d: "Beyond English." }, { t: "Verified payment webhook relay", d: "Automatic plan activation." }] },
]} />; }
