import Link from "next/link";
import { Seed } from "./Icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Szemenként – főoldal"
      className={`group inline-flex items-center gap-2 ${className}`}
    >
      <Seed className="text-clay transition-transform duration-700 ease-out-expo group-hover:rotate-[200deg]" />
      <span
        className="font-display text-[1.35rem] leading-none tracking-[-0.03em] min-[360px]:text-[1.55rem]"
        style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1', fontWeight: 420 }}
      >
        szemenként
      </span>
    </Link>
  );
}
