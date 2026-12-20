"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo as PhotoType } from "@/lib/images";

type Props = {
  photo: PhotoType;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
};

/**
 * Fills its box with a photo. Pass "absolute inset-0" to cover a parent,
 * or an aspect-ratio / height class to size it in the flow.
 * If an image ever fails to load, a soft ivory panel with a motif shows instead.
 */
export default function Photo({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  imgClassName = "",
}: Props) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Catch images that failed before React hydrated (onError wouldn't fire).
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  const positioned = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";

  return (
    <div className={`${positioned} overflow-hidden bg-sand ${className}`}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blush via-paper to-gold-soft text-sindoor/70">
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden>
            <path d="M20 4c3 6 9 9 9 16a9 9 0 0 1-18 0c0-7 6-10 9-16Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M20 16v20M14 30c2-2 4-3 6-3s4 1 6 3" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className="eyebrow !text-sindoor/70">{photo.place ?? "Aangan"}</span>
        </div>
      ) : (
        <Image
          ref={imgRef}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover transition-transform duration-[1.6s] ease-out ${imgClassName}`}
        />
      )}
    </div>
  );
}
