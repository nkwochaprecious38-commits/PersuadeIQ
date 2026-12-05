import Image from "next/image";
import Link from "next/link";
export function Logo({ size = 48 }: { size?: number }) {
  return (<Link href="/" aria-label="PersuadeIQ home" className="flex items-center"><Image src="/logo.png" alt="PersuadeIQ" width={size} height={Math.round(size * 0.94)} priority className="rounded-lg" /></Link>);
}
