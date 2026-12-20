/** Inset gold frame with small corner flourishes — laid over hero photos. */
function Corner({ className }: { className: string }) {
  return (
    <svg className={`absolute h-9 w-9 text-gold-soft ${className}`} viewBox="0 0 40 40" fill="none" aria-hidden>
      <path d="M2 38V14C2 7 7 2 14 2h24" stroke="currentColor" strokeWidth="1" />
      <path d="M8 38V18c0-5.5 4.5-10 10-10h20" stroke="currentColor" strokeWidth="0.75" opacity=".7" />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}

export default function RoyalFrame({ inset = "inset-4 md:inset-6" }: { inset?: string }) {
  return (
    <div className={`pointer-events-none absolute z-10 ${inset}`} aria-hidden>
      <div className="absolute inset-0 border border-gold-soft/60" />
      <Corner className="-top-px -left-px" />
      <Corner className="-top-px -right-px rotate-90" />
      <Corner className="-right-px -bottom-px rotate-180" />
      <Corner className="-bottom-px -left-px -rotate-90" />
    </div>
  );
}
