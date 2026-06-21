"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillBar({
  name,
  percent,
}: {
  name: string;
  percent: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(percent);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div className="flex items-center gap-4 mb-3.5" ref={ref}>
      <span className="font-display text-sm font-medium min-w-[140px] flex-shrink-0">
        {name}
      </span>
      <div className="flex-1 h-[3px] bg-ink/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-ink rounded-full skill-bar-fill origin-left"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="font-mono text-[10px] text-stone min-w-[32px] text-right">
        {percent}%
      </span>
    </div>
  );
}
