import FadeUp from "@/components/ui/FadeUp";

const STEPS = [
  {
    num: "01",
    title: "Research & Discover",
    desc: "I start by understanding context — who uses the space or product, what needs they have, and what the environment demands. Both ethnographic and technical research.",
    tags: ["User Interviews", "Site Analysis", "Precedents"],
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="18" cy="14" r="6" />
        <path d="M6 30c0-6.627 5.373-10 12-10s12 3.373 12 10" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Sketch & Ideate",
    desc: "Hand-drawn sketches and digital wireframes run in parallel. I explore multiple directions simultaneously before committing to a concept — a habit from architecture studio.",
    tags: ["Concept Sketches", "Lo-Fi Wireframes", "Massing Studies"],
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M6 30L16 12l8 10 4-6 6 14H6z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Design & Develop",
    desc: "High-fidelity design in Revit or Figma, depending on the discipline. Attention to materiality and visual hierarchy is consistent across both — details matter at every scale.",
    tags: ["Figma / Revit", "Hi-Fi Mockups", "BIM Modeling"],
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <rect x="4" y="8" width="28" height="20" rx="2" />
        <path d="M4 14h28M12 8v4M24 8v4" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Present & Refine",
    desc: "Presentation is part of the design. Clear diagrams, annotated boards, and storytelling that communicates intent — refined through feedback cycles with critics or stakeholders.",
    tags: ["Presentation Boards", "User Testing", "Iteration"],
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M6 24l8-8 6 6 10-12" />
        <circle cx="30" cy="12" r="3" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="process" className="relative z-[1] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <FadeUp>
            <span className="eyebrow">How I work</span>
          </FadeUp>
          <FadeUp delay={1}>
            <h2 className="font-display font-bold text-[32px] md:text-[52px] leading-[1.05] tracking-[-0.02em] mt-4">
              From <span className="font-light text-stone">brief to build</span>
            </h2>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0.5">
          {STEPS.map((step, i) => (
            <FadeUp key={step.num} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4}>
              <div className="p-9 bg-paper2 border-t-[3px] border-transparent hover:border-accent hover:-translate-y-1.5 transition-all duration-300 ease-out h-full">
                <div className="font-mono text-5xl font-light text-ink/10 leading-none mb-6 tracking-[-0.03em]">
                  {step.num}
                </div>
                <div className="w-9 h-9 text-accent mb-5">{step.icon}</div>
                <h3 className="font-display text-base font-semibold mb-3 tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="text-sm text-ink/60 leading-[1.7]">{step.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 border border-ink/20 text-ink/60 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
