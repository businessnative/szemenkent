import { Seed } from "./Icons";

/** Körben futó feliratos pecsét – a hős kép sarkában forog. */
export function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`grid place-items-center rounded-full bg-clay text-paper ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text
          fill="currentColor"
          style={{ fontSize: "15.5px", letterSpacing: "0.21em", textTransform: "uppercase", fontWeight: 500 }}
        >
          <textPath href="#badge-circle" textLength="455">
            {text}
          </textPath>
        </text>
      </svg>
      <Seed className="h-[26%] w-[26%]" style={{ ["--seed-line" as string]: "#b4613b" }} />
    </div>
  );
}
