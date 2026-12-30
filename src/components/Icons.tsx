import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const Bag = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V7a3 3 0 0 1 6 0v1" />
  </svg>
);
export const Plus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Minus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
  </svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Check = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const Search = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
);
export const Pin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.5" />
  </svg>
);
export const Clock = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.500V12l3 2" />
  </svg>
);
export const Leaf = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15" />
    <path d="M5 19c3-5 6-8 10-10" />
  </svg>
);
export const Jar = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 3h8v3H8zM7 6h10a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2Z" />
    <path d="M5 13h14" />
  </svg>
);
export const Box = (p: P) => (
  <svg {...base} {...p}>
    <path d="m3 8 9-4 9 4v8l-9 4-9-4V8Z" />
    <path d="m3 8 9 4 9-4M12 12v8" />
  </svg>
);
export const Refresh = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5" />
    <path d="M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5" />
  </svg>
);
export const Trash = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
  </svg>
);
export const Heart = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7-4.300-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.700-7 10-7 10Z" />
  </svg>
);
export const Repeat = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3" />
  </svg>
);
export const Gift = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.500-3-5-3.500-5-1.500S9.500 7 12 7Zm0 0c1.500-3 5-3.500 5-1.500S14.500 7 12 7Z" />
  </svg>
);
export const Bike = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="6" cy="16" r="3.500" />
    <circle cx="18" cy="16" r="3.500" />
    <path d="M6 16l4-8h5l3 8M10 8H8M12.500 16l2.500-8" />
  </svg>
);
export const Menu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

/** A márkajel: egyetlen mag. */
export const Seed = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...p}>
    <path
      fill="currentColor"
      d="M12 2.500c4.200 2.700 6.200 6.100 6.200 9.800 0 4.700-2.600 8.200-6.200 9.200-3.600-1-6.200-4.500-6.200-9.200 0-3.700 2-7.100 6.200-9.800Z"
    />
    <path
      d="M12 7.500v9"
      stroke="var(--seed-line, #f6f1e7)"
      strokeWidth="1.3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
