import Image from "next/image";
import { circleArt, circleTint, type CircleSlug } from "@/lib/circles";

// Decorative: the circle's name is always written next to it.
export function CircleIcon({ slug, size, className = "" }: { slug: CircleSlug; size: number; className?: string }) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ${circleTint[slug]} ${className}`} style={{ width: size, height: size }}>
      <Image src={circleArt(slug).face} alt="" width={size} height={size} className="size-full object-cover" />
    </span>
  );
}
