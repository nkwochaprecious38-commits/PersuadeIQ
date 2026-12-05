import { Page } from "@/components/PageKit"; import { Code } from "@/components/mocks";
export const metadata = { title: "API · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "PersuadeIQ API", title: "Put scoring", accent: "inside your product.", sub: "One call returns a score, a band and the drivers. No model to train, no data to collect.", cta: { label: "Talk to us", href: "/contact" }, aside: <Code>{`POST /api/score
Content-Type: application/json

{ "text": "Earn more where it matters most.",
  "channel": "Email" }

200 OK
{ "result": { "score": 79, "band": "Good",
  "drivers": [ … ], "issues": [ … ] } }`}</Code> }} blocks={[
  { eyebrow: "Why the API", title: "Built for platforms.", cards: [{ t: "One API call", d: "Score a message and get reasons back in the same response." }, { t: "Deterministic", d: "Same input, same output. Easy to test and audit." }, { t: "Under your brand", d: "Deliver it as your own feature." }] },
  { eyebrow: "Status", title: "Honest status.", body: "Today /api/score is available to signed-in sessions. Key-based external access is not built yet. Contact us if you need it for a platform integration." }]} />; }
