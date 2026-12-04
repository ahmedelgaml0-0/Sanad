"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type Section = { id: string; label: string };

// Highlights the section being read. IntersectionObserver instead of a scroll listener:
// the browser reports when headings cross the line, rather than us measuring on every scroll frame.
// Takes the ids as one string: a new array on every render would restart the observer each time.
function useCurrentSection(idList: string) {
  const [current, setCurrent] = useState(idList.split(",")[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      // A band near the top of the screen: a section counts as "current" once its heading reaches it.
      { rootMargin: "-20% 0px -70% 0px" },
    );
    idList.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [idList]);

  return current;
}

export function GuideToc({ title, sections, variant }: { title: string; sections: Section[]; variant: "aside" | "mobile" }) {
  const current = useCurrentSection(sections.map((s) => s.id).join(","));
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const links = (
    <ul className="flex flex-col gap-0.5">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            aria-current={current === section.id ? "location" : undefined}
            onClick={() => detailsRef.current?.removeAttribute("open")}
            className={`block rounded-e-xl border-s-[3px] px-3 py-2 text-[15px] transition-colors ${
              current === section.id ? "border-primary-solid bg-sage-tint font-semibold text-ink" : "border-transparent text-body hover:text-ink"
            }`}
          >
            {section.label}
          </a>
        </li>
      ))}
    </ul>
  );

  if (variant === "mobile") {
    return (
      <details ref={detailsRef} className="group my-2 rounded-2xl bg-sage-tint/70">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <nav aria-label={title} className="max-h-[50svh] overflow-y-auto px-2 pb-3">
          {links}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label={title}>
      <p className="mb-3 px-3 text-lg font-bold text-ink">{title}</p>
      {links}
    </nav>
  );
}
