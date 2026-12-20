import type { Swatch } from "@/lib/data/ceremonies";

export default function Palette({ swatches, vertical = false }: { swatches: Swatch[]; vertical?: boolean }) {
  return (
    <ul className={`flex gap-4 ${vertical ? "flex-col" : "flex-wrap"}`}>
      {swatches.map((s) => (
        <li key={s.hex} className="flex items-center gap-3">
          <span
            className="h-11 w-11 shrink-0 rounded-full ring-1 ring-ink/10 shadow-[inset_0_-6px_12px_rgba(0,0,0,0.08)]"
            style={{ backgroundColor: s.hex }}
          />
          <span className="leading-tight">
            <span className="block font-serif text-lg text-ink">{s.name}</span>
            <span className="text-[0.65rem] tracking-[0.2em] text-ink-soft uppercase">{s.hex}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
