import type { Metadata } from "next";
import Photo from "@/components/Photo";
import EnquiryForm from "@/components/EnquiryForm";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Tell us about your wedding — we'd love to hear your story.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-28 md:pt-24">
      <div className="grid gap-16 md:grid-cols-[1fr_1.5fr] md:gap-20">
        <div>
          <p className="eyebrow animate-rise">Enquire</p>
          <h1 className="display mt-5 animate-rise text-5xl [animation-delay:120ms] md:text-6xl">
            Let&apos;s begin <em className="text-sindoor">your story.</em>
          </h1>
          <p className="mt-6 animate-rise font-serif text-xl italic leading-snug text-ink-soft [animation-delay:220ms]">
            Share a few details and we&apos;ll set up a first conversation — over a call, or a cup of chai.
          </p>

          <Photo photo={photos.mehendiPortrait} className="arch frame mt-12 hidden aspect-[3/4] w-4/5 md:block" sizes="30vw" />

          <dl className="mt-12 space-y-5 text-sm">
            {[
              ["Email", site.email],
              ["Phone", site.phone],
              ["Studio", site.city],
              ["Instagram", site.instagram],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-gold/40 pt-4">
                <dt className="eyebrow !text-[0.6rem]">{k}</dt>
                <dd className="mt-1 font-serif text-xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:pt-4">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
