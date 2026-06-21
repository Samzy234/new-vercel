import FadeUp from "@/components/ui/FadeUp";

const INTERESTS = [
  {
    icon: "🏛️",
    title: "Architecture & Urban Design",
    desc: "Building form, public space, structural systems",
  },
  {
    icon: "📱",
    title: "Product Design & UX",
    desc: "Figma, interaction patterns, design systems",
  },
  {
    icon: "🌆",
    title: "Future Cities & Technology",
    desc: "Smart infrastructure, civic tech, parametric urbanism",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-[1] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <FadeUp>
            <div className="relative aspect-[16/9] lg:aspect-[3/4] max-w-[400px] mx-auto lg:mx-0">
              <div className="w-full h-full bg-paper2 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 grid-overlay" />

                {/* Corner brackets */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-accent" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-accent" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-accent" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-accent" />

                <div className="relative z-[1] w-20 h-20 rounded-full bg-stone flex items-center justify-center font-display text-[28px] font-bold text-paper">
                  OAT
                </div>

                <div className="absolute bottom-5 left-5 font-mono text-[10px] text-stone tracking-[0.12em]">
                  OYELADE ABDULSAMAD TAIWO — PORTRAIT
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 w-[110px] h-[110px] bg-ink rounded-full flex flex-col items-center justify-center gap-0.5">
                <span className="font-display text-[28px] font-bold text-paper leading-none">
                  3+
                </span>
                <span className="font-mono text-[8px] tracking-[0.1em] uppercase text-stone text-center leading-tight">
                  Years in
                  <br />
                  Practice
                </span>
              </div>
            </div>
          </FadeUp>

          {/* Text */}
          <FadeUp delay={1}>
            <span className="eyebrow">About me</span>
            <h2 className="font-display font-bold text-[28px] md:text-[44px] leading-[1.1] tracking-[-0.02em] mt-4 mb-7">
              Designing at the
              <br />
              <span className="font-light text-stone">edge of two</span>
              <br />
              disciplines
            </h2>

            <p className="text-[15px] leading-[1.8] text-ink/60 mb-5">
              I&apos;m an architect based in Lagos, Nigeria, working at the
              intersection of physical design and digital experience. I
              believe the same principles that make a great building —
              clarity, human scale, purposeful structure — apply equally to
              great software.
            </p>
            <p className="text-[15px] leading-[1.8] text-ink/60 mb-5">
              I started designing digital tools when I noticed that the
              software architects use to communicate ideas to clients was
              almost universally clunky. That frustration became a habit of
              building cleaner presentation decks, renders, and visuals — a
              parallel skill I now bring into every project I take on.
            </p>
            <p className="text-[15px] leading-[1.8] text-ink/60 mb-5">
              My long-term goal is to help design cities of the future — not
              just the buildings in them, but the digital infrastructure that
              makes them livable, legible, and human.
            </p>

            <div className="flex flex-col gap-3 mt-8">
              {INTERESTS.map((interest) => (
                <div
                  key={interest.title}
                  className="flex items-center gap-4 px-[18px] py-3.5 bg-paper2 border-l-2 border-transparent hover:border-accent hover:bg-accent/[0.04] transition-all duration-200"
                >
                  <div className="text-xl w-7 text-center flex-shrink-0">
                    {interest.icon}
                  </div>
                  <div>
                    <strong className="block font-display font-semibold text-[13px] mb-0.5">
                      {interest.title}
                    </strong>
                    <span className="font-mono text-[10px] text-stone tracking-[0.08em]">
                      {interest.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
