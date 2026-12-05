import { Page } from "@/components/PageKit"; import { Code } from "@/components/mocks";
export const metadata = { title: "How it works · PersuadeIQ" };
export default function P() { return <Page hero={{ eyebrow: "How it works", title: "Scan. Score. Rank.", accent: "Optimize.", sub: "One loop that turns the content you already have into the content you should launch." }} blocks={[
  { eyebrow: "The loop", title: "Four steps, one workflow.", cols: 4, cards: [{ t: "Scan", d: "Paste or upload messages from any channel. Everything lands in one list." }, { t: "Score", d: "Each message gets a 0–100 score and the drivers behind it." }, { t: "Rank", d: "Weakest first, each with the reason it’s weak." }, { t: "Optimize", d: "AI rewrites in your brand voice, each version re-scored and ranked." }] },
  { eyebrow: "What we measure", title: "Five dimensions of a message.", panel: true, cols: 3, cards: [{ t: "Emotion", d: "Achievement, gratitude, belonging, urgency, curiosity and trust, detected from the words used." }, { t: "Narrative", d: "Whether the message speaks to the reader or talks at them." }, { t: "Structure", d: "Length, and whether the offer comes before the ask." }, { t: "Tone", d: "Generic phrasing, shouting and filler that weaken a message." }, { t: "Call to action", d: "A named, specific next step versus ‘learn more’." }, { t: "Offer", d: "A concrete benefit, stated early." }] },
  { eyebrow: "Transparent by design", title: "Every score explains itself.", body: "Scoring is deterministic: the same text always gets the same score. Each point added or lost is listed with its dimension.", node: <Code>{`Emotion  · Achievement          +14
Narrative · Speaks to the reader  +8
Offer    · Stated up front        +12
CTA      · Names the step          +7`}</Code> },
]} />; }
