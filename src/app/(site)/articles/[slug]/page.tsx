import { notFound } from "next/navigation"; import Link from "next/link"; import { ARTICLES } from "@/lib/articles"; import { CTABand } from "@/components/ui";
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) { const a = ARTICLES.find((x) => x.slug === params.slug); return { title: a ? `${a.title} · PersuadeIQ` : "Blog" }; }
export default function A({ params }: { params: { slug: string } }) { const a = ARTICLES.find((x) => x.slug === params.slug); if (!a) notFound();
  return (<><article className="wrap max-w-[780px] pt-10"><Link href="/articles" className="text-[14px] text-blue">← All articles</Link><p className="mt-6 font-mono text-[12px] text-mute">{a.date} · {a.read}</p><h1 className="h1 mt-3">{a.title}</h1><div className="mt-8 space-y-5 text-[18px] leading-[1.7] text-ink/85">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div></article><CTABand /></>); }
