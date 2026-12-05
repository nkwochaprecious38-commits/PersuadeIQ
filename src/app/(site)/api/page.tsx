import { Page } from "@/components/PageKit"; import { Code } from "@/components/mocks";
export const metadata = { title: "API · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "PersuadeIQ API", title: "Make your platform the place where content gets", accent: "smarter.", sub: "One call in, one answer out: a score, a band and the drivers. No model to train and no data to collect. Status: available to signed-in sessions today; key-based access is on the roadmap.", cta: { label: "Talk to us", href: "/contact" }, aside: <Code>{`POST /api/score
{ "text": "Earn more where it matters most.", "channel": "Email" }

200 OK
{ "result": { "score": 79, "band": "Good",
  "drivers": [ { "dimension": "Structure", "delta": 4 } ],
  "issues": [] } }`}</Code> }} blocks={[
  { eyebrow: "The flow", title: "Keep the work in your product.", panel: true, cols: 3, cards: [{ t: "Your customer writes", d: "They build a campaign in your editor." }, { t: "Your product asks", d: "One call to score the draft." }, { t: "Your customer sends the winner", d: "They see the score and reasons without leaving." }] },
  { eyebrow: "Where it fits", title: "Put the answer where the decision happens.", cols: 3, cards: [{ t: "Send the strongest line", d: "Score subject lines and pick the best." }, { t: "Test the two best banners", d: "Skip the weakest before testing." }, { t: "Start the week knowing what to refresh", d: "Batch-score live content." }] },
  { eyebrow: "Value", title: "More value for every customer you already have.", cols: 3, cards: [{ t: "More stays in your product", d: "Less copy-pasting into other tools." }, { t: "Deterministic", d: "Same input, same output. Easy to test." }, { t: "Under your brand", d: "Present it as your own feature." }] },
  { eyebrow: "Go live", title: "Live in three steps.", cols: 3, cards: [{ t: "1. Talk to us", d: "Tell us about your use case." }, { t: "2. Get access", d: "We set up a key (roadmap)." }, { t: "3. Ship", d: "Call /score from your editor." }] },
  { eyebrow: "Questions", title: "Quick answers.", faq: [["Can I call it today?", "Only from a signed-in browser session. Keys for server-to-server use are not built yet."], ["What are the limits?", "Messages up to 2,000 characters; one credit per call."], ["Is it trained on my data?", "No. It is rule-based."]] },
]} />; }
