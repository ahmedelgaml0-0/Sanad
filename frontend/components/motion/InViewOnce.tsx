"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Marks itself data-in-view the first time it's mostly on screen, so plain CSS can play a one-time animation.
// Once only: scrolling back up and down again doesn't replay it.
export function InViewOnce({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.6 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen]);

  return (
    <div ref={ref} data-in-view={seen || undefined} className={className} style={style}>
      {children}
    </div>
  );
}
