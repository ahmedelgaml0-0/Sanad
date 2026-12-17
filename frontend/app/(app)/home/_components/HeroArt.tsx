"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import birds from "@/public/images/home/hero/birds.webp";
import branch from "@/public/images/home/hero/branch.webp";
import flowersLeft from "@/public/images/home/hero/flowers-left.webp";
import flowersRight from "@/public/images/home/hero/flowers-right.webp";
import plate from "@/public/images/home/hero/plate.webp";
import still from "@/public/images/home/hero/still.webp";
import sun from "@/public/images/home/hero/sun.webp";
import women from "@/public/images/home/hero/women.webp";
import { DURATION_S, LAYERS, keyframesFor, originFor, placementFor, type LayerKey } from "./heroMotion";

const sources: Record<LayerKey, StaticImageData> = { sun, birds, women, "flowers-left": flowersLeft, "flowers-right": flowersRight, branch };

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const media = matchMedia(REDUCE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

// The artwork is 3:1 with empty cream on its left for the greeting. Phones have no room beside it, so there the frame
// is wider than the stage and pinned to the end: only the illustrated 62% shows. RTL mirrors it so the cream sits at the start.
const FRAME_CLASS = "absolute inset-y-0 end-0 w-[161.3%] lg:w-full rtl:-scale-x-100";

// A still first for everyone, and the moving version laid over it once it's ready.
// The server can't know the motion setting, so it assumes "reduce"; the browser corrects it. Nobody sees motion they turned off.
export function HeroArt({ className = "" }: { className?: string }) {
  const t = useTranslations("app.hero");
  const reduce = useSyncExternalStore(subscribe, () => matchMedia(REDUCE).matches, () => true);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Always rendered: it's what loads fast, what reduced-motion users keep, and the image screen readers describe. */}
      <div className={FRAME_CLASS}>
        <Image src={still} alt={t("art")} preload sizes="(min-width: 1024px) 70vw, 162vw" className="absolute inset-0 size-full select-none" draggable={false} />
      </div>
      {!reduce && <MovingLayers />}
    </div>
  );
}

type Playback = "playing" | "paused" | "ended";

function MovingLayers() {
  const t = useTranslations("app.hero");
  const stack = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  // The person's choice, apart from pauses we make ourselves while the tab is hidden.
  const wantsPlaying = useRef(true);
  const [ready, setReady] = useState(false);
  const [playback, setPlayback] = useState<Playback>("playing");

  // Show the layers only once all of them can paint: one by one, the scene would flash half-built.
  useEffect(() => {
    let cancelled = false;
    const images = Array.from(stack.current?.querySelectorAll("img") ?? []);
    Promise.all(images.map((img) => img.decode()))
      .then(() => !cancelled && setReady(true))
      // A layer failed to load: the still stays, which is a complete picture on its own.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready || !stack.current) return;
    const elements = stack.current.querySelectorAll<HTMLElement>("[data-layer]");
    const list = LAYERS.map((layer, i) => elements[i].animate(keyframesFor(layer), { duration: DURATION_S * 1000, fill: "forwards" }));
    animations.current = list;
    list[0].onfinish = () => setPlayback("ended");

    // Opened in a background tab, it would play to no one; it waits until the tab is seen.
    const syncWithTab = () => {
      if (!wantsPlaying.current) return;
      for (const animation of list) {
        if (document.hidden) animation.pause();
        else if (animation.playState !== "finished") animation.play();
      }
    };
    syncWithTab();
    document.addEventListener("visibilitychange", syncWithTab);
    return () => {
      document.removeEventListener("visibilitychange", syncWithTab);
      for (const animation of list) animation.cancel();
    };
  }, [ready]);

  function toggle() {
    const list = animations.current;
    if (playback === "playing") {
      for (const animation of list) animation.pause();
      wantsPlaying.current = false;
      setPlayback("paused");
      return;
    }
    // play() on a finished animation starts it over, so Resume and Replay are the same call.
    for (const animation of list) animation.play();
    wantsPlaying.current = true;
    setPlayback("playing");
  }

  const control = { playing: { label: t("pause"), Icon: Pause }, paused: { label: t("resume"), Icon: Play }, ended: { label: t("replay"), Icon: RotateCcw } }[playback];

  return (
    <>
      {/* The plate (sky and hills without the moving parts) covers the still, so nothing shows through twice. */}
      {/* Its own copy of the frame, so the button below can sit on the visible stage instead of the wider artwork. */}
      <div ref={stack} aria-hidden="true" className={`${FRAME_CLASS} transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}>
        <Image src={plate} alt="" unoptimized loading="eager" className="absolute inset-0 size-full select-none" draggable={false} />
        {/* unoptimized: these are already small, cropped WebPs, and must decode together before the swap. */}
        {LAYERS.map((layer) => (
          <Image
            key={layer.key}
            data-layer={layer.key}
            src={sources[layer.key]}
            alt=""
            unoptimized
            loading="eager"
            draggable={false}
            className="absolute max-w-none select-none"
            style={{ ...placementFor(layer), transformOrigin: originFor(layer) }}
          />
        ))}
      </div>

      {/* WCAG 2.2.2: motion that starts by itself and lasts over 5 seconds needs a way to stop it. */}
      {ready && (
        <button
          type="button"
          onClick={toggle}
          className="absolute end-3 bottom-3 z-10 grid size-10 place-items-center rounded-full bg-surface/85 text-ink shadow-card backdrop-blur-sm transition-colors hover:bg-surface"
        >
          <control.Icon aria-hidden="true" className="size-4.5" strokeWidth={2} />
          <span className="sr-only">{control.label}</span>
        </button>
      )}
    </>
  );
}
