"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const delayClasses: Record<number, string> = {
  0: "",
  1: "delay-[100ms]",
  2: "delay-[200ms]",
  3: "delay-[300ms]",
  4: "delay-[400ms]",
};

export default function FadeUp({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as any}
      className={clsx(
        "transition-all duration-700 ease-out",
        delayClasses[delay],
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
    >
      {children}
    </Tag>
  );
}
