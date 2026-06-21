import FadeUp from "@/components/ui/FadeUp";
import ArchCard, { ArchProject } from "@/components/sections/ArchCard";

const PROJECTS: ArchProject[] = [
  {
    tag: "Residential Project · 2024",
    title: "Threshold City — Vertical Commons",
    meta: ["Mixed-Use · 12 Floors", "Lagos", "Revit + Rendering"],
    featured: true,
    diagram: "shape",
  },
  {
    tag: "Commercial Project · 2023",
    title: "Waterfront Cultural Hub",
    meta: ["Cultural · 4 Floors", "AutoCAD + Photoshop"],
    diagram: "bars",
  },
  {
    tag: "Urban Study · 2023",
    title: "Public Pavilion — Form & Structure",
    meta: ["Pavilion · Temporary", "Structural Analysis"],
    diagram: "elevation",
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="relative z-[1] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <FadeUp>
              <span className="eyebrow">Selected architecture work</span>
            </FadeUp>
            <FadeUp delay={1}>
              <h2 className="font-display font-bold text-[32px] md:text-[52px] leading-[1.05] tracking-[-0.02em] mt-4">
                Built <span className="font-light text-stone">environments</span>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={2}>
            <a
              href="#"
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent flex items-center gap-2 hover:gap-3.5 transition-all duration-200"
            >
              All projects <span>→</span>
            </a>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-0.5">
          {PROJECTS.map((project, i) => (
            <FadeUp
              key={project.title}
              delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4}
              className={project.featured ? "md:col-start-1 md:row-start-1 md:row-span-2" : ""}
            >
              <ArchCard project={project} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
