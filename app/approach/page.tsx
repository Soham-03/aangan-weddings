import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import CtaBand from "@/components/CtaBand";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "How Aangan plans and designs Indian weddings — services, process and destinations.",
};

const services = [
  {
    title: "Full Planning & Design",
    text: "From the roka to the reception. Budget, venues, vendors, guest hospitality, design for every event and a full team on the ground.",
    points: ["All ceremonies", "Guest travel & stays", "Complete design"],
  },
  {
    title: "Design & Décor",
    text: "You have the planning in hand — we create the look. Moodboards, florals, mandap, stage, lighting and styling.",
    points: ["Event moodboards", "Mandap & stage", "Florals & lighting"],
  },
  {
    title: "Wedding Week Management",
    text: "For couples who've planned it themselves and want to hand it over for the final stretch — and actually enjoy their week.",
    points: ["Vendor coordination", "Run-of-show", "On-site team"],
  },
  {
    title: "Destination Weddings",
    text: "Palaces in Rajasthan, beaches in Goa, backwaters in Kerala or a villa abroad. We handle permits, travel and every local detail.",
    points: ["Venue scouting", "Travel logistics", "Local rituals & priests"],
  },
];

const steps = [
  { title: "The first conversation", text: "A long chai, a lot of listening. Your families, your traditions, your non-negotiables." },
  { title: "The wedding story", text: "We map each ceremony — its mood, palette, music and meaning — into one cohesive arc." },
  { title: "Design & moodboards", text: "Detailed moodboards for every event, refined with you until it feels exactly right." },
  { title: "Planning & partners", text: "Venues, caterers, priests, artists and décor teams, managed on one shared timeline." },
  { title: "The wedding week", text: "Our team runs the ground — every muhurat, every entrance, every vidaai." },
];

const places = ["Udaipur", "Jaipur", "Jodhpur", "Goa", "Kerala", "Mumbai", "Delhi NCR", "Chennai", "Kolkata", "Rishikesh", "Abroad"];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        photo={photos.decorSunset}
        eyebrow="Our Approach"
        title="Beautifully felt. Thoughtfully planned."
        subtitle="High-touch planning, grounded in tradition and a calm, welcoming spirit."
        short
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <Reveal className="grid grid-cols-2 gap-4">
          <Photo photo={photos.haldiDecor} className="arch frame aspect-[3/5] w-full" sizes="25vw" />
          <Photo photo={photos.mehendiRibbons} className="mt-16 aspect-[3/5] w-full" sizes="25vw" />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">01 / The Philosophy</p>
          <h2 className="display mt-5 text-4xl md:text-5xl">
            Less spectacle, <em className="text-sindoor">more meaning.</em>
          </h2>
          <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
            <p>
              Indian weddings can be loud, long and wonderfully chaotic. We keep all of the joy and remove the
              stress — through careful planning, honest budgets and design that lets the rituals breathe.
            </p>
            <p>
              We believe in fewer, better things: real flowers over plastic, warm light over glare, rituals
              explained to every guest, and families who get to be present instead of managing vendors.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="jaali-light bg-paper/70 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">02 / What we do</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">
            Ways to <em className="text-sindoor">work together.</em>
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 100} className="bg-ivory p-8 ring-1 ring-ink/5 md:p-10">
                <p className="display text-3xl gold-text">0{i + 1}</p>
                <h3 className="display mt-3 text-3xl">{s.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{s.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="border border-gold/50 px-3 py-1 text-[0.65rem] tracking-[0.15em] text-ink-soft uppercase">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <p className="eyebrow">03 / Our Process</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              From first idea <em className="text-sindoor">to final detail.</em>
            </h2>
            <Photo photo={photos.receptionChandelier} className="arch frame mt-10 hidden aspect-[3/4] w-3/4 md:block" sizes="30vw" />
          </Reveal>
          <ol className="relative border-l border-gold/40">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <li className="relative pb-12 pl-10 last:pb-0">
                  <span className="absolute top-1 -left-[7px] h-3.5 w-3.5 rotate-45 border border-gold bg-ivory" />
                  <p className="eyebrow">Step {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display mt-2 text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Ornament className="my-24" />

        <div className="text-center">
          <p className="eyebrow">Where we work</p>
          <p className="display mx-auto mt-6 max-w-4xl text-3xl leading-relaxed md:text-4xl">
            {places.map((p, i) => (
              <span key={p}>
                <span className="italic">{p}</span>
                {i < places.length - 1 && <span className="mx-3 text-lg text-gold">✦</span>}
              </span>
            ))}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
