import type { Metadata } from "next";
import GalleryGrid, { type GalleryItem } from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Haldi, Mehendi, Sangeet, wedding and décor moments from Indian weddings.",
};

const items: GalleryItem[] = [
  { photo: photos.mandapGarden, tag: "Décor" },
  { photo: photos.haldiFriends, tag: "Haldi" },
  { photo: photos.mehendiJewel, tag: "Mehendi" },
  { photo: photos.brideGold, tag: "Wedding" },
  { photo: photos.sangeetLights, tag: "Sangeet" },
  { photo: photos.southTelangana, tag: "Wedding" },
  { photo: photos.stageMarigold, tag: "Décor" },
  { photo: photos.haldiVaranasi, tag: "Haldi" },
  { photo: photos.mehendiGujarat, tag: "Mehendi" },
  { photo: photos.brideWindow, tag: "Portraits" },
  { photo: photos.sangeetStrings, tag: "Sangeet" },
  { photo: photos.keralaGarland, tag: "Wedding" },
  { photo: photos.haldiDecor, tag: "Décor" },
  { photo: photos.haldiCouple, tag: "Haldi" },
  { photo: photos.mehendiClasp, tag: "Mehendi" },
  { photo: photos.bengali, tag: "Wedding" },
  { photo: photos.brideArch, tag: "Portraits" },
  { photo: photos.sangeetDance, tag: "Sangeet" },
  { photo: photos.mandapCoast, tag: "Décor" },
  { photo: photos.sikhGurdwara, tag: "Wedding" },
  { photo: photos.haldiHands, tag: "Haldi" },
  { photo: photos.mehendiBangles, tag: "Mehendi" },
  { photo: photos.southBride, tag: "Portraits" },
  { photo: photos.receptionChandelier, tag: "Reception" },
  { photo: photos.chennai, tag: "Wedding" },
  { photo: photos.decorCoconut, tag: "Décor" },
  { photo: photos.brideRed, tag: "Portraits" },
  { photo: photos.receptionNight, tag: "Reception" },
  { photo: photos.ringHenna, tag: "Roka" },
  { photo: photos.stageDrapes, tag: "Décor" },
];

const tags = ["Roka", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception", "Portraits", "Décor"];

export default function GalleryPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28">
        <div className="text-center">
          <p className="eyebrow animate-rise">Gallery</p>
          <h1 className="display mt-5 animate-rise text-5xl [animation-delay:120ms] md:text-7xl">
            Moments, <em className="text-sindoor">kept.</em>
          </h1>
          <p className="mx-auto mt-6 mb-14 max-w-lg animate-rise font-serif text-xl italic text-ink-soft [animation-delay:220ms]">
            Turmeric-streaked mornings, henna-dark palms, and the hush before the phere.
          </p>
        </div>
        <GalleryGrid items={items} tags={tags} />
      </section>
      <CtaBand />
    </>
  );
}
