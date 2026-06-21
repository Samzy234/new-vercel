const ITEMS = [
  "Architecture",
  "Figma Design",
  "Revit & BIM",
  "UX Research",
  "Future Cities",
  "AutoCAD",
  "Product Design",
  "Visual Storytelling",
];

export default function Marquee() {
  return (
    <div
      className="relative z-[1] overflow-hidden border-y border-ink/10 py-4 bg-ink"
      aria-hidden="true"
    >
      <div className="flex animate-marquee">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-10 flex-shrink-0 px-10 font-mono text-[11px] tracking-[0.15em] uppercase text-stone whitespace-nowrap"
          >
            {item}
            <span className="text-accent">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
