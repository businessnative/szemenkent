import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { articles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Napló",
  description: "Gyakorlati ötletek a hulladékcsökkentéshez: kamra, háztartás, piac – lépésről lépésre, ítélkezés nélkül.",
};

export default function JournalPage() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHeader
        eyebrow="Napló"
        title={
          <>
            Ötletek, <em className="text-clay">szemenként.</em>
          </>
        }
        lead="Receptek a kimért alapanyagokhoz és kipróbált megoldások a konyhából, a fürdőszobából, a piacról."
      />

      <section className="wrap pb-24 md:pb-36">
        <Link href={`/naplo/${first.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-center" data-cursor="Elolvasom">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-oat lg:col-span-7" data-reveal="clip">
            <Image
              src={first.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 56vw, 92vw"
              className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]"
              style={{ objectPosition: first.imagePosition ?? "center" }}
            />
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="flex gap-3 text-xs text-ink/55">
              <span className="uppercase tracking-[0.14em]">{first.category}</span>
              <span>·</span>
              <span>{first.date}</span>
            </p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4rem)] transition-colors group-hover:text-clay">
              {first.title}
            </h2>
            <p className="mt-5 text-[1.08rem] text-ink/70">{first.lead}</p>
            <span className="link mt-7 inline-block text-[0.95rem] font-medium">Elolvasom</span>
          </div>
        </Link>

        <ul className="mt-20 grid gap-x-10 gap-y-14 border-t rule pt-14 md:grid-cols-2">
          {rest.map((a, i) => (
            <li key={a.slug} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
              <Link href={`/naplo/${a.slug}`} className="group block" data-cursor="Elolvasom">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[1.6rem] bg-oat">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]"
                    style={{ objectPosition: a.imagePosition ?? "center" }}
                  />
                </div>
                <p className="mt-6 flex gap-3 text-xs text-ink/55">
                  <span className="uppercase tracking-[0.14em]">{a.category}</span>
                  <span>·</span>
                  <span>{a.date}</span>
                </p>
                <h2 className="mt-3 text-[2.1rem] leading-tight transition-colors group-hover:text-clay">{a.title}</h2>
                <p className="mt-3 text-ink/65">{a.lead}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
