import FadeUp from "@/components/ui/FadeUp";
import SkillBar from "@/components/sections/SkillBar";

const ARCH_TOOLS = [
  { name: "Revit", percent: 90 },
  { name: "AutoCAD", percent: 92 },
  { name: "Rendering", percent: 85 },
];

const DIGITAL_TOOLS = [
  { name: "Photoshop", percent: 82 },
  { name: "Figma", percent: 90 },
  { name: "Canva", percent: 88 },
];

const COMPETENCIES = [
  "Architectural Presentation",
  "UX Thinking",
  "Spatial Analysis",
  "Design Systems",
  "User Research",
  "Visual Storytelling",
  "Structural Thinking",
  "Prototyping",
  "Information Architecture",
  "Accessibility",
  "Site Planning",
  "Typography",
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-[1] py-24 md:py-32 bg-paper2">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: bars */}
          <div>
            <FadeUp>
              <span className="eyebrow">Capabilities</span>
            </FadeUp>
            <FadeUp delay={1}>
              <h2 className="font-display font-bold text-[32px] md:text-[52px] leading-[1.05] tracking-[-0.02em] mt-4">
                Tools &amp; <span className="font-light text-stone">thinking</span>
              </h2>
            </FadeUp>
            <FadeUp delay={2}>
              <p className="text-lg font-light text-ink/60 leading-[1.75] max-w-[440px] mt-8">
                I work across digital and physical disciplines — the tools
                change, the commitment to precision doesn&apos;t.
              </p>
            </FadeUp>

            <FadeUp delay={3}>
              <div className="mt-10">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone mb-4 pb-2 border-b border-ink/10">
                  Architecture Tools
                </div>
                {ARCH_TOOLS.map((tool) => (
                  <SkillBar key={tool.name} {...tool} />
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={4}>
              <div className="mt-10">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone mb-4 pb-2 border-b border-ink/10">
                  Digital Design
                </div>
                {DIGITAL_TOOLS.map((tool) => (
                  <SkillBar key={tool.name} {...tool} />
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: competency pills + focus card */}
          <FadeUp delay={2}>
            <div className="eyebrow mb-8">Core competencies</div>
            <div className="flex flex-wrap gap-2.5">
              {COMPETENCIES.map((skill) => (
                <div
                  key={skill}
                  className="font-mono text-[11px] tracking-[0.1em] uppercase px-[18px] py-2.5 border-[1.5px] border-ink/20 rounded bg-paper text-ink flex items-center gap-2 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {skill}
                </div>
              ))}
            </div>

            <div className="mt-12 p-7 bg-paper border border-ink/10">
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-stone mb-4">
                Current focus
              </div>
              <p className="text-[15px] leading-[1.75] text-ink/60">
                Designing buildings that hold up under real construction
                constraints while building the digital tools — dashboards,
                presentation decks, client-facing visuals — that make those
                projects easier to communicate and sell.
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {["Residential Design", "Client Presentation", "Visualization"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-[0.12em] uppercase px-3 py-1.5 bg-accent/[0.08] text-accent rounded-full"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
