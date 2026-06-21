import FadeUp from "@/components/ui/FadeUp";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[1] min-h-screen flex flex-col justify-end pt-32 pb-20 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        <div className="relative">
          {/* Coordinate marker — top right */}
          <div className="hidden md:block absolute top-[-220px] right-0 font-mono text-[10px] text-stone leading-[1.8] text-right tracking-[0.1em]">
            6°27&apos;N / 3°23&apos;E
            <br />
            LAGOS, NIGERIA
            <br />
            —<br />
            EST. 2024
          </div>

          {/* Availability pill */}
          <div className="flex items-center gap-2.5 font-mono text-[11px] text-accent tracking-[0.2em] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
            Available for work &amp; collaboration
          </div>

          {/* Name */}
          <h1 className="font-display font-light leading-[0.92] tracking-[-0.03em] text-[48px] md:text-[88px] lg:text-[112px] mb-8">
            <span className="block text-stone">Hello, I&apos;m</span>
            <span className="block font-bold">Oyelade</span>
            <span className="block">Abdulsamad Taiwo</span>
          </h1>

          {/* Role chips */}
          <div className="flex flex-wrap gap-2 mb-12">
            {["Architect", "UI/UX Designer", "Digital Builder"].map(
              (role) => (
                <span
                  key={role}
                  className="font-mono text-[11px] tracking-[0.12em] uppercase border border-stone rounded-full px-3.5 py-1.5 text-ink/60"
                >
                  {role}
                </span>
              )
            )}
          </div>

          {/* Bottom row: description + actions */}
          <div className="flex items-end justify-between flex-wrap gap-8">
            <p className="max-w-[440px] text-base leading-[1.75] text-ink/60 font-light">
              I design physical spaces and digital experiences — from
              structural systems to product interfaces. My work lives at the
              intersection of architecture, technology, and human behavior.
            </p>

            <div className="flex gap-4 items-center flex-shrink-0">
              <a
                href="#architecture"
                className="font-display text-[13px] font-medium tracking-[0.05em] px-8 py-3.5 bg-ink text-paper rounded border-[1.5px] border-ink hover:bg-accent hover:border-accent transition-all duration-[250ms]"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="font-display text-[13px] font-medium tracking-[0.05em] px-8 py-3.5 bg-transparent text-ink rounded border-[1.5px] border-ink/20 hover:border-ink transition-all duration-[250ms]"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="hidden md:flex absolute -bottom-16 right-0 items-center gap-2.5 font-mono text-[10px] text-stone tracking-[0.14em] uppercase [writing-mode:vertical-rl]">
            <div className="relative w-px h-12 bg-stone overflow-hidden animate-scroll-line" />
            Scroll
          </div>
        </div>
      </div>
    </section>
  );
}
