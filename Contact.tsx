import FadeUp from "@/components/ui/FadeUp";

const SOCIAL_LINKS = [
  {
    href: "mailto:abdulsamadoyelade7@gmail.com",
    label: "abdulsamadoyelade7@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 6-10 7L2 6" />
      </svg>
    ),
  },
  {
    href: "https://x.com/samzy34?s=21",
    label: "X / Twitter",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M4 4l16 16M20 4 4 20" />
      </svg>
    ),
  },
  {
    href: "https://www.facebook.com/share/18pVweFdAF/?mibextid=wwXIfr",
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-[1] pt-24 md:pt-32 pb-16 bg-ink overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0 grid-overlay-white"
        aria-hidden="true"
      />
      <div className="relative z-[1] max-w-[1200px] mx-auto px-6 md:px-12">
        <div
          className="font-display font-bold leading-[0.9] tracking-[-0.04em] text-[40px] md:text-[80px] lg:text-[110px] text-paper/[0.08] mb-12 md:mb-16 select-none"
          aria-hidden="true"
        >
          Let&apos;s
          <br />
          Build.
        </div>

        <FadeUp>
          <h2 className="font-display font-bold text-[28px] md:text-[52px] leading-[1.1] tracking-[-0.02em] text-paper mb-5">
            Have a project in mind?
          </h2>
        </FadeUp>
        <FadeUp delay={1}>
          <p className="text-base text-stone font-light max-w-[480px] leading-[1.7] mb-12">
            Whether it&apos;s a spatial design challenge, a digital product,
            or something that blurs the boundary between the two —
            I&apos;d like to hear about it.
          </p>
        </FadeUp>

        <FadeUp delay={2}>
          <div className="flex flex-wrap gap-4 mb-16">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase text-stone px-6 py-3 border border-white/10 rounded hover:text-paper hover:border-white/30 hover:bg-white/5 transition-all duration-[250ms]"
              >
                <span className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 flex-shrink-0 transition-opacity">
                  {link.icon}
                </span>
                {link.label}
              </a>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={3}>
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-display text-[13px] font-medium tracking-[0.05em] px-8 py-3.5 bg-paper text-ink rounded hover:bg-accent hover:text-white transition-all duration-[250ms]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </FadeUp>

        <div className="mt-20 pt-8 border-t border-white/[0.08] flex justify-between flex-wrap gap-4 font-mono text-[10px] text-white/20 tracking-[0.1em]">
          <span>© 2024 Oyelade Abdulsamad Taiwo — Architecture &amp; UI/UX Design</span>
          <span>Lagos, Nigeria</span>
          <span className="flex items-center gap-2">
            Designed &amp; built with intent
            <span className="text-accent">◆</span>
          </span>
        </div>
      </div>
    </section>
  );
}
