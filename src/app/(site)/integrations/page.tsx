import { Page } from "@/components/PageKit";
export const metadata = { title: "Integrations · PersuadeIQ" };
const cat = (t: string, items: string[]) => ({ t, d: items.join(" · ") });
export default function P() { return <Page hero={{ eyebrow: "Integrations", title: "Your stack, amplified.", accent: "Not replaced.", sub: "PersuadeIQ works beside the tools you already use. Today that means copy-and-paste and CSV in the workspace plus one HTTP endpoint. Native connectors are planned." }} blocks={[
  { eyebrow: "Available now", title: "Live today.", cols: 3, cards: [{ t: "Web workspace", d: "Score, optimize and scan from the dashboard." }, { t: "CSV / text upload", d: "Export copy from any tool and scan it in bulk." }, { t: "HTTP scoring endpoint", d: "POST /api/score for signed-in sessions." }] },
  { eyebrow: "Planned connectors", title: "Where we want to plug in.", panel: true, cols: 3, cards: [cat("Email & messaging", ["Mailchimp", "Klaviyo", "Braze"]), cat("AI assistants", ["Claude", "ChatGPT", "Copilot", "Gemini"]), cat("Content & design", ["Notion", "Google Docs", "Figma"]), cat("Project management", ["Asana", "Jira"]), cat("Ad platforms", ["Google Ads", "Meta Ads"]), cat("E-commerce", ["Shopify"])] },
  { eyebrow: "Heads up", title: "Planned means planned.", body: "No connector in the ‘planned’ list exists yet, and we don’t have partnerships with those vendors. Tell us which one you need most on the contact page." },
]} />; }
