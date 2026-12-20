import Photo from "@/components/Photo";
import RoyalFrame from "@/components/RoyalFrame";
import type { Photo as PhotoType } from "@/lib/images";

type Props = {
  photo: PhotoType;
  eyebrow: string;
  title: string;
  devanagari?: string;
  subtitle?: string;
  short?: boolean;
};

export default function PageHero({ photo, eyebrow, title, devanagari, subtitle, short }: Props) {
  return (
    <section className={`relative ${short ? "h-[58vh] min-h-[420px]" : "h-[78vh] min-h-[520px]"} w-full`}>
      <Photo photo={photo} priority sizes="100vw" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/70" />
      <RoyalFrame />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-16 text-ivory md:pb-24">
        <p className="eyebrow animate-rise !text-ivory/80">{eyebrow}</p>
        {devanagari && (
          <p className="font-deva mt-4 animate-rise text-2xl text-gold-soft [animation-delay:120ms]">{devanagari}</p>
        )}
        <h1 className="display mt-2 animate-rise text-5xl [animation-delay:180ms] md:text-7xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-xl animate-rise font-serif text-xl italic text-ivory/90 [animation-delay:260ms] md:text-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
