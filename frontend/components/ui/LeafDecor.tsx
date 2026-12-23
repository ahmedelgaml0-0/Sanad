import type { CSSProperties } from "react";
import Image from "next/image";
import leafLeft from "@/public/images/landing/leaf-left.webp";
import leafRight from "@/public/images/landing/leaf-right.webp";

type LeafDecorProps = {
  variant: "left" | "right";
  // Mirrors the sprig so the same two images give four different silhouettes across sections.
  flip?: boolean;
  // Which way it turns first, on screen (see .leaf-sway in globals.css). Unset: still.
  sway?: "clockwise" | "counterclockwise";
  className?: string;
};

// Where each sprig's stem leaves its image: the point it sways around.
const stems = { left: "1% 100%", right: "93% 100%" };

// Purely decorative: hidden from screen readers, ignores clicks, and only shown on wide screens.
// The wrapper holds the placement, angle and mirroring; the image inside sways, so the two transforms never fight.
export function LeafDecor({ variant, flip, sway, className = "" }: LeafDecorProps) {
  // A mirrored wrapper reverses the turn of what's inside it, so mirrored leaves get the opposite sign.
  const turn = (sway === "clockwise" ? 1 : -1) * (flip ? -1 : 1);

  return (
    <span aria-hidden="true" className={`pointer-events-none absolute hidden select-none lg:block ${flip ? "-scale-x-100" : ""} ${className}`}>
      <Image
        src={variant === "left" ? leafLeft : leafRight}
        alt=""
        sizes="176px"
        className={`block h-auto w-full ${sway ? "leaf-sway" : ""}`}
        style={sway ? ({ transformOrigin: stems[variant], "--leaf-turn": turn } as CSSProperties) : undefined}
      />
    </span>
  );
}
