import Link from "next/link";

export default function CtaBand({
  title = "From the first roka to the last vidaai.",
  button = "Begin your enquiry",
}: {
  title?: string;
  button?: string;
}) {
  return (
    <section className="jaali relative overflow-hidden bg-maroon text-ivory">
      <div className="pointer-events-none absolute inset-3 border border-gold/35 md:inset-5" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-8 py-16 md:flex-row md:items-center md:py-20">
        <div>
          <p className="font-deva text-lg text-gold-soft">शुभ आरंभ</p>
          <h2 className="display mt-2 max-w-xl text-4xl md:text-5xl">{title}</h2>
        </div>
        <Link
          href="/contact"
          className="border border-gold-soft/70 px-7 py-3 text-xs tracking-[0.25em] text-gold-soft uppercase transition-colors hover:bg-gold-soft hover:text-maroon"
        >
          {button}
        </Link>
      </div>
    </section>
  );
}
