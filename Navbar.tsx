"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

const LINKS = [
  { href: "#architecture", label: "Architecture" },
  { href: "#uiux", label: "UI/UX" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 z-[100] flex items-center justify-between",
          "bg-paper/90 backdrop-blur-md border-b border-ink/10 transition-[padding] duration-300",
          scrolled ? "py-3 px-6 md:px-12" : "py-5 px-6 md:px-12"
        )}
      >
        <a href="#hero" className="font-display text-sm font-semibold tracking-[0.08em] uppercase">
          OAT<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink/60 hover:text-ink relative group transition-colors"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 right-full h-px bg-accent group-hover:right-0 transition-all duration-300 ease-out" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-block font-display text-xs font-medium tracking-[0.06em] px-5 py-2.5 border-[1.5px] border-ink rounded text-ink hover:bg-ink hover:text-paper transition-all duration-200"
        >
          Let&apos;s Talk
        </a>

        <button
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className="w-6 h-[1.5px] bg-ink block" />
          <span className="w-6 h-[1.5px] bg-ink block" />
          <span className="w-6 h-[1.5px] bg-ink block" />
        </button>
      </nav>

      {/* Mobile slide-out menu */}
      <div
        className={clsx(
          "fixed inset-0 z-[200] bg-ink flex flex-col px-12 pt-20 pb-12 transition-transform duration-[400ms] ease-out",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 text-paper text-2xl"
        >
          ✕
        </button>
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="font-display text-4xl font-bold text-paper/60 hover:text-paper leading-[1.3] transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
