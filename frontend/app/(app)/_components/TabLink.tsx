"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useIsActive } from "./useIsActive";

type TabLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
};

export function TabLink({ href, label, icon }: TabLinkProps) {
  const active = useIsActive(href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-12 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${active ? "text-forest" : "text-muted"}`}
    >
      {icon}
      {label}
    </Link>
  );
}
