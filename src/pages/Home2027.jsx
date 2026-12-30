import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Map as MapIcon } from "lucide-react";
import {
  cityTone,
  daysByDate,
  formatTripDate,
  isoDate,
  trip2027,
  tripMonthCells,
} from "@/data/trip2027";
import { dayMapForDate } from "@/data/dayMaps";
import TripSwitch from "@/components/TripSwitch";
import StopRow from "@/components/StopRow";
import GyozaIcon from "@/components/GyozaIcon";
import PlaceMap from "@/components/map/PlaceMap";
import ZoomableImage from "@/components/map/ZoomableImage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const MAP_APPS = [
  { to: "/map-osaka", label: "Osaka", color: "#8FB0EA" },
  { to: "/map-kyoto", label: "Kyoto", color: "#7DCEA0" },
  { to: "/map-tokyo", label: "Tokyo", color: "#E4573D" },
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  { label: "January", monthIndex: 0 },
  { label: "February", monthIndex: 1 },
];
const CLOCKS = [
  { id: "local", label: "California", zone: "America/Los_Angeles" },
  { id: "tokyo", label: "Tokyo", zone: "Asia/Tokyo" },
];

function formatClock(now, timeZone) {
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(now);

  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
  }).format(now);

  const date = new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "long",
    day: "numeric",
  }).format(now);

  return { time, weekday, date };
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
      aria-label={`${formatTripDate(iso, { weekday: "long", month: "long", day: "numeric" })}${tripDay.chef ? `, ${tripDay.chef}` : ""}${tripDay.keyword ? `, ${tripDay.keyword}` : ""}${tripDay.keyword2 ? `, ${tripDay.keyword2}` : ""}`}
      className={cn(
        "flex min-h-[76px] flex-col items-start rounded-[12px] px-1 pb-1.5 pt-1.5 text-left transition-transform active:scale-95",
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
        {tripDay.keyword2 ? (
          <span
            className="mt-0.5 line-clamp-1 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.04em]"
            style={{ color: tone.ink }}
          >
            {tripDay.keyword2}
          </span>
        ) : null}
      </span>
    </button>
  );
}

function Month({ label, monthIndex, selected, onSelect }) {
  const cells = tripMonthCells(trip2027.year, monthIndex);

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
  const [selected, setSelected] = useState("2027-01-28");
  const [now, setNow] = useState(() => new Date());
  const day = daysByDate[selected];
  const tone = day ? cityTone[day.city] : null;
  const dayMap = useMemo(() => (day ? dayMapForDate(day.date) : null), [day]);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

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
          <div className="grid grid-cols-2 gap-4">
            {CLOCKS.map((clock) => {
              const { time, weekday, date } = formatClock(now, clock.zone);
              return (
                <div key={clock.id} className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{clock.label}</p>
                  <p className="mt-2 text-[34px] font-light leading-none tracking-tight text-foreground tabular-nums sm:text-[38px]">
                    {time}
                  </p>
                  <p className="mt-2.5 text-[12px] font-medium leading-tight text-foreground/90">{weekday}</p>
                  <p className="mt-0.5 text-[12px] leading-tight text-muted-foreground">{date}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-gold/85">{trip2027.year}</p>
          <div className="mt-2 grid grid-cols-[62px_1fr_62px] items-center gap-2">
            <Link to="/food-2027" aria-label="Food!" className="group flex flex-col items-center gap-1.5">
              <span
                className="relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-[16px] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 group-active:scale-90"
                style={{ backgroundColor: "#E4573D" }}
              >
                <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
                <GyozaIcon className="relative h-7 w-7 text-white drop-shadow" strokeWidth={1.7} />
              </span>
              <span className="max-w-[72px] truncate text-center text-[11px] font-medium leading-tight text-foreground/95">
                Food!
              </span>
            </Link>
            <div>
              <h1 className="font-display text-[40px] leading-none text-foreground">{trip2027.name}</h1>
              <p className="mt-2 text-[13px] text-muted-foreground">{trip2027.range}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Maps"
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span
                    className="relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-[16px] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 group-active:scale-90"
                    style={{ backgroundColor: "#4C7FD1" }}
                  >
                    <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
                    <MapIcon className="relative h-7 w-7 text-white drop-shadow" strokeWidth={1.7} />
                  </span>
                  <span className="max-w-[72px] truncate text-center text-[11px] font-medium leading-tight text-foreground/95">
                    Maps
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="min-w-[148px] rounded-[16px] border-white/10 bg-[#141821] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
              >
                {MAP_APPS.map((app) => (
                  <DropdownMenuItem key={app.to} asChild className="cursor-pointer rounded-[12px] px-2 py-2 focus:bg-white/10">
                    <Link to={app.to} className="flex items-center gap-2.5">
                      <span
                        className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[10px]"
                        style={{ backgroundColor: app.color }}
                      >
                        <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
                        <MapIcon className="relative h-4 w-4 text-white" strokeWidth={1.7} />
                      </span>
                      <span className="text-[13px] font-medium text-foreground">{app.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="mt-6 space-y-8">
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
            {day.image ? (
              <img
                src={`${import.meta.env.BASE_URL}${String(day.image).replace(/^\//, "")}`}
                alt={day.imageAlt || day.title || "Day map"}
                className="mb-4 h-auto w-full rounded-[18px]"
                decoding="async"
              />
            ) : null}
            {day.image2 ? (
              <img
                src={`${import.meta.env.BASE_URL}${String(day.image2).replace(/^\//, "")}`}
                alt={day.imageAlt2 || day.title || "Day map"}
                className="mb-4 h-auto w-full rounded-[18px]"
                decoding="async"
              />
            ) : null}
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
            {day.summary ? (
              <p className="mt-4 whitespace-pre-line text-[14px] leading-relaxed text-foreground/90">{day.summary}</p>
            ) : null}
            {day.mapImage ? (
              <div className="mt-5">
                <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Park map</p>
                <ZoomableImage
                  src={`${import.meta.env.BASE_URL}${String(day.mapImage).replace(/^\//, "")}`}
                  alt={day.mapImageAlt || day.title || "Park map"}
                />
              </div>
            ) : dayMap?.places?.length ? (
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Where you are heading</p>
                  <Link to={dayMap.mapTo} className="text-[11px] uppercase tracking-[0.16em] text-gold">
                    {dayMap.mapLabel}
                  </Link>
                </div>
                <PlaceMap places={dayMap.places} center={dayMap.center} compact />
              </div>
            ) : null}
            {day.stops?.length ? (
              <div className="mt-6">
                {day.stops.map((stop) => (
                  <StopRow key={`${day.date}-${stop.title}`} stop={stop} />
                ))}
              </div>
            ) : null}
            {day.listImage ? (
              <img
                src={`${import.meta.env.BASE_URL}${String(day.listImage).replace(/^\//, "")}`}
                alt={day.listImageAlt || day.title || "Day map"}
                className="mt-2 h-auto w-full rounded-[18px]"
                decoding="async"
              />
            ) : null}
            {day.listStops?.length ? (
              <div className="mt-6">
                {day.listStops.map((stop) => (
                  <StopRow key={`${day.date}-list-${stop.title}`} stop={stop} />
                ))}
              </div>
            ) : null}
          </article>
        ) : null}
      </div>
    </div>
  );
}
