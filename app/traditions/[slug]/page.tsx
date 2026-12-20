import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import CtaBand from "@/components/CtaBand";
import { getTradition, traditions } from "@/lib/data/traditions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return traditions.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTradition(slug);
  if (!t) return {};
  return { title: `${t.title} Weddings`, description: t.summary };
}

export default async function TraditionPage({ params }: Props) {
  const { slug } = await params;
  const t = getTradition(slug);
  if (!t) notFound();

  const others = traditions.filter((x) => x.slug !== t.slug);

  return (
    <>
      <PageHero photo={t.hero} eyebrow={`${t.region} India`} devanagari={t.devanagari} title={`${t.title} Weddings`} subtitle={t.summary} />

      {/* INTRO */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <Reveal>
          <p className="eyebrow">The Spirit</p>
          <p className="display mt-5 text-3xl leading-snug md:text-4xl">{t.intro}</p>
          <div className="mt-10">
            <p className="eyebrow mb-4">Signature moments</p>
            <ul className="flex flex-wrap gap-2">
              {t.signatures.map((s) => (
                <li key={s} className="border border-gold/50 px-4 py-2 font-serif text-lg italic">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Photo photo={t.cover} className="arch frame aspect-[4/5] w-full" sizes="(min-width:768px) 40vw, 100vw" />
        </Reveal>
      </section>

      {/* COMMUNITIES */}
      <section className="jaali-light bg-paper/70 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-center">Communities &amp; Rituals</p>
          <h2 className="display mt-4 text-center text-4xl md:text-5xl">
            The details <em className="text-sindoor">we never miss.</em>
          </h2>

          <div className="mt-16 space-y-16">
            {t.communities.map((c, i) => (
              <Reveal key={c.name} className="grid gap-8 border-t border-gold/40 pt-10 md:grid-cols-[1fr_2fr]">
                <div>
                  <span className="display text-5xl gold-text">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-2 text-4xl">{c.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    <span className="eyebrow mb-1 block !text-[0.6rem]">Attire</span>
                    {c.attire}
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-3">
                  {c.rituals.map((r) => (
                    <div key={r.title} className="bg-ivory p-6 ring-1 ring-ink/5">
                      <h4 className="font-serif text-xl text-sindoor">{r.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.text}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className={`grid grid-cols-2 gap-4 ${t.gallery.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          {t.gallery.map((p, i) => (
            <Reveal key={p.src} delay={i * 80} className={i % 2 === 1 ? "md:mt-12" : ""}>
              <Photo photo={p} className="aspect-[3/4] w-full" sizes="(min-width:768px) 25vw, 50vw" />
              {p.place && <p className="eyebrow mt-3 !text-[0.6rem]">{p.place}</p>}
            </Reveal>
          ))}
        </div>

        <Ornament className="my-20" />

        <p className="eyebrow text-center">Other traditions</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/traditions/${o.slug}`} className="group relative block aspect-[4/3] overflow-hidden">
              <Photo photo={o.cover} className="absolute inset-0" imgClassName="group-hover:scale-105" sizes="(min-width:768px) 33vw, 100vw" />
              <div className="absolute inset-0 bg-ink/50 transition-colors group-hover:bg-ink/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-ivory">
                <span className="font-deva text-gold-soft">{o.devanagari}</span>
                <span className="display text-3xl">{o.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={`Planning a ${t.title} wedding?`} />
    </>
  );
}
