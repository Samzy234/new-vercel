import FadeUp from "@/components/ui/FadeUp";
import UIUXCard, { UIUXProject } from "@/components/sections/UIUXCard";

const PROJECTS: UIUXProject[] = [
  {
    type: "mobile",
    tag: "Mobile App · iOS",
    title: "CityPulse — Urban Navigation",
    description:
      "A wayfinding app blending architectural landmark recognition with real-time city data for pedestrians.",
    chips: ["Figma", "Prototyping", "UX Research"],
  },
  {
    type: "web",
    tag: "Web Design · SaaS",
    title: "Structura — BIM Dashboard",
    description:
      "A web platform for architecture teams to manage BIM data, project timelines, and client presentations.",
    chips: ["Figma", "Dashboard", "B2B"],
  },
  {
    type: "figma",
    tag: "Figma · Design System",
    title: "Forma DS — Component Library",
    description:
      "A complete design system for architecture-adjacent digital products, from tokens to full component sets.",
    chips: ["Design System", "Tokens", "Components"],
  },
];

export default function UIUX() {
  return (
    <section id="uiux" className="relative z-[1] py-24 md:py-32 bg-ink">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <FadeUp>
              <span className="eyebrow eyebrow-light">Digital product design</span>
            </FadeUp>
            <FadeUp delay={1}>
              <h2 className="font-display font-bold text-[32px] md:text-[52px] leading-[1.05] tracking-[-0.02em] mt-4 text-paper">
                Screen <span className="font-light text-stone">experiences</span>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={2}>
            <a
              href="#"
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone flex items-center gap-2 hover:gap-3.5 hover:text-paper transition-all duration-200"
            >
              All case studies <span>→</span>
            </a>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
          {PROJECTS.map((project, i) => (
            <FadeUp key={project.title} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4}>
              <UIUXCard project={project} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
