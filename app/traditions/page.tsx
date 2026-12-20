import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { traditions } from "@/lib/data/traditions";

export const metadata: Metadata = {
  title: "Traditions",
  description: "North, South, East and West Indian weddings — Punjabi, Sikh, Tamil, Telugu, Malayali, Bengali, Marathi, Gujarati and more.",
};

export default function TraditionsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28">
        <div className="grid items-end gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow animate-rise">Traditions</p>
            <h1 className="display mt-5 animate-rise text-5xl [animation-delay:120ms] md:text-7xl">
              One country, <em className="text-sindoor">a thousand ways</em> to say I do.
            </h1>
          </div>
          <p className="animate-rise font-serif text-xl italic leading-snug text-ink-soft [animation-delay:220ms]">
            We plan weddings in every regional tradition — and the increasingly beautiful ones where two of them
            meet. Here are a few of the rituals we know by heart.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-6 md:grid-cols-2">
          {traditions.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 2) * 120}>
              <Link href={`/traditions/${t.slug}`} className="group block">
                <div className="frame relative aspect-[5/4] overflow-hidden">
                  <Photo photo={t.hero} className="absolute inset-0" imgClassName="group-hover:scale-105" sizes="(min-width:768px) 50vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-ivory">
                    <p className="eyebrow !text-ivory/75">{t.region}</p>
                    <h2 className="display mt-1 text-5xl">{t.title}</h2>
                  </div>
                  <span className="font-deva absolute top-6 right-8 text-3xl text-gold-soft">{t.devanagari}</span>
                </div>
                <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-ink-soft">{t.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.signatures.slice(0, 4).map((s) => (
                    <span key={s} className="border border-gold/50 px-3 py-1 text-[0.65rem] tracking-[0.15em] text-ink-soft uppercase">
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="jaali-light relative mt-24 bg-paper p-10 text-center outline outline-1 -outline-offset-[12px] outline-gold/40 md:p-16">
          <p className="eyebrow">Fusion weddings</p>
          <h2 className="display mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">
            A Punjabi groom, a Tamil bride? <em className="text-sindoor">Our favourite kind.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            We design two-ceremony days, shared mandaps and menus that travel between kitchens — so both families
            feel completely at home.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
