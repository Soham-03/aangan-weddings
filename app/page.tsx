import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import RoyalFrame from "@/components/RoyalFrame";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { ceremonies } from "@/lib/data/ceremonies";
import { traditions } from "@/lib/data/traditions";
import { photos } from "@/lib/images";

const marquee = ["Roka", "Haldi", "Mehendi", "Sangeet", "Baraat", "Jaimala", "Saat Phere", "Vidaai", "Reception"];

const process = [
  { n: "01", title: "Vision & curation", text: "We sit with both families, listen for what matters, and shape a story across every event." },
  { n: "02", title: "Design & moodboards", text: "Palettes, florals, textiles and light for each ceremony — so each day feels distinct, yet belongs together." },
  { n: "03", title: "Planning & partners", text: "Venues, priests, caterers, artists and logistics, managed on one calm, shared timeline." },
  { n: "04", title: "The wedding week", text: "Our team runs every ritual on the ground, so you can be present for all of it." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-6">
        <div className="relative h-[78vh] min-h-[540px] overflow-hidden">
          <Photo photo={photos.mandapSea} priority sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/15 to-ink/60" />
          <RoyalFrame />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-ivory">
            <span className="animate-rise text-xs tracking-[0.5em] text-gold-soft">◆ ◆ ◆</span>
            <p className="font-deva mt-3 animate-rise text-xl text-gold-soft md:text-2xl">शुभ विवाह</p>
            <h1 className="display mt-4 animate-rise text-5xl [animation-delay:150ms] sm:text-6xl md:text-[5.5rem]">
              “Rooted in ritual.
              <br />
              <em>Styled with grace.</em>”
            </h1>
            <Link
              href="/ceremonies"
              className="mt-10 animate-rise text-xs tracking-[0.28em] uppercase [animation-delay:300ms] link-underline"
            >
              Explore our celebrations →
            </Link>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:py-32">
        <Reveal>
          <Photo photo={photos.mehendiJewel} className="arch frame aspect-[4/5] w-full max-w-sm" sizes="(min-width:768px) 380px, 90vw" />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">01 / The Philosophy</p>
          <h2 className="display mt-5 text-4xl md:text-5xl">
            A wedding is many days, <em className="text-sindoor">one story.</em>
          </h2>
          <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
            <p>
              Aangan — the courtyard at the heart of an Indian home — is where weddings have always happened. We
              plan and design celebrations with that same warmth: rooted in your family&apos;s traditions, gently
              modern, and never more than they need to be.
            </p>
            <p>
              Punjabi or Tamil, Bengali or Gujarati, or two traditions meeting under one mandap — we learn your
              rituals, honour them properly, and take care of every detail in between.
            </p>
          </div>
          <Link href="/approach" className="mt-8 inline-block text-xs tracking-[0.25em] text-sindoor uppercase link-underline">
            Our approach →
          </Link>
        </Reveal>
      </section>

      {/* CEREMONIES */}
      <section className="jaali-light bg-paper/70 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="02 / The Celebrations" title="Every ceremony," italic="its own world." />
            <Link href="/ceremonies" className="text-xs tracking-[0.25em] text-sindoor uppercase link-underline">
              View all →
            </Link>
          </div>

          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {ceremonies.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 100}>
                <Link href={`/ceremonies/${c.slug}`} className="group block">
                  <Photo
                    photo={c.cover}
                    className="arch frame aspect-[3/4] w-full"
                    imgClassName="group-hover:scale-105"
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  />
                  <div className="mt-5 flex items-baseline justify-between">
                    <h3 className="display text-3xl transition-colors group-hover:text-sindoor">{c.name}</h3>
                    <span className="font-deva text-lg text-gold">{c.devanagari}</span>
                  </div>
                  <p className="mt-1 font-serif text-lg italic text-ink-soft">{c.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-gold/30 py-5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="display flex items-center gap-10 text-3xl text-ink/70 italic">
              {m} <span className="text-base text-gold not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* TRADITIONS */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="03 / Across India"
          title="North to South, East to West —"
          italic="we speak every tradition."
          align="center"
          className="!max-w-3xl"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {traditions.map((t, i) => (
            <Reveal key={t.slug} delay={i * 90}>
              <Link href={`/traditions/${t.slug}`} className="group frame relative block aspect-[3/4] overflow-hidden">
                <Photo photo={t.cover} className="absolute inset-0" imgClassName="group-hover:scale-105" sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <p className="font-deva text-gold-soft">{t.devanagari}</p>
                  <h3 className="display mt-1 text-3xl">{t.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                    {t.communities.map((c) => c.name).join(" · ")}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PAIR */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <Ornament className="mb-16" />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { p: photos.chennai, label: "Muhurtham · Chennai" },
            { p: photos.haldiVaranasi, label: "Haldi · Varanasi" },
          ].map(({ p, label }, i) => (
            <Reveal key={label} delay={i * 120}>
              <Photo photo={p} className="aspect-[4/5] w-full" sizes="(min-width:768px) 50vw, 100vw" />
              <p className="eyebrow mt-4">{label}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/gallery" className="text-xs tracking-[0.25em] text-sindoor uppercase link-underline">
            See the gallery →
          </Link>
        </div>
      </section>

      <CtaBand title="From first idea to final vidaai." button="Get in touch" />

      {/* PROCESS */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow="04 / Our Process" title="How we" italic="plan with you." align="center" />
        <div className="mt-16 grid gap-10 md:grid-cols-4">
          {process.map((s, i) => (
            <Reveal key={s.n} delay={i * 100} className="border-t border-gold/40 pt-6">
              <p className="display text-4xl gold-text">{s.n}</p>
              <h3 className="mt-3 font-serif text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
