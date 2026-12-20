import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { ceremonies } from "@/lib/data/ceremonies";

export const metadata: Metadata = {
  title: "Celebrations",
  description: "Roka, Haldi, Mehendi, Sangeet, the Wedding and Reception — how we design every ceremony.",
};

export default function CeremoniesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center md:pt-28">
        <p className="eyebrow animate-rise">The Celebrations</p>
        <h1 className="display mt-5 animate-rise text-5xl [animation-delay:120ms] md:text-7xl">
          Six ceremonies. <em className="text-sindoor">One story.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl animate-rise font-serif text-xl italic text-ink-soft [animation-delay:220ms]">
          Each with its own colour, music and meaning — designed to feel distinct, and to belong together.
        </p>
      </section>

      <section className="mx-auto max-w-6xl space-y-24 px-6 pb-28 md:space-y-32">
        {ceremonies.map((c, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal key={c.slug}>
              <article className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Link href={`/ceremonies/${c.slug}`} className="group block">
                  <Photo
                    photo={c.cover}
                    className={`${i % 3 === 0 ? "arch" : ""} frame aspect-[4/5] w-full`}
                    imgClassName="group-hover:scale-105"
                    sizes="(min-width:768px) 50vw, 100vw"
                  />
                </Link>
                <div>
                  <div className="flex items-center gap-4">
                    <span className="display text-5xl gold-text">{c.order}</span>
                    <span className="h-px w-12 bg-gold/50" />
                    <span className="eyebrow">{c.when}</span>
                  </div>
                  <p className="font-deva mt-6 text-2xl text-gold">{c.devanagari}</p>
                  <h2 className="display text-5xl md:text-6xl">{c.name}</h2>
                  <p className="mt-3 font-serif text-2xl italic text-sindoor">{c.tagline}</p>
                  <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">{c.intro[0]}</p>
                  <div className="mt-6 flex gap-2">
                    {c.palette.map((s) => (
                      <span key={s.hex} title={s.name} className="h-6 w-6 rounded-full ring-1 ring-ink/10" style={{ backgroundColor: s.hex }} />
                    ))}
                  </div>
                  <Link
                    href={`/ceremonies/${c.slug}`}
                    className="mt-8 inline-block border border-ink/30 px-6 py-3 text-[0.65rem] tracking-[0.25em] uppercase transition-colors hover:border-sindoor hover:bg-sindoor hover:text-ivory"
                  >
                    Explore {c.name}
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <CtaBand />
    </>
  );
}
