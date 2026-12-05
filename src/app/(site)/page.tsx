import Link from "next/link";
import { HeroDemo, Reveal, CountUp, Steps, CTABand, Ring } from "@/components/ui";
import { Chat, Bubble, ScanTable, Code, Pill } from "@/components/mocks";

const channels = [
  ["Email", "Silverton Stores", "Hello there. Your closet is calling. Complete your order now."], ["Web banner", "northgatehomes.com", "Calling all homebodies! Shop now"], ["Push", "Meridian Bank", "New year, new you!"],
  ["Social", "Sponsored", "New year, new you!"], ["SMS", "Northgate Homes", "Calling all homebodies! Shop now at northgatehomes.com"], ["Pop-up", "Voltline Mobile", "Sign up for email & save 20%"]];
const h2h = [["Picks the winner", "87.5", "51"], ["Ranks like customers did", "79", "20"], ["Same ranking every time", "100", "3.5"], ["Flags real compliance risk", "68.8", "18–34"]];
const dims = [["Emotion", "What it appeals to."], ["Narrative", "The story it tells."], ["Structure", "The order of the pieces."], ["Tone", "How it sounds."], ["Call to action", "The ask."]];

export default function Home() {
  return (<>
    {/* 1 Hero */}
    <section className="bg-aura"><div className="wrap grid items-center gap-16 pb-20 pt-10 md:grid-cols-[1.05fr_1fr] md:pt-16">
      <div className="reveal"><p className="eyebrow">[ The marketing performance intelligence layer ]</p>
        <h1 className="h1 mt-6 text-[36px] md:text-[48px]">Know how every message will land <span className="text-brand">before you launch it.</span></h1>
        <p className="lead mt-6 max-w-[560px]">PersuadeIQ scores how customers are likely to respond to your campaigns, shows the words moving the score, then rewrites the weak ones in your brand voice.</p>
        <Link href="/signup" className="btn mt-9 px-10 py-5 text-[18px]">Start free trial</Link>
        <div className="mt-10 flex flex-wrap items-center gap-2.5"><span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-mute">Works inside</span>{["Claude", "ChatGPT", "Copilot", "Gemini"].map((c) => <span key={c} className="chip">{c}</span>)}<span className="chip border-dashed font-mono text-[12px]">Your platform · API</span></div>
      </div>
      <div className="reveal pt-10 [animation-delay:.15s]"><HeroDemo /></div>
    </div></section>

    {/* 2 Trusted + stats */}
    <section className="wrap pt-6 text-center"><p className="text-[15px] text-navy">Built for teams in <mark className="bg-teal/15 px-1">banking, retail, travel, hospitality and telecom</mark></p>
      <div className="relative mt-8 overflow-hidden" style={{ overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)" }}><div className="marquee flex w-max gap-16 py-4 text-[22px] font-bold tracking-tight text-navy/30">{[...Array(2)].flatMap((_, k) => ["NORTHGATE", "Meridian", "voltline", "SILVERTON", "Harbor&Co", "Lumen", "ATLAS TRAVEL", "Fernbank"].map((n) => <span key={n + k}>{n}</span>))}</div></div>
      <p className="mt-2 text-[12px] text-mute">Placeholder names for illustration. Customer logos will appear once we have permission to show them.</p>
      <div className="mt-14 grid gap-10 md:grid-cols-3">{[[5, "message dimensions scored", ""], [6, "channels supported", ""], [2, "seconds to a score", "<"]].map(([n, l, p]) => <Reveal key={String(l)}><p className="text-[56px] font-black leading-none tracking-tight text-navy"><CountUp to={Number(n)} prefix={String(p)} /></p><p className="mt-2 text-mute">{l}</p></Reveal>)}</div></section>

    {/* 3 Problem */}
    <section className="wrap mt-28"><div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center"><Reveal><p className="eyebrow-red">[ The problem ]</p><h2 className="h2 mt-4">You make more content than ever. You find out what works <span className="text-brand">after it launches</span>.</h2><p className="lead mt-5">A cart reminder email spreads into a field of content across email, banners, push, social and SMS. Two weeks later you learn which ones were weak, after the budget is spent.</p><div className="mt-6 flex gap-6 font-mono text-[12px] uppercase tracking-wider text-mute"><span>Launched</span><span>→ Day 1</span><span>→ Day 14</span></div></Reveal>
      <Reveal><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{channels.map(([c, who, t], i) => <div key={i} className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm" style={{ transform: `rotate(${(i % 3 - 1) * 1.2}deg)` }}><p className="font-mono text-[10px] uppercase tracking-wider text-mute">{c}</p><p className="mt-1 text-[11px] text-mute">{who}</p><p className="mt-3 text-[14px] font-medium leading-snug text-navy">{t}</p></div>)}</div></Reveal></div></section>

    {/* 4 What it does */}
    <section className="wrap mt-28"><div className="panel px-6 py-16 md:px-14 md:py-24"><p className="eyebrow-red">[ What PersuadeIQ does ]</p><h2 className="h2 mt-4 max-w-[520px]">Find out before it launches.</h2>
      <div className="mt-14"><Steps steps={[
        { tag: "Scan", title: "See everything you run, in one place.", body: "Paste or upload email, web, ad and app messages. PersuadeIQ lines them all up across every channel.", visual: <ScanTable /> },
        { tag: "Score", title: "Know how each one will perform.", body: "Every asset gets a score out of 100 and the drivers behind it, so you see which words help and which hold it back.", visual: <div className="flex items-center gap-6 p-4"><Ring value={78} size={96} /><div className="space-y-2 text-[14px]"><p className="font-medium text-navy">Cart reminder email</p><p><Pill tone="green">Emotion · Gratitude +6.1</Pill></p><p><Pill tone="red">Call to action · “Learn more” −2.4</Pill></p></div></div> },
        { tag: "Rank", title: "Fix what matters first.", body: "Your weakest content rises to the top with the reasons it underperforms, so effort goes where it counts.", visual: <ScanTable /> },
        { tag: "Optimize", title: "Launch the version that wins.", body: "PersuadeIQ rewrites it in your brand voice and within your rules, re-scores every version and puts the best on top.", visual: <div className="space-y-3 p-2"><div className="flex gap-4 rounded-2xl border border-black/10 p-4"><Ring value={37} size={52} /><p className="text-[14px]">Hello there. Your closet is calling. Complete your order now.</p></div><div className="flex gap-4 rounded-2xl border border-teal p-4"><Ring value={94} size={52} /><p className="text-[14px]">Kat, your picks are still in your bag, and they ship free over $50.</p></div></div> },
      ]} /></div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6"><div><p className="text-[20px] font-bold text-navy">See it on your own campaign</p><p className="text-mute">Bring a live campaign. We’ll scan, score and rank it with you.</p></div><Link href="/contact" className="btn">Book a demo</Link></div></div></section>

    {/* 5 vs general AI */}
    <section className="wrap mt-28"><p className="eyebrow-red">[ Head to head ]</p><h2 className="h2 mt-4 max-w-[700px]">Why not just ask a general AI model?</h2><p className="lead mt-5 max-w-[720px]">A chatbot can write a version. It can’t tell you, repeatably and with reasons, which version is stronger. PersuadeIQ scores every draft with the same transparent rules every time.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">{[["Same score every time", "Deterministic scoring: identical input always returns identical output, so rankings are auditable.", "100%"], ["Reasons, not vibes", "Each score lists the dimension and the words that moved it.", "5 dimensions"], ["Brand rules enforced", "Banned and required terms plus length limits are checked on every rewrite.", "3 rule types"], ["Honest limits", "Scores are rule-based estimates, not a forecast of real conversions. We say so in the product.", "No hype"]].map(([t, b, big]) => <Reveal key={t}><div className="h-full rounded-3xl border border-black/10 bg-white p-8 shadow-card"><p className="text-[44px] font-black leading-none text-brand">{big}</p><h3 className="mt-4 text-[22px] font-bold text-navy">{t}</h3><p className="mt-2 text-ink/75">{b}</p></div></Reveal>)}</div>
      <Link href="/model-evaluation" className="mt-8 inline-block font-medium text-blue">How the model is evaluated →</Link></section>

    {/* 6 Tool call demo */}
    <section className="wrap mt-28"><div className="grid items-center gap-12 md:grid-cols-2"><Reveal><p className="eyebrow-red">[ Under the hood ]</p><h2 className="h2 mt-4">Every call comes back with a score and its reasons.</h2><p className="lead mt-5">Whether it’s in the app, your assistant or your own product, the response has the same shape: a score, a band and the drivers.</p></Reveal><Reveal><Code>{`POST /api/score
{ "text": "You've earned an upgrade. Get the new phone for $0 down.", "channel": "SMS" }

200 OK
{ "result": { "score": 85, "band": "Strong",
  "drivers": [ {"dimension":"Emotion","label":"Achievement","delta":14}, … ] } }`}</Code></Reveal></div>
      <div className="mt-14 grid gap-6 md:grid-cols-4">{[["6", "emotion families"], ["5", "dimensions"], ["3", "brand-rule types"], ["0", "random numbers"]].map(([n, l]) => <Reveal key={l}><p className="text-[44px] font-black text-navy">{n}</p><p className="text-mute">{l}</p></Reveal>)}</div></section>

    {/* 7 How it works */}
    <section className="wrap mt-28"><p className="eyebrow-red">[ How it works ]</p><h2 className="h2 mt-4">We don’t guess. We score.</h2><p className="lead mt-5 max-w-[760px]">PersuadeIQ breaks your message into its parts, checks each against clear rules and gives you a score with the reasons behind it.</p>
      <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_1fr]"><div className="window p-8"><p className="font-mono text-[11px] uppercase tracking-wider text-mute">Your message</p><p className="mt-3 text-[22px] leading-snug text-navy">You’ve earned <mark className="bg-teal/20">an upgrade</mark>. Get the new phone for <mark className="bg-blue/15">$0 down</mark>, and <mark className="bg-brand/15">check your offer</mark> in two minutes.</p>
        <div className="mt-6 flex items-center gap-5"><Ring value={85} size={84} /><div><p className="text-[28px] font-bold text-navy">+24%</p><p className="text-[13px] text-mute">relative estimate vs. your current version</p></div></div>
        <ul className="mt-6 space-y-2 text-[14px]">{[["Emotion · Achievement", "+18"], ["Narrative · Reward", "+9"], ["Offer · Stated up front", "+12"], ["Call to action · Names the step", "+7"]].map(([a, b]) => <li key={a} className="flex justify-between border-t border-black/5 pt-2"><span>{a}</span><b className="text-[#237804]">{b}</b></li>)}</ul></div>
        <div className="space-y-3">{[["1", "Break it apart"], ["2", "Check each part"], ["3", "Score it, with its uplift"]].map(([n, t]) => <div key={n} className="flex items-center gap-4 rounded-2xl bg-wash p-5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy font-bold text-white">{n}</span><b className="text-[18px] text-navy">{t}</b></div>)}
          <div className="grid grid-cols-2 gap-3 pt-2">{dims.map(([d, t]) => <div key={d} className="rounded-2xl border border-black/10 p-4"><p className="font-bold text-navy">{d}</p><p className="text-[13px] text-mute">{t}</p></div>)}</div><Link href="/platform" className="inline-block pt-2 font-medium text-blue">See the full walkthrough →</Link></div></div></section>

    {/* 8 Products */}
    <section className="wrap mt-28"><p className="eyebrow-red">[ The products ]</p><h2 className="h2 mt-4">Use it wherever your team <span className="text-brand">already works</span>.</h2>
      <div className="mt-14 space-y-24">
        <div className="grid items-center gap-12 md:grid-cols-2"><div><p className="font-mono text-[12px] uppercase text-mute">For individuals & teams</p><h3 className="mt-2 text-[34px] font-bold text-navy">PersuadeIQ MCP</h3><p className="lead mt-4">See the response while you write. Score and rewrite inside the AI assistant you already use.</p><ul className="mt-6 space-y-3">{[["Know before you send", "A score and the words moving it."], ["Get stronger versions", "Ranked alternatives, on demand."], ["Stay on brand", "Your brand rules, built in."]].map(([a, b]) => <li key={a} className="border-t border-black/10 pt-3"><b className="text-navy">{a}</b><span className="text-mute"> · {b}</span></li>)}</ul><div className="mt-7 flex items-center gap-4"><Link href="/signup" className="btn">Start free trial</Link><span className="text-[14px] text-mute">15 credits over 14 days, then from $47 a month. The assistant connector is in development; the same scoring runs in the web workspace today.</span></div></div>
          <Chat><Bubble me>How will lapsed loyalty members react to this email?</Bubble><Bubble><b>score</b> · <Pill tone="green">78/100</Pill><br /><span className="text-[13px]">Strong on gratitude. The call to action holds it back.</span></Bubble><Bubble me>Give me five better versions, ranked.</Bubble><Bubble>1. “Your points are waiting. Use them by Friday.” <Pill tone="green">91</Pill></Bubble></Chat></div>
        <div className="grid items-center gap-12 md:grid-cols-2"><div className="order-2 md:order-1"><ScanTable /></div><div className="order-1 md:order-2"><p className="font-mono text-[12px] uppercase text-mute">For marketing teams</p><h3 className="mt-2 text-[34px] font-bold text-navy">Market Scan</h3><p className="lead mt-4">Find out which of your live content is losing. Score up to 500 assets at once and get a ranked plan of what to fix first.</p><ul className="mt-6 space-y-3">{[["Every asset, scored", "Across email, web and app."], ["Ranked", "Weakest first, with reasons."], ["A plan, not a report", "What to fix first."]].map(([a, b]) => <li key={a} className="border-t border-black/10 pt-3"><b className="text-navy">{a}</b><span className="text-mute"> · {b}</span></li>)}</ul><Link href="/market-scan" className="btn mt-7">Learn more</Link></div></div>
        <div className="grid items-center gap-12 md:grid-cols-2"><div><p className="font-mono text-[12px] uppercase text-mute">For martech platforms</p><h3 className="mt-2 text-[34px] font-bold text-navy">PersuadeIQ API</h3><p className="lead mt-4">Put scoring inside your product. One call, no model to train.</p><Link href="/api" className="btn mt-7">Talk to us</Link></div><Code>{`POST /api/score
200 OK
{
  "score": 79,
  "band": "Good",
  "drivers": [{ "dimension": "Structure", "delta": 4 }]
}`}</Code></div>
      </div></section>

    {/* 9 Use cases by industry */}
    <section className="wrap mt-28"><p className="eyebrow-red">[ In market ]</p><h2 className="h2 mt-4">Built for the way each industry writes.</h2><p className="lead mt-5 max-w-[700px]">Pick your industry for the channels, risks and message types we see most.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-4">{[["Financial services", "financial-services", "Clear offers, careful claims."], ["Retail", "retail", "Cart, loyalty and promo messages."], ["Travel & hospitality", "travel-hospitality", "Urgency without noise."], ["Telecom", "telecom", "Upgrades, plans and renewals."]].map(([t, s, d]) => <Link key={s} href={`/solutions/${s}`} className="group rounded-3xl border border-black/10 bg-white p-6 shadow-card transition hover:-translate-y-1"><h3 className="text-[20px] font-bold text-navy">{t}</h3><p className="mt-2 text-mute">{d}</p><span className="mt-6 inline-block font-medium text-blue">Explore →</span></Link>)}</div>
      <div className="mt-10 rounded-3xl bg-wash p-8 text-center"><p className="text-[18px] text-navy">Customer stories are coming. We only publish results with the customer’s permission.</p><Link href="/resource-library/case-studies" className="mt-3 inline-block font-medium text-blue">See what we publish →</Link></div></section>

    {/* 10 Pricing */}
    <section className="wrap mt-28"><p className="eyebrow-red">[ Pricing ]</p><h2 className="h2 mt-4">Start where you are.</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2"><div className="rounded-3xl border border-black/10 bg-white p-8 shadow-card"><p className="font-mono text-[12px] uppercase text-mute">Free trial</p><h3 className="mt-2 text-[28px] font-bold text-navy">Try PersuadeIQ</h3><p className="mt-4 text-[44px] font-black text-navy">Free</p><p className="text-mute">15 credits over 14 days</p><ul className="mt-5 space-y-2 text-[15px]"><li>✓ Score, rank and rewrite</li><li>✓ No card required</li></ul><Link href="/signup" className="btn mt-7">Start free trial</Link></div>
        <div className="rounded-3xl bg-navy p-8 text-white shadow-card"><p className="font-mono text-[12px] uppercase text-white/50">Paid plans</p><h3 className="mt-2 text-[28px] font-bold">Starter, Growth and Scale</h3><p className="mt-4 text-[44px] font-black">From $47</p><p className="text-white/60">per month</p><ul className="mt-5 space-y-2 text-[15px] text-white/85"><li>✓ 150 to 1,200 credits a month</li><li>✓ Market Scan on Growth and Scale</li></ul><Link href="/pricing" className="btn mt-7">Compare plans</Link></div></div></section>

    <CTABand />
  </>);
}
