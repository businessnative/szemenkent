import { Seed } from "./Icons";

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="display px-[0.6em] italic" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
            {item}
          </span>
          <Seed className="h-[0.32em] w-[0.32em] shrink-0 text-clay" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
