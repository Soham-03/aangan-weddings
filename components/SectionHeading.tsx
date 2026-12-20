type Props = {
  eyebrow: string;
  title: string;
  italic?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, italic, align = "left", className = "" }: Props) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={`eyebrow flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="text-[0.5rem] text-gold">◆</span>
        {eyebrow}
        {align === "center" && <span className="text-[0.5rem] text-gold">◆</span>}
      </p>
      <h2 className="display mt-4 text-4xl text-ink md:text-5xl">
        {title} {italic && <em className="text-sindoor">{italic}</em>}
      </h2>
    </div>
  );
}
