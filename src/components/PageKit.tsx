import Link from "next/link";
import { CTABand, Reveal } from "./ui";
export type Block = { eyebrow?: string; title: string; body?: string; cards?: { t: string; d: string }[]; cols?: 2 | 3 | 4; panel?: boolean; node?: React.ReactNode };
export function PageHero({ eyebrow, title, accent, sub, cta = { label: "Start free trial", href: "/signup" }, aside }: { eyebrow: string; title: string; accent?: string; sub: string; cta?: { label: string; href: string } | null; aside?: React.ReactNode }) {
  return (<section className="bg-aura"><div className={`wrap grid items-center gap-12 pb-16 pt-10 md:pt-16 ${aside ? "md:grid-cols-2" : ""}`}><div className="reveal"><p className="eyebrow">[ {eyebrow} ]</p><h1 className="h1 mt-5 md:text-[52px]">{title} {accent && <span className="text-brand">{accent}</span>}</h1><p className="lead mt-5 max-w-[620px]">{sub}</p>{cta && <Link href={cta.href} className="btn mt-8">{cta.label}</Link>}</div>{aside && <div className="reveal [animation-delay:.12s]">{aside}</div>}</div></section>);
}
export function Sections({ blocks }: { blocks: Block[] }) {
  return (<>{blocks.map((b, i) => { const inner = (<><div className="max-w-[760px]">{b.eyebrow && <p className="eyebrow-red">[ {b.eyebrow} ]</p>}<h2 className="h2 mt-4">{b.title}</h2>{b.body && <p className="lead mt-4">{b.body}</p>}</div>
      {b.cards && <div className={`mt-10 grid gap-5 ${{ 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4" }[b.cols ?? 3]}`}>{b.cards.map((c, k) => <Reveal key={c.t}><div className="h-full rounded-3xl border border-black/10 bg-white p-7 shadow-card"><span className="font-mono text-[12px] text-brand">{String(k + 1).padStart(2, "0")}</span><h3 className="mt-3 text-[20px] font-bold text-navy">{c.t}</h3><p className="mt-2 text-[15px] leading-relaxed text-ink/75">{c.d}</p></div></Reveal>)}</div>}
      {b.node && <div className="mt-10">{b.node}</div>}</>);
    return <section key={i} className="wrap mt-24">{b.panel ? <div className="panel px-6 py-14 md:px-14 md:py-20">{inner}</div> : inner}</section>; })}</>);
}
export function Page({ hero, blocks, cta = true }: { hero: Parameters<typeof PageHero>[0]; blocks: Block[]; cta?: boolean }) { return (<><PageHero {...hero} /><Sections blocks={blocks} />{cta && <CTABand />}</>); }
export function Prose({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) { return (<article className="wrap max-w-[860px] pt-10"><p className="eyebrow">[ Legal ]</p><h1 className="h1 mt-4">{title}</h1>{updated && <p className="mt-2 text-mute">Last updated {updated}</p>}<div className="mt-8 space-y-4 text-[16px] leading-relaxed text-ink/85 [&_h2]:mt-8 [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:text-navy">{children}</div></article>); }
