"use client";

import Image from "next/image";

export interface ArchProject {
  tag: string;
  title: string;
  meta: string[];
  featured?: boolean;
  diagram: "shape" | "bars" | "elevation";
  /** Optional path under /public, e.g. "/images/threshold-city.jpg".
   *  Leave undefined to show the placeholder line-diagram instead. */
  image?: string;
}

function Diagram({ type }: { type: ArchProject["diagram"] }) {
  if (type === "shape") {
    return (
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="relative w-[120px] h-[160px] border-[1.5px] border-stone flex items-center justify-center after:content-[''] after:absolute after:top-2 after:left-2 after:-right-2 after:-bottom-2 after:border after:border-dashed after:border-stone/40">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        </div>
        <div className="font-mono text-[10px] text-stone tracking-[0.12em] text-center">
          SECTION A–A′
          <br />
          SCALE 1:100
        </div>
      </div>
    );
  }

  if (type === "bars") {
    return (
      <div className="relative z-10 flex gap-2 items-end">
        <div className="w-6 h-20 border-[1.5px] border-stone" />
        <div className="w-8 h-[60px] border-[1.5px] border-stone" />
        <div className="w-5 h-24 border-[1.5px] border-stone" />
        <div className="w-7 h-12 border-[1.5px] border-stone" />
      </div>
    );
  }

  // elevation
  return (
    <div className="relative z-10 w-[140px] h-20">
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone" />
      <div className="absolute bottom-0 left-5 w-0.5 h-[60px] bg-stone" />
      <div
        className="absolute bottom-[60px] left-5 w-[50px] h-0.5 bg-stone origin-left"
        style={{ transform: "rotate(-25deg)" }}
      />
      <div className="absolute bottom-0 right-5 w-0.5 h-10 bg-stone" />
      <div
        className="absolute bottom-10 right-5 w-[38px] h-0.5 bg-stone origin-right"
        style={{ transform: "rotate(20deg)" }}
      />
      <div className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[8px] text-stone">
        ELEVATION
      </div>
    </div>
  );
}

export default function ArchCard({ project }: { project: ArchProject }) {
  return (
    <article
      className={`group relative overflow-hidden bg-paper2 cursor-none transition-transform duration-[400ms] ease-out ${
        project.featured ? "row-span-2" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden flex items-center justify-center bg-paper2 ${
          project.featured
            ? "aspect-[3/4] min-h-[420px] md:min-h-[520px]"
            : "aspect-[16/10]"
        }`}
      >
        <div className="absolute inset-0 grid-overlay" />
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={project.featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
            className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]">
            <Diagram type={project.diagram} />
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="font-display text-xs font-medium tracking-[0.08em] uppercase border-[1.5px] border-white text-white px-6 py-2.5 rounded">
            View Project
          </span>
        </div>
      </div>

      <div className="p-6 md:p-7 flex flex-col gap-2 border-t border-ink/10">
        <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-accent">
          {project.tag}
        </div>
        <h3
          className={`font-display font-semibold ${
            project.featured ? "text-[26px]" : "text-xl"
          }`}
        >
          {project.title}
        </h3>
        <div className="flex gap-4 flex-wrap font-mono text-[10px] text-stone tracking-[0.1em]">
          {project.meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
