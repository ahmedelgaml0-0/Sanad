"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { railLabel, railRow } from "./navStyles";
import { useIsActive } from "./useIsActive";

type RailLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
};

export function RailLink({ href, label, icon }: RailLinkProps) {
  const active = useIsActive(href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${railRow} ${active ? "bg-sage-tint text-ink" : "text-olive-ink hover:bg-cream hover:text-ink"}`}
    >
      <span className="grid size-6 shrink-0 place-items-center">{icon}</span>
      <span className={`${railLabel} text-[15px] font-semibold text-ink`}>{label}</span>
    </Link>
  );
}
