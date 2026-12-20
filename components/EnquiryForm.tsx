"use client";

import { useState, type FormEvent } from "react";
import { ceremonies } from "@/lib/data/ceremonies";

const field =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 font-serif text-xl text-ink placeholder:text-ink/35 focus:border-sindoor focus:ring-0 focus:outline-none";

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [events, setEvents] = useState<string[]>(["vivah"]);

  const toggle = (slug: string) =>
    setEvents((e) => (e.includes(slug) ? e.filter((x) => x !== slug) : [...e, slug]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send `new FormData(e.currentTarget)` to your email service or API route here.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center bg-paper p-10 text-center">
        <p className="font-deva text-3xl text-gold">धन्यवाद</p>
        <h3 className="display mt-3 text-4xl">Thank you.</h3>
        <p className="mt-4 max-w-sm text-ink-soft">
          Your enquiry has been noted. We&apos;ll write back within two working days to set up a first conversation.
        </p>
        <button onClick={() => setSent(false)} className="mt-8 text-xs tracking-[0.25em] text-sindoor uppercase link-underline">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Your name</span>
          <input required name="name" className={field} placeholder="Ananya Sharma" />
        </label>
        <label className="block">
          <span className="eyebrow">Partner&apos;s name</span>
          <input name="partner" className={field} placeholder="Karthik Iyer" />
        </label>
        <label className="block">
          <span className="eyebrow">Email</span>
          <input required type="email" name="email" className={field} placeholder="you@email.com" />
        </label>
        <label className="block">
          <span className="eyebrow">Phone / WhatsApp</span>
          <input type="tel" name="phone" className={field} placeholder="+91" />
        </label>
        <label className="block">
          <span className="eyebrow">Wedding date (approx.)</span>
          <input type="month" name="date" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow">City or venue</span>
          <input name="venue" className={field} placeholder="Udaipur, or still deciding" />
        </label>
        <label className="block">
          <span className="eyebrow">Guests</span>
          <select name="guests" className={field} defaultValue="">
            <option value="" disabled>
              Choose a range
            </option>
            <option>Under 100</option>
            <option>100 – 250</option>
            <option>250 – 500</option>
            <option>500+</option>
          </select>
        </label>
        <label className="block">
          <span className="eyebrow">Tradition</span>
          <select name="tradition" className={field} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option>North Indian</option>
            <option>South Indian</option>
            <option>East Indian</option>
            <option>West Indian</option>
            <option>Fusion / two traditions</option>
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="eyebrow mb-4">Which celebrations?</legend>
        <div className="flex flex-wrap gap-2">
          {ceremonies.map((c) => {
            const on = events.includes(c.slug);
            return (
              <button
                type="button"
                key={c.slug}
                onClick={() => toggle(c.slug)}
                aria-pressed={on}
                className={`px-4 py-2 font-serif text-lg transition-colors ${
                  on ? "bg-sindoor text-ivory" : "border border-ink/20 text-ink-soft hover:border-sindoor"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="events" value={events.join(",")} />
      </fieldset>

      <label className="block">
        <span className="eyebrow">Tell us about your wedding</span>
        <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Your story, your families, the feeling you want…" />
      </label>

      <button
        type="submit"
        className="bg-sindoor px-10 py-4 text-xs tracking-[0.28em] text-ivory uppercase transition-colors hover:bg-sindoor-dark"
      >
        Send enquiry
      </button>
    </form>
  );
}
