import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Palette from "@/components/Palette";
import Ornament from "@/components/Ornament";
import CtaBand from "@/components/CtaBand";
import { ceremonies, getCeremony } from "@/lib/data/ceremonies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ceremonies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCeremony(slug);
  if (!c) return {};
  return { title: c.name, description: `${c.tagline} ${c.intro[0]}` };
}

export default async function CeremonyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCeremony(slug);
  if (!c) notFound();

  const idx = ceremonies.findIndex((x) => x.slug === c.slug);
  const prev = ceremonies[(idx - 1 + ceremonies.length) % ceremonies.length];
  const next = ceremonies[(idx + 1) % ceremonies.length];
  const [g1, g2, g3, g4] = c.gallery;

  return (
    <>
      <PageHero photo={c.hero} eyebrow={`Celebration ${c.order} · ${c.when}`} devanagari={c.devanagari} title={c.name} subtitle={c.tagline} />

      {/* INTRO */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <Reveal>
          <p className="eyebrow">The Mood</p>
          <p className="display mt-4 text-4xl text-sindoor italic">{c.mood}</p>
          <dl className="mt-10 space-y-5 border-t border-gold/40 pt-6 text-sm">
            <div className="flex justify-between gap-6">
              <dt className="eyebrow">When</dt>
              <dd className="text-right text-ink-soft">{c.when}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="eyebrow">Also known as</dt>
              <dd className="text-right text-ink-soft">{c.regional.map((r) => r.name).slice(0, 3).join(", ")}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={120} className="space-y-5 text-[1.02rem] leading-relaxed text-ink-soft">
          {c.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
      </section>

      {/* MOODBOARD */}
      <section className="jaali-light bg-paper/70 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">Moodboard</p>
              <h2 className="display mt-3 text-4xl md:text-5xl">
                {c.name}, <em className="text-sindoor">beautifully styled.</em>
              </h2>
            </div>
            <span className="font-deva hidden text-5xl text-gold/60 md:block">{c.devanagari}</span>
          </div>

          <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
            <Reveal className="col-span-2 row-span-2">
              <Photo photo={c.cover} className="h-full w-full" sizes="(min-width:768px) 50vw, 100vw" />
            </Reveal>
            {g1 && (
              <Reveal delay={80} className="row-span-2">
                <Photo photo={g1} className="h-full w-full" sizes="(min-width:768px) 25vw, 50vw" />
              </Reveal>
            )}
            <Reveal delay={140} className="flex flex-col justify-between bg-ivory p-6 ring-1 ring-ink/5">
              <p className="eyebrow">Palette</p>
              <div className="flex flex-wrap gap-2">
                {c.palette.map((s) => (
                  <span key={s.hex} title={s.name} className="h-9 w-9 rounded-full ring-1 ring-ink/10" style={{ backgroundColor: s.hex }} />
                ))}
              </div>
            </Reveal>
            <Reveal delay={200} className="bg-ivory p-6 ring-1 ring-ink/5">
              <p className="eyebrow border-b border-ink/15 pb-3">Key elements</p>
              <ul className="mt-3 space-y-1 font-serif text-[1.05rem] italic text-ink">
                {c.keyElements.slice(0, 4).map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </Reveal>
            {g2 && (
              <Reveal delay={80} className="col-span-1 row-span-2">
                <Photo photo={g2} className="h-full w-full" sizes="(min-width:768px) 25vw, 50vw" />
              </Reveal>
            )}
            {g3 && (
              <Reveal delay={140} className="col-span-1 row-span-2 md:col-span-2">
                <Photo photo={g3} className="h-full w-full" sizes="(min-width:768px) 50vw, 50vw" />
              </Reveal>
            )}
            <Reveal
              delay={200}
              className={`flex items-center bg-[#e9dccb] p-6 ${g4 ? "" : "col-span-2 md:col-span-1"} row-span-1`}
            >
              <p className="display text-2xl leading-snug text-ink italic">
                Tradition,
                <br />
                in its most beautiful form.
              </p>
            </Reveal>
            {g4 && (
              <Reveal delay={240}>
                <Photo photo={g4} className="h-full w-full" sizes="(min-width:768px) 25vw, 50vw" />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* RITUALS */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">The Rituals</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              What happens, <em className="text-sindoor">and why.</em>
            </h2>
            <div className="mt-10">
              <p className="eyebrow mb-5">Colour story</p>
              <Palette swatches={c.palette} vertical />
            </div>
          </Reveal>
          <div className="divide-y divide-gold/30 border-y border-gold/30">
            {c.rituals.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="grid grid-cols-[3rem_1fr] gap-4 py-8">
                <span className="display text-2xl gold-text">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-2xl">{r.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REGIONAL + WE HANDLE */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Ornament className="mb-16" />
        <div className="grid gap-16 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Across India</p>
            <h3 className="display mt-3 text-3xl">Many names, one spirit</h3>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {c.regional.map((r) => (
                <li key={r.region + r.name} className="border-l border-gold/50 pl-4">
                  <span className="eyebrow block !text-[0.6rem]">{r.region}</span>
                  <span className="font-serif text-xl">{r.name}</span>
                </li>
              ))}
            </ul>
            <Link href="/traditions" className="mt-8 inline-block text-xs tracking-[0.25em] text-sindoor uppercase link-underline">
              Explore regional traditions →
            </Link>
          </Reveal>
          <Reveal delay={120} className="bg-paper p-8 md:p-10">
            <p className="eyebrow">What we take care of</p>
            <ul className="mt-6 space-y-3">
              {c.weHandle.map((w) => (
                <li key={w} className="flex items-center gap-3 font-serif text-xl">
                  <span className="text-xs text-gold">✦</span>
                  {w}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-sindoor px-6 py-3 text-[0.65rem] tracking-[0.25em] text-ivory uppercase transition-colors hover:bg-sindoor-dark"
            >
              Plan your {c.name}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PREV / NEXT */}
      <nav className="grid border-t border-ink/10 md:grid-cols-2">
        {[
          { c: prev, label: "Previous" },
          { c: next, label: "Next" },
        ].map(({ c: x, label }) => (
          <Link
            key={label}
            href={`/ceremonies/${x.slug}`}
            className={`group relative flex h-56 items-end overflow-hidden p-8 ${label === "Next" ? "md:justify-end md:text-right" : ""}`}
          >
            <Photo photo={x.cover} className="absolute inset-0" imgClassName="group-hover:scale-105" sizes="50vw" />
            <div className="absolute inset-0 bg-ink/55 transition-colors group-hover:bg-ink/45" />
            <div className="relative text-ivory">
              <p className="eyebrow !text-ivory/70">{label}</p>
              <p className="display mt-1 text-4xl">{x.name}</p>
            </div>
          </Link>
        ))}
      </nav>

      <CtaBand />
    </>
  );
}
