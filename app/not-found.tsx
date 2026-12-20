import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="font-deva text-3xl text-gold">क्षमा करें</p>
      <h1 className="display mt-3 text-6xl">Lost in the baraat.</h1>
      <p className="mt-4 font-serif text-xl italic text-ink-soft">This page wandered off. Let&apos;s get you back to the mandap.</p>
      <Link href="/" className="mt-10 border border-sindoor px-6 py-3 text-xs tracking-[0.25em] text-sindoor uppercase hover:bg-sindoor hover:text-ivory">
        Return home
      </Link>
    </section>
  );
}
