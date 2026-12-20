"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

// next/image custom loader.
// Pexels resizes on its CDN, so we just ask it for the width Next wants.
export default function imageLoader({ src, width }: LoaderArgs) {
  if (src.startsWith("https://images.pexels.com")) {
    const url = new URL(src);
    url.searchParams.set("auto", "compress");
    url.searchParams.set("cs", "tinysrgb");
    url.searchParams.set("w", String(width));
    return url.toString();
  }
  // Local files in /public (or any other host) are returned untouched.
  return src;
}
