"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getMotionPaused } from "@/components/motion/motionPause";
import { keyframesFor, layerSizes, originFor, placementFor } from "@/components/motion/scene";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { circleArt, type CircleSlug } from "@/lib/circles";
import { circleStories } from "./stories";
import { FRAME, type Story } from "./stories/story";

// Long enough that a pointer crossing the garden doesn't set off every plant on its way.
const HOVER_DELAY_MS = 120;
// Stories have quick swings and blinks, which need more poses than a slow painting.
const STEPS_PER_S = 40;
const SIZES = "208px";

// Phones have no hover, so plants play by themselves, one after another.
let turn: Promise<unknown> = Promise.resolve();

// A circle's character. Pointing at its link (or tabbing to it) plays its story once; without a story it stays a picture.
export function CirclePlant({ slug }: { slug: CircleSlug }) {
  const allowed = useMotionAllowed();
  const [playing, setPlaying] = useState(false);
  const story = allowed ? circleStories[slug] : undefined;

  return (
    // In front of its neighbours while it moves: some of them reach out.
    <span className={`relative block aspect-square w-full ${playing ? "z-10" : ""}`}>
      <Image src={circleArt(slug).character} alt="" width={208} height={208} className={`size-full ${playing ? "opacity-0" : ""}`} />
      {story && <StoryLayers story={story} playing={playing} onPlaying={setPlaying} />}
    </span>
  );
}

function StoryLayers({ story, playing, onPlaying }: { story: Story; playing: boolean; onPlaying: (playing: boolean) => void }) {
  const host = useRef<HTMLSpanElement>(null);
  const running = useRef<Animation[] | null>(null);

  const play = useCallback(async () => {
    const element = host.current;
    if (!element || running.current || getMotionPaused()) return;
    running.current = [];
    try {
      // Every layer has to be ready, or the plant would show up in pieces.
      await Promise.all(Array.from(element.querySelectorAll("img"), (img) => img.decode()));
      const layers = element.querySelectorAll<HTMLElement>("[data-layer]");
      running.current = story.layers.flatMap(({ pose }, i) =>
        pose ? [layers[i].animate(keyframesFor({ pose }, story.durationS, STEPS_PER_S), { duration: story.durationS * 1000, fill: "forwards" })] : [],
      );
      onPlaying(true);
      await Promise.all(running.current.map((animation) => animation.finished));
    } catch {
      // A layer didn't load, or the page changed mid-story: the still picture is complete on its own.
    }
    running.current = null;
    onPlaying(false);
  }, [story, onPlaying]);

  useEffect(() => {
    const element = host.current;
    const link = element?.closest("a");
    if (!element || !link) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") timer = setTimeout(play, HOVER_DELAY_MS);
    };
    const leave = () => clearTimeout(timer);
    const focus = () => link.matches(":focus-visible") && play();
    link.addEventListener("pointerenter", enter);
    link.addEventListener("pointerleave", leave);
    link.addEventListener("focus", focus);

    let inView = false;
    let played = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (!inView || played) return;
        // By the time its turn comes it may have been scrolled away; then it waits for the next visit.
        turn = turn.then(() => {
          if (!inView || played) return;
          played = true;
          return play();
        });
      },
      { threshold: 0.9 },
    );
    if (matchMedia("(hover: none)").matches) observer.observe(element);

    return () => {
      clearTimeout(timer);
      inView = false;
      link.removeEventListener("pointerenter", enter);
      link.removeEventListener("pointerleave", leave);
      link.removeEventListener("focus", focus);
      observer.disconnect();
    };
  }, [play]);

  useEffect(
    () => () => {
      for (const animation of running.current ?? []) animation.cancel();
    },
    [],
  );

  return (
    <span ref={host} className={`absolute inset-0 ${playing ? "" : "opacity-0"}`}>
      {story.layers.map((layer) => {
        const style = { ...placementFor(layer, FRAME), transformOrigin: originFor(layer) };
        return layer.src ? (
          <Image
            key={layer.key}
            data-layer={layer.key}
            src={layer.src}
            alt=""
            sizes={layerSizes(SIZES, layer, FRAME)}
            draggable={false}
            className="absolute max-w-none select-none"
            style={style}
          />
        ) : (
          <span key={layer.key} data-layer={layer.key} className="absolute block" style={style}>
            {layer.draw}
          </span>
        );
      })}
    </span>
  );
}
