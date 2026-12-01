import { Lock } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { MOODS, type Mood, type StripDay } from "@/types/checkin";

const moodColour: Record<Mood, string> = {
  veryLow: "bg-mood-very-low",
  low: "bg-mood-low",
  okay: "bg-mood-okay",
  good: "bg-mood-good",
  great: "bg-mood-great",
};

// Own profile only: the server never sends check-ins for anyone else, so there's nothing to hide here.
// An empty day is a pale outline, never a warning colour: missing a day isn't a failure.
export async function CheckInStrip({ days }: { days: StripDay[] }) {
  const [t, tMoods, format] = await Promise.all([getTranslations("app.profile.checkIns"), getTranslations("app.checkIn.moods"), getFormatter()]);
  const hasAny = days.some((d) => d.mood !== null);

  return (
    <section aria-labelledby="checkins-title" className="rounded-[1.75rem] bg-surface p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <h2 id="checkins-title" className="text-xl font-bold">
          {t("title")}
        </h2>
        <p className="flex items-center gap-1.5 text-sm">
          <Lock aria-hidden="true" className="size-4" />
          {t("privacy")}
        </p>
      </div>

      {/* Two rows of 15 on phones, one row of 30 from sm. */}
      <ol aria-label={t("listLabel")} className="mt-5 grid grid-cols-15 gap-1.5 sm:grid-cols-30">
        {days.map(({ day, mood }, i) => {
          const isToday = i === days.length - 1;
          // Noon UTC, so formatting the date can't slip into the day before or after.
          const label = `${format.dateTime(new Date(`${day}T12:00:00Z`), { day: "numeric", month: "short", timeZone: "UTC" })}: ${mood ? tMoods(mood) : t("noCheckIn")}`;
          return (
            <li
              key={day}
              title={label}
              className={`aspect-square rounded-md ${mood ? moodColour[mood] : "border border-border"} ${isToday ? "outline-2 outline-offset-1 outline-forest" : ""}`}
            >
              <span className="sr-only">{label}</span>
            </li>
          );
        })}
      </ol>
      <div aria-hidden="true" className="mt-2 flex justify-between text-sm">
        <span>{t("from")}</span>
        <span>{t("today")}</span>
      </div>

      {hasAny ? (
        <ul aria-hidden="true" className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {MOODS.map((mood) => (
            <li key={mood} className="flex items-center gap-2">
              <span className={`size-3.5 rounded-full ${moodColour[mood]}`} />
              {tMoods(mood)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-[15px]">{t("empty")}</p>
      )}
    </section>
  );
}
