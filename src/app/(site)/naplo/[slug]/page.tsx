import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import { RecipeBox } from "@/components/RecipeBox";
import { articles, getArticle } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: a.title, description: a.lead, openGraph: { images: [{ url: a.image }] } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];

  return (
    <article>
      <div className="read-progress fixed inset-x-0 top-0 z-50 h-[3px] bg-clay" aria-hidden />
      <header className="wrap pb-12 pt-12 text-center md:pb-16 md:pt-20">
        <p className="flex justify-center gap-3 text-xs text-ink/55">
          <Link href="/naplo" className="uppercase tracking-[0.14em] hover:text-ink">
            Napló
          </Link>
          <span>·</span>
          <span className="uppercase tracking-[0.14em]">{article.category}</span>
          <span>·</span>
          <span>{article.ingredients ? `${article.readingTime} · ${article.serves}` : `${article.readingTime} olvasás`}</span>
        </p>
        <h1 className="display mx-auto mt-6 max-w-4xl text-[clamp(2.8rem,7vw,6rem)]">
          <span className="line-mask">
            <span>{article.title}</span>
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-[1.2rem] text-ink/70" data-reveal>
          {article.lead}
        </p>
        <p className="mt-6 text-sm text-ink/50">{article.date}</p>
      </header>

      <div className="wrap">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-oat md:aspect-[21/9]" data-reveal="clip">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1536px) 1300px, 94vw"
            className="object-cover"
            style={{ objectPosition: article.imagePosition ?? "center" }}
          />
        </div>
      </div>

      <div className="wrap py-16 md:py-24">
        {article.ingredients && (
          <div className="mx-auto mb-12 max-w-[42rem]">
            <RecipeBox
              ingredients={article.ingredients}
              extras={article.extras}
              serves={article.serves}
              portions={article.portions}
              title={article.title}
            />
          </div>
        )}
        <div className="prose-sz mx-auto max-w-[42rem]">
          {article.body.map((b, i) => {
            if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
            if (b.type === "list")
              return (
                <ul key={i}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              );
            return <p key={i}>{b.text}</p>;
          })}
        </div>
      </div>

      <div className="wrap pb-24 md:pb-36">
        <Link
          href={`/naplo/${next.slug}`}
          className="group flex flex-col gap-4 rounded-[2rem] bg-oat/80 p-8 transition-colors hover:bg-oat md:flex-row md:items-center md:justify-between md:p-12"
        >
          <span>
            <span className="eyebrow text-moss">Következő bejegyzés</span>
            <span className="display mt-3 block text-[clamp(1.9rem,3.6vw,3rem)]">{next.title}</span>
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest text-paper transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
            <ArrowRight />
          </span>
        </Link>
      </div>
    </article>
  );
}
