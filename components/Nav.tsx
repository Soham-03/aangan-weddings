"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const left = mainNav.slice(0, 3);
  const right = mainNav.slice(3);

  const linkCls = (href: string) =>
    `link-underline pb-0.5 text-[0.7rem] tracking-[0.22em] uppercase transition-colors ${
      isActive(href) ? "text-sindoor" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ivory/90 backdrop-blur-md" : "bg-ivory"
      }`}
    >
      <nav className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {left.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* mobile menu button */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>

        <Link href="/" className="text-center leading-none">
          <span className="display block text-3xl tracking-[0.18em] text-ink md:text-[2.1rem]">
            {site.name.toUpperCase()}
          </span>
          <span className="mt-1.5 flex items-center justify-center gap-2 text-[0.55rem] tracking-[0.4em] text-gold uppercase">
            <span className="hidden h-px w-5 bg-gold/50 sm:block" />
            {site.tagline}
            <span className="hidden h-px w-5 bg-gold/50 sm:block" />
          </span>
        </Link>

        <ul className="hidden items-center justify-end gap-6 md:flex lg:gap-8">
          {right.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="border border-sindoor px-4 py-2 text-[0.65rem] tracking-[0.22em] text-sindoor uppercase transition-colors hover:bg-sindoor hover:text-ivory"
            >
              Enquire
            </Link>
          </li>
        </ul>

        <div className="flex justify-end md:hidden">
          <Link href="/contact" className="text-[0.65rem] tracking-[0.22em] text-sindoor uppercase">
            Enquire
          </Link>
        </div>
      </nav>
      {/* double gold rule */}
      <div className="h-[4px] border-y border-gold/30" aria-hidden />

      {/* mobile drawer */}
      <div
        className={`overflow-hidden transition-[max-height] duration-500 md:hidden ${open ? "max-h-96" : "max-h-0"}`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-8">
          {[...mainNav, { href: "/contact", label: "Enquire" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`display block border-b border-ink/10 py-3 text-2xl ${
                  pathname === l.href ? "text-sindoor" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
