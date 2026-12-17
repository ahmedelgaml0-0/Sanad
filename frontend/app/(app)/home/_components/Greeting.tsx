"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

type Period = "morning" | "afternoon" | "evening" | "night";

function periodOf(hour: number): Period {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
}

const subscribe = () => () => {};

// The time of day belongs to the reader's clock, which the server doesn't know.
// The server renders nothing visible (null hour); the browser fills in its own hour and fades the greeting in.
// firstVisit: a welcome instead of the time of day, since the first thing to say to a newcomer is where to start.
// No time-of-day icon: the hero's painted sun sits right beside it and says it better.
export function Greeting({ penName, firstVisit = false }: { penName: string; firstVisit?: boolean }) {
  const t = useTranslations("app.greeting");
  const hour = useSyncExternalStore(subscribe, () => new Date().getHours(), () => null);
  const period = hour === null ? null : periodOf(hour);

  return (
    <header className="relative flex flex-col gap-1.5">
      <h1
        className={`font-serif text-3xl leading-tight font-medium transition-opacity duration-500 sm:text-4xl lg:text-[2.6rem] motion-reduce:transition-none ${firstVisit || period ? "opacity-100" : "opacity-0"}`}
      >
        {firstVisit ? t("welcome", { name: penName }) : t(period === "night" ? "evening" : (period ?? "hello"), { name: penName })}
      </h1>
      <p className="text-lg">{t(firstVisit ? "firstVisitSubtitle" : "subtitle")}</p>
    </header>
  );
}
