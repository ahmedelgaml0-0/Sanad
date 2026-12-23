"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { getMotionPaused, setMotionPaused, useMotionPaused } from "./motionPause";
import { keyframesFor, layerSizes, originFor, placementFor, type Scene } from "./scene";

// What each scene file exposes to the page that places it.
export type SceneProps = { alt: string; className?: string };

type Props = SceneProps & {
  scene: Scene;
  // How wide the frame is drawn, as an <img sizes> value; each layer gets its share of it.
  sizes: string;
  // Above the fold: the still is preloaded and the layers load right away.
  priority?: boolean;
  // Hosts clip the frame to the stage; the frame is the artwork's full rectangle (it may be wider than the stage).
  hostClassName?: string;
  frameClassName?: string;
  controlClassName?: string;
};

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const media = matchMedia(REDUCE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
// Reduced motion or Save-Data: the still only, and the layers are never downloaded.
const motionAllowed = () => !matchMedia(REDUCE).matches && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

export function LayeredScene({
  scene,
  alt,
  sizes,
  priority = false,
  className = "relative",
  hostClassName = "",
  frameClassName = "absolute inset-0",
  controlClassName = "end-3 bottom-3",
}: Props) {
  // The server can't know the setting, so it renders the still; the browser adds motion if allowed.
  const allowed = useSyncExternalStore(subscribe, motionAllowed, () => false);
  const [covered, setCovered] = useState(false);
  // Plates have soft see-through edges, so the still must step aside or the edges would show twice.
  const hideStill = allowed && covered && Boolean(scene.plate);

  return (
    <div className={className}>
      <div className={`absolute inset-0 overflow-hidden ${hostClassName}`}>
        <div className={frameClassName}>
          {/* Always in the DOM: it loads fast, it's what reduced-motion users keep, and it's what screen readers describe. */}
          <Image
            src={scene.still}
            alt={alt}
            preload={priority}
            sizes={sizes}
            draggable={false}
            className={`absolute inset-0 size-full select-none transition-opacity duration-500 ${hideStill ? "opacity-0" : ""}`}
          />
        </div>
      </div>
      {allowed && (
        <MovingLayers
          scene={scene}
          sizes={sizes}
          priority={priority}
          hostClassName={hostClassName}
          frameClassName={frameClassName}
          controlClassName={controlClassName}
          onReady={setCovered}
        />
      )}
    </div>
  );
}

function MovingLayers({
  scene,
  sizes,
  priority,
  hostClassName,
  frameClassName,
  controlClassName,
  onReady,
}: Omit<Props, "alt" | "className"> & { onReady: (ready: boolean) => void }) {
  const t = useTranslations("common.motion");
  const host = useRef<HTMLDivElement>(null);
  // Re-checks whether this scene should move; set once its animations exist.
  const sync = useRef<() => void>(() => {});
  // The person's choice, shared by every scene on the page.
  const paused = useMotionPaused();
  const [near, setNear] = useState(priority);
  const [ready, setReady] = useState(false);

  // Below the fold, layers download only once the scene is close to the screen.
  useEffect(() => {
    if (near || !host.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "400px 0px" });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, [near]);

  // Show the layers only once all of them can paint: one by one, the scene would flash half-built.
  useEffect(() => {
    if (!near || !host.current) return;
    let cancelled = false;
    const images = Array.from(host.current.querySelectorAll("img"));
    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (cancelled) return;
        setReady(true);
        onReady(true);
      })
      // A layer failed to load: the still stays, which is a complete picture on its own.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [near, onReady]);

  useEffect(() => () => onReady(false), [onReady]);

  useEffect(() => {
    const element = host.current;
    if (!ready || !element) return;
    const layers = element.querySelectorAll<HTMLElement>("[data-layer]");
    const own = scene.layers.map((layer, i) =>
      // fill: a finished one-off (birds that flew away) keeps its last pose instead of jumping back into the picture.
      layers[i].animate(keyframesFor(layer, scene.durationS), {
        duration: scene.durationS * 1000,
        iterations: layer.once ? 1 : Infinity,
        fill: "forwards",
      }),
    );
    // In the same list as the layers: always paused and played together with them, so they stay in step.
    const linked = (scene.linked ?? []).flatMap(({ id, pose }) => {
      const target = document.getElementById(id);
      return target ? [target.animate(keyframesFor({ pose }, scene.durationS), { duration: scene.durationS * 1000, iterations: Infinity })] : [];
    });
    const list = [...own, ...linked];
    for (const animation of list) animation.pause();

    // It loops only while someone can see it (tab open, scene at least 40% on screen) and nobody paused the page.
    let inView = false;
    const update = () => {
      const move = inView && !document.hidden && !getMotionPaused();
      for (const animation of list) {
        if (move) resume(animation);
        else hold(animation);
      }
    };
    sync.current = update;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.4;
        update();
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      sync.current = () => {};
      for (const animation of list) animation.cancel();
    };
  }, [ready, scene]);

  // Another scene's button (or a remembered choice) paused or resumed the page.
  useEffect(() => sync.current(), [paused]);

  const control = paused ? { label: t("resume"), Icon: Play } : { label: t("pause"), Icon: Pause };

  return (
    <>
      <div ref={host} aria-hidden="true" className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${hostClassName} ${ready ? "" : "opacity-0"}`}>
        <div className={frameClassName}>
          {near && scene.plate && (
            <Image src={scene.plate} alt="" loading="eager" sizes={sizes} draggable={false} className="absolute inset-0 size-full select-none" />
          )}
          {near &&
            scene.layers.map((layer) => {
              const style = { ...placementFor(layer, scene.frame), transformOrigin: originFor(layer) };
              return layer.src ? (
                <Image
                  key={layer.key}
                  data-layer={layer.key}
                  src={layer.src}
                  alt=""
                  loading="eager"
                  sizes={layerSizes(sizes, layer, scene.frame)}
                  draggable={false}
                  className="absolute max-w-none select-none"
                  style={style}
                />
              ) : (
                <div key={layer.key} data-layer={layer.key} className="absolute" style={style}>
                  {layer.draw}
                </div>
              );
            })}
        </div>
      </div>

      {/* WCAG 2.2.2: motion that starts by itself and lasts over 5 seconds needs a way to stop it. This button stops all
          of the page's motion (see motionPause.ts). Quiet until pointed at or focused, so it doesn't compete with the picture. */}
      {ready && (
        <button
          type="button"
          onClick={() => setMotionPaused(!paused)}
          className={`absolute z-10 grid size-8 place-items-center rounded-full bg-surface/80 text-ink opacity-60 shadow-card backdrop-blur-sm transition hover:bg-surface hover:opacity-100 focus-visible:opacity-100 ${controlClassName}`}
        >
          <control.Icon aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
          <span className="sr-only">{control.label}</span>
        </button>
      )}
    </>
  );
}

// A one-off that already ran (birds that flew away) must stay finished: pausing it would make it "paused" again,
// and play() on that rewinds it to the start, so the birds would fly a second time.
function hold(animation: Animation) {
  if (animation.playState !== "finished") animation.pause();
}

function resume(animation: Animation) {
  if (animation.playState !== "finished") animation.play();
}
