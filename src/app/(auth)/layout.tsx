import Link from "next/link";
import { Logo } from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen md:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-between px-6 py-8 md:px-16">
        <Logo size={56} />
        <div className="mx-auto w-full max-w-[420px] py-10">{children}</div>
        <Link href="/" className="text-[13px] text-mute">← Back to website</Link>
      </div>
      <div className="relative hidden overflow-hidden bg-navy md:block"><div className="absolute inset-0 bg-aura opacity-70" />
        <div className="relative flex h-full flex-col justify-center px-16 text-white"><p className="eyebrow !text-white/60">[ The marketing performance intelligence layer ]</p><p className="mt-5 text-[44px] font-bold leading-[1.1] tracking-tight">Know how every message will land <span className="text-[#ff6b6b]">before you launch it.</span></p><p className="mt-6 max-w-[420px] text-white/70">Score, rank and rewrite your marketing content in seconds.</p></div></div>
    </div>
  );
}
