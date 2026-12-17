import { useState } from "react";
import {
  cityTone,
  daysByDate,
  formatTripDate,
  isoDate,
  legs,
  monthCells,
  trip2027,
} from "@/data/trip2027";
import TripSwitch from "@/components/TripSwitch";
import StopRow from "@/components/StopRow";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = [
  { label: "February", monthIndex: 1 },
  { label: "March", monthIndex: 2 },
];

function shortRange(start, end) {
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  const startLabel = formatTripDate(start, { month: "short", day: "numeric" });
  const endLabel = formatTripDate(end, sameMonth ? { day: "numeric" } : { month: "short", day: "numeric" });
  return `${startLabel}–${endLabel}`;
}

function DayCell({ iso, day, selected, onSelect }) {
  const tripDay = daysByDate[iso];
  if (!tripDay) {
    return (
      <span className="flex min-h-[62px] items-start px-1 pt-1.5 text-[12px] tabular-nums text-white/22">{day}</span>
    );
  }

  const tone = cityTone[tripDay.city];
  const isSelected = selected === iso;

  return (
    <button
      type="button"
      onClick={() => onSelect(iso)}
      aria-pressed={isSelected}
      aria-label={`${formatTripDate(iso, { weekday: "long", month: "long", day: "numeric" })}${tripDay.chef ? `, ${tripDay.chef}` : ""}${tripDay.keyword ? `, ${tripDay.keyword}` : ""}`}
      className={cn(
        "flex min-h-[68px] flex-col items-start rounded-[12px] px-1 pb-1.5 pt-1.5 text-left transition-transform active:scale-95",
        isSelected ? "ring-1 ring-gold" : "ring-1 ring-transparent",
      )}
      style={{ backgroundColor: tone.wash }}
    >
      <span className="text-[12px] tabular-nums leading-none text-foreground/90">{day}</span>
      <span className="mt-auto flex flex-col">
        {tripDay.chef ? (
          <span className="text-[8px] font-medium uppercase leading-none tracking-[0.04em] text-gold">{tripDay.chef}</span>
        ) : null}
        <span
          className={cn(
            "line-clamp-2 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.04em]",
            tripDay.chef ? "mt-0.5" : "",
          )}
          style={{ color: tripDay.keyword ? tone.ink : "rgba(255,255,255,0.38)" }}
        >
          {tripDay.keyword || "Open"}
        </span>
      </span>
    </button>
  );
}

function Month({ label, monthIndex, selected, onSelect }) {
  const cells = monthCells(trip2027.year, monthIndex);

  return (
    <section>
      <h2 className="font-display text-[22px] leading-none text-foreground">{label}</h2>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {WEEKDAYS.map((weekday) => (
          <div
            key={`${label}-${weekday}`}
            className="pb-1 text-center text-[9px] uppercase tracking-[0.14em] text-muted-foreground"
          >
            {weekday}
          </div>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={`${label}-empty-${index}`} />;
          const iso = isoDate(trip2027.year, monthIndex, day);
          return <DayCell key={iso} iso={iso} day={day} selected={selected} onSelect={onSelect} />;
        })}
      </div>
    </section>
  );
}

export default function Home2027() {
  const [selected, setSelected] = useState("2027-02-26");
  const day = daysByDate[selected];
  const tone = day ? cityTone[day.city] : null;

  return (
    <div className="relative min-h-[100dvh] overflow-hidden px-5 pb-12 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, rgba(228,87,61,0.26) 0%, transparent 52%), radial-gradient(80% 50% at 100% 30%, rgba(76,127,209,0.2) 0%, transparent 48%), linear-gradient(180deg, #0b0c10 0%, #141821 55%, #0b0c10 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[420px]">
        <div className="flex justify-center pt-4">
          <TripSwitch current="2027" />
        </div>

        <header className="pt-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold/85">{trip2027.year}</p>
          <h1 className="mt-2 font-display text-[40px] leading-none text-foreground">{trip2027.name}</h1>
          <p className="mt-2 text-[13px] text-muted-foreground">{trip2027.range}</p>
        </header>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {legs.map((leg) => {
            const legTone = cityTone[leg.city];
            return (
              <div key={leg.start} className="rounded-2xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.16em]" style={{ color: legTone.ink }}>
                  {leg.city}
                </p>
                <p className="mt-1 text-[12px] leading-tight text-foreground/90">{shortRange(leg.start, leg.end)}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 space-y-8">
          {MONTHS.map((month) => (
            <Month
              key={month.label}
              label={month.label}
              monthIndex={month.monthIndex}
              selected={selected}
              onSelect={setSelected}
            />
          ))}
        </div>

        {day && tone ? (
          <article className="mt-8 rounded-[28px] border border-white/[0.07] bg-card/70 px-5 py-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
                {formatTripDate(day.date, { weekday: "long" })} · {formatTripDate(day.date, { month: "short", day: "numeric" })}
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: tone.ink }}>
                {day.city}
              </p>
            </div>
            <h2 className="mt-3 font-display text-[32px] leading-none text-foreground">
              {day.title || day.keyword || "Open"}
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              {day.note || "One word for this day goes here. Shibuya, Disney, whatever the idea is."}
            </p>
            {day.stops?.length ? (
              <div className="mt-6">
                {day.stops.map((stop) => (
                  <StopRow key={`${day.date}-${stop.title}`} stop={stop} />
                ))}
              </div>
            ) : null}
          </article>
        ) : null}
      </div>
    </div>
  );
}
