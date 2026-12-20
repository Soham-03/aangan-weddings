/** Double gold rule with a small lotus medallion in the middle. */
export default function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-gold ${className}`} aria-hidden>
      <span className="flex flex-1 flex-col gap-[3px]">
        <span className="h-px bg-gold/45" />
        <span className="h-px bg-gold/20" />
      </span>
      <span className="text-[0.55rem] text-gold/70">◆</span>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth=".75" opacity=".6" />
        <path d="M16 6c2.4 3.4 4.6 5.4 4.6 9A4.6 4.6 0 0 1 16 19.6 4.6 4.6 0 0 1 11.4 15c0-3.6 2.2-5.6 4.6-9Z" stroke="currentColor" strokeWidth="1" />
        <path d="M7 18.5c3 0 6 1.4 9 5.5 3-4.1 6-5.5 9-5.5" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="text-[0.55rem] text-gold/70">◆</span>
      <span className="flex flex-1 flex-col gap-[3px]">
        <span className="h-px bg-gold/45" />
        <span className="h-px bg-gold/20" />
      </span>
    </div>
  );
}
