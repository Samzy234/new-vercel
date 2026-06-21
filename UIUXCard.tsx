import Image from "next/image";

export interface UIUXProject {
  type: "mobile" | "web" | "figma";
  tag: string;
  title: string;
  description: string;
  chips: string[];
  /** Optional path under /public, e.g. "/images/citypulse-screen.jpg".
   *  Leave undefined to show the placeholder mockup instead. */
  image?: string;
}

function MobileMockup() {
  return (
    <div className="w-20 h-[140px] border-2 border-white/20 rounded-xl bg-white/5 relative flex flex-col overflow-hidden">
      <div className="w-8 h-1.5 rounded bg-white/10 mx-auto mt-2" />
      <div className="flex-1 p-2 flex flex-col gap-1">
        <div className="h-1 rounded bg-accent w-3/5" />
        <div className="h-1 rounded bg-white/10 w-4/5" />
        <div className="h-1 rounded bg-white/10 w-1/2" />
        <div className="h-8 rounded bg-white/[0.06] mt-1" />
        <div className="h-1 rounded bg-white/10 w-3/4 mt-1" />
        <div className="h-1 rounded bg-white/10 w-2/5" />
        <div className="h-8 rounded bg-white/[0.06] mt-1" />
      </div>
    </div>
  );
}

function WebMockup() {
  return (
    <div className="w-40 rounded-md overflow-hidden bg-white/5 border-[1.5px] border-white/10">
      <div className="px-2 py-1.5 border-b border-white/10 flex gap-1 items-center">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F57]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="p-2 flex flex-col gap-1.5">
        <div className="h-[3px] rounded bg-white/10 w-[90%]" />
        <div className="h-7 rounded bg-amber/20 my-1" />
        <div className="h-[3px] rounded bg-white/[0.08] w-[70%]" />
        <div className="h-[3px] rounded bg-white/[0.08] w-[55%]" />
        <div className="grid grid-cols-2 gap-1 mt-1.5">
          <div className="h-5 rounded bg-white/[0.06]" />
          <div className="h-5 rounded bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

function FigmaMockup() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-[100px] aspect-[3/4] bg-white/[0.04] border-[1.5px] border-white/10 grid grid-cols-2 gap-1 p-2">
        <div className="col-span-2 h-4 rounded-sm bg-accent/70" />
        <div className="rounded-sm bg-white/[0.06]" />
        <div className="rounded-sm bg-amber/70" />
        <div className="rounded-sm bg-white/[0.06]" />
        <div className="rounded-sm bg-white/[0.06]" />
      </div>
      <div className="font-mono text-[9px] tracking-[0.12em] text-white/30">
        DESIGN SYSTEM
      </div>
    </div>
  );
}

const MOCKUPS = {
  mobile: MobileMockup,
  web: WebMockup,
  figma: FigmaMockup,
};

const SCREEN_BG = {
  mobile: "bg-gradient-to-br from-accent/[0.12] to-accent/[0.04]",
  web: "bg-gradient-to-br from-amber/[0.10] to-amber/[0.03]",
  figma: "bg-gradient-to-br from-white/[0.06] to-white/[0.02]",
};

export default function UIUXCard({ project }: { project: UIUXProject }) {
  const Mockup = MOCKUPS[project.type];

  return (
    <article className="group bg-white/[0.04] border border-white/[0.08] overflow-hidden relative transition-all duration-300 ease-out hover:bg-white/[0.08] hover:border-white/[0.16] hover:-translate-y-1 cursor-none">
      <div
        className={`aspect-[4/3] relative overflow-hidden flex items-center justify-center p-8 ${
          project.image ? "" : SCREEN_BG[project.type]
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <Mockup />
        )}
      </div>
      <div className="p-6 border-t border-white/[0.08]">
        <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-accent mb-2">
          {project.tag}
        </div>
        <h3 className="font-display text-lg font-semibold text-paper mb-1.5">
          {project.title}
        </h3>
        <p className="text-[13px] text-paper/45 leading-[1.6]">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3.5">
          {project.chips.map((chip) => (
            <span
              key={chip}
              className="font-mono text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 border border-white/[0.12] text-paper/50 rounded-full"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
