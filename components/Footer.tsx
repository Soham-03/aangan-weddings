import Link from "next/link";
import { ceremonies } from "@/lib/data/ceremonies";
import { traditions } from "@/lib/data/traditions";
import { site } from "@/lib/site";
import Ornament from "@/components/Ornament";

export default function Footer() {
  return (
    <footer className="jaali-light border-t-[3px] border-double border-gold/50 bg-paper">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="display text-3xl tracking-[0.18em]">{site.name.toUpperCase()}</p>
            <p className="mt-1 text-[0.6rem] tracking-[0.4em] text-gold uppercase">{site.tagline}</p>
            <p className="mt-6 max-w-xs font-serif text-lg italic leading-snug text-ink-soft">
              Tradition, in its most beautiful form.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Celebrations</p>
            <ul className="space-y-2 text-sm">
              {ceremonies.map((c) => (
                <li key={c.slug}>
                  <Link href={`/ceremonies/${c.slug}`} className="link-underline text-ink-soft hover:text-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Traditions</p>
            <ul className="space-y-2 text-sm">
              {traditions.map((t) => (
                <li key={t.slug}>
                  <Link href={`/traditions/${t.slug}`} className="link-underline text-ink-soft hover:text-ink">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Studio</p>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline hover:text-ink">
                  {site.email}
                </a>
              </li>
              <li>{site.phone}</li>
              <li>{site.city}</li>
              <li>{site.instagram}</li>
            </ul>
          </div>
        </div>

        <Ornament className="mt-14" />
        <div className="mt-6 flex flex-col justify-between gap-2 text-[0.65rem] tracking-[0.2em] text-ink-soft uppercase md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Photography via Pexels</p>
        </div>
      </div>
    </footer>
  );
}
