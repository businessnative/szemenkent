export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pb-12 pt-12 md:pb-16 md:pt-20">
      <p className="eyebrow flex items-center gap-3 text-moss" data-reveal="fade">
        <span className="h-px w-10 bg-current" />
        {eyebrow}
      </p>
      <h1 className="display mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)]">
        <span className="line-mask">
          <span style={{ ["--d" as string]: "60ms" }}>{title}</span>
        </span>
      </h1>
      {lead && (
        <p
          className="mt-7 max-w-2xl text-[1.1rem] leading-relaxed text-ink/70 md:text-[1.2rem]"
          data-reveal
          style={{ ["--d" as string]: "260ms" }}
        >
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
