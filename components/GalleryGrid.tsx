"use client";

import { useEffect, useState } from "react";
import Photo from "@/components/Photo";
import type { Photo as PhotoType } from "@/lib/images";

export type GalleryItem = { photo: PhotoType; tag: string };

export default function GalleryGrid({ items, tags }: { items: GalleryItem[]; tags: string[] }) {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const shown = active === "All" ? items : items.filter((i) => i.tag === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {["All", ...tags].map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-4 py-2 text-[0.65rem] tracking-[0.22em] uppercase transition-colors ${
              active === t ? "bg-sindoor text-ivory" : "border border-ink/15 text-ink-soft hover:border-sindoor hover:text-sindoor"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-12 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {shown.map((item, i) => (
          <button
            key={item.photo.src}
            onClick={() => setOpen(item)}
            className="group block w-full break-inside-avoid animate-rise text-left"
            style={{ animationDelay: `${(i % 9) * 50}ms` }}
          >
            <Photo
              photo={item.photo}
              className={`w-full ${["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[2/3]"][i % 4]}`}
              imgClassName="group-hover:scale-105"
              sizes="(min-width:768px) 33vw, 50vw"
            />
            <span className="eyebrow mt-2 block !text-[0.6rem]">
              {item.tag} {item.photo.place && item.photo.place !== item.tag ? `· ${item.photo.place}` : ""}
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 md:p-10"
        >
          <div className="relative h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Photo photo={open.photo} className="h-full w-full !bg-transparent" imgClassName="!object-contain" sizes="90vw" />
          </div>
          <button
            onClick={() => setOpen(null)}
            className="absolute top-5 right-6 text-xs tracking-[0.25em] text-ivory uppercase"
          >
            Close ✕
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center font-serif text-lg italic text-ivory/80">
            {open.photo.alt}
          </p>
        </div>
      )}
    </>
  );
}
