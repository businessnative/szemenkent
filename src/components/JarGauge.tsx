/**
 * Kis üveg, amely a választott mennyiséggel együtt telik meg: a felszín
 * hullámzik, és minden változáskor pár szem pereg bele.
 * 1 kg / 1 l = egy teli üveg; efölött újabb üveg kezdődik.
 */
export function JarGauge({
  amount,
  liquid = false,
  className = "",
}: {
  amount: number;
  liquid?: boolean;
  className?: string;
}) {
  const jars = Math.max(1, Math.ceil(amount / 1000));
  const fill = amount - (jars - 1) * 1000; // az utolsó üveg töltöttsége, 0–1000
  const level = Math.min(1, fill / 1000);
  const top = 32;
  const bottom = 114;
  const y = bottom - (bottom - top) * level;
  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div className={`flex items-end gap-2 ${className}`} aria-hidden>
      <svg viewBox="0 0 80 120" className="h-28 w-auto text-forest">
        <defs>
          <clipPath id="jar-body">
            <path d="M14 26h52a8 8 0 0 1 8 8v70a12 12 0 0 1-12 12H18A12 12 0 0 1 6 104V34a8 8 0 0 1 8-8Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#jar-body)">
          <g style={{ transform: `translateY(${y}px)`, transition: `transform 0.9s ${ease}` }}>
            <rect x="-10" y="0" width="100" height="120" fill={liquid ? "var(--color-honey)" : "var(--color-clay)"} opacity="0.88" />
            {/* hullámzó felszín: kétszer olyan széles, mint az üveg, és folyamatosan csúszik */}
            <path
              className="jar-wave"
              d="M-80 0 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V6 H-80 Z"
              fill={liquid ? "var(--color-honey)" : "var(--color-clay)"}
              opacity="0.88"
              transform="translate(0 -2.500)"
            />
            <path
              className="jar-wave jar-wave-2"
              d="M-80 0 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V5 H-80 Z"
              fill={liquid ? "#f2d79c" : "var(--color-honey)"}
              opacity="0.45"
              transform="translate(0 -3.500)"
            />
          </g>
          {/* lepergő szemek – a key miatt minden mennyiségváltozáskor újraindul */}
          <g key={amount} className="jar-grains">
            {[30, 38, 44, 50, 36, 47].map((cx, i) => (
              <ellipse
                key={i}
                cx={cx}
                cy={0}
                rx={liquid ? 1.300 : 1.800}
                ry={liquid ? 2.600 : 1.300}
                fill={liquid ? "var(--color-honey)" : "var(--color-clay)"}
                style={{ ["--fall" as string]: `${y}px`, animationDelay: `${i * 55}ms` }}
              />
            ))}
          </g>
        </g>
        <path
          d="M14 26h52a8 8 0 0 1 8 8v70a12 12 0 0 1-12 12H18A12 12 0 0 1 6 104V34a8 8 0 0 1 8-8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="18" y="6" width="44" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M22 20v6M58 20v6" stroke="currentColor" strokeWidth="2" />
        <path d="M16 44v42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
      </svg>
      {jars > 1 && <span className="pb-1 font-display text-xl text-forest">× {jars}</span>}
    </div>
  );
}
