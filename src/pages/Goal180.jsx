import { useEffect, useMemo, useState } from "react";
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import TripSwitch from "@/components/TripSwitch";
import {
  GOAL_180,
  GOAL_DAYS,
  GOAL_MONTHS,
  addDays,
  daysBetween,
  expectedWeight,
  formatGoalDate,
  goalMonthCells,
  inGoalRange,
  isoDate,
  todayIso,
} from "@/data/goal180";
import {
  calorieAverage,
  BIKE_BONUS_BOXES,
  countBikeBonus,
  countChecked,
  dayComplete,
  dayHasEntry,
  getDay,
  latestWeight,
  loadGoalLog,
  makeUpDays,
  progressionSeries,
  saveGoalLog,
  weightTrend,
  workoutDone,
} from "@/lib/goal180";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const ACCENT = "#3DDC97";
const GOAL_SPAN = daysBetween(GOAL_180.startDate, GOAL_180.goalDate);
const CHART_TICKS = [0, 0.25, 0.5, 0.75, 1].map((part) => addDays(GOAL_180.startDate, Math.round(GOAL_SPAN * part)));
const GOAL_RANGE = `${formatGoalDate(GOAL_180.startDate, { month: "short", day: "numeric" })} – ${formatGoalDate(GOAL_180.goalDate, { month: "short", day: "numeric" })}`;

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0c10]/95 px-3 py-2 text-[11px] text-foreground shadow-lg">
      <p className="text-muted-foreground">{formatGoalDate(point.iso, { month: "short", day: "numeric" })}</p>
      <p className="mt-0.5 tabular-nums">{point.weight.toFixed(1)} lb</p>
    </div>
  );
}

function ProgressionChart({ data }) {
  return (
    <section className="mt-6 rounded-[28px] border border-white/[0.07] bg-card/70 px-4 py-5">
      <p className="px-1 text-[10px] uppercase tracking-[0.22em] text-[#3DDC97]">Progression</p>
      <h2 className="mt-2 px-1 font-display text-[22px] leading-none text-foreground">{GOAL_RANGE}</h2>
      <div className="mt-4 h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: 4, bottom: 0 }}>
            <XAxis
              dataKey="iso"
              ticks={CHART_TICKS}
              tickFormatter={(iso) => formatGoalDate(iso, { month: "short", day: "numeric" })}
              tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              interval={0}
            />
            <YAxis
              domain={[183, 198]}
              ticks={[185, 188, 192, 196]}
              tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine y={GOAL_180.targetWeight} stroke="rgba(224,176,74,0.55)" strokeDasharray="4 4" />
            <Line
              type="monotone"
              dataKey="weight"
              stroke={ACCENT}
              strokeWidth={2.2}
              dot={false}
              activeDot={{ r: 4, fill: ACCENT, stroke: "#0b0c10", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function CheckRow({ checked, disabled, label, hint, bonus, onToggle }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={checked}
      className={cn(
        "flex w-full items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors",
        checked ? "border-[#3DDC97]/40 bg-[#3DDC97]/10" : "border-white/10 bg-white/[0.03]",
        disabled ? "opacity-45" : "hover:border-white/20",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px]",
          checked ? "border-[#3DDC97] bg-[#3DDC97] text-[#07110c]" : "border-white/25 text-transparent",
        )}
      >
        ✓
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="text-[14px] font-medium text-foreground">{label}</span>
          {bonus ? (
            <span className="rounded-full border border-[#3DDC97]/30 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#3DDC97]">
              Bonus
            </span>
          ) : null}
        </span>
        {hint ? <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">{hint}</span> : null}
      </span>
    </button>
  );
}

function DayCell({ iso, day, selected, today, log, onSelect }) {
  if (!inGoalRange(iso)) {
    return <span className="flex min-h-[62px] items-start px-1 pt-1.5 text-[12px] tabular-nums text-white/18">{day}</span>;
  }

  const entry = getDay(log, iso);
  const complete = dayComplete(entry);
  const started = dayHasEntry(entry);
  const future = iso > today;
  const missed = iso < today && !workoutDone(entry);
  const isSelected = selected === iso;
  const isToday = today === iso;
  const trend = weightTrend(log, iso);
  const weightLabel = entry.weight != null ? entry.weight.toFixed(1) : null;
  const dateLabel = formatGoalDate(iso, { weekday: "long", month: "long", day: "numeric" });

  return (
    <button
      type="button"
      onClick={() => onSelect(iso)}
      aria-pressed={isSelected}
      aria-label={weightLabel ? `${dateLabel}, ${weightLabel} lb` : dateLabel}
      className={cn(
        "flex min-h-[62px] flex-col items-start rounded-[12px] px-1 pb-1.5 pt-1.5 text-left transition-transform active:scale-95",
        isSelected ? "ring-1 ring-[#3DDC97]" : isToday ? "ring-1 ring-white/25" : "ring-1 ring-transparent",
        future ? "bg-white/[0.03]" : complete ? "bg-[#3DDC97]/18" : started ? "bg-white/[0.07]" : "bg-white/[0.04]",
      )}
    >
      <span className={cn("text-[12px] tabular-nums leading-none", future ? "text-white/35" : "text-foreground/90")}>
        {day}
      </span>
      {weightLabel ? (
        <span
          className={cn(
            "mt-1 text-[9px] font-medium tabular-nums leading-none",
            trend === "down" ? "text-[#3DDC97]" : trend === "up" ? "text-vermilion" : "text-foreground/70",
          )}
        >
          {weightLabel}
        </span>
      ) : null}
      <span className="mt-auto flex gap-0.5">
        <span className={cn("h-1.5 w-1.5 rounded-full", entry.weight != null ? "bg-[#3DDC97]" : "bg-white/15")} />
        <span className={cn("h-1.5 w-1.5 rounded-full", entry.calories != null ? "bg-[#3DDC97]" : "bg-white/15")} />
        <span className={cn("h-1.5 w-1.5 rounded-full", entry.circuit ? "bg-[#3DDC97]" : missed ? "bg-vermilion/70" : "bg-white/15")} />
        <span className={cn("h-1.5 w-1.5 rounded-full", entry.bike30 ? "bg-[#E0B04A]" : missed ? "bg-vermilion/70" : "bg-white/15")} />
      </span>
    </button>
  );
}

export default function Goal180() {
  const today = todayIso();
  const started = today >= GOAL_180.startDate;
  const finished = today > GOAL_180.goalDate;
  const defaultDay = !started ? GOAL_180.startDate : finished ? GOAL_180.goalDate : today;

  const [log, setLog] = useState(() => loadGoalLog());
  const [selected, setSelected] = useState(defaultDay);
  const [weightDraft, setWeightDraft] = useState("");
  const [caloriesDraft, setCaloriesDraft] = useState("");
  const selectedDay = getDay(log, selected);
  const canEdit = started && selected <= today && inGoalRange(selected);
  const isMakeUp = canEdit && selected < today;
  const latest = latestWeight(log, started ? today : GOAL_180.startDate);
  const lost = Math.round((GOAL_180.startWeight - latest.weight) * 10) / 10;
  const toGo = Math.round((latest.weight - GOAL_180.targetWeight) * 10) / 10;
  const daysLeft = Math.max(0, daysBetween(today < GOAL_180.startDate ? GOAL_180.startDate : today, GOAL_180.goalDate));
  const pace = expectedWeight(started ? (today > GOAL_180.goalDate ? GOAL_180.goalDate : today) : GOAL_180.startDate);
  const progress = clamp((GOAL_180.startWeight - latest.weight) / (GOAL_180.startWeight - GOAL_180.targetWeight), 0, 1);
  const makeUps = useMemo(() => (started ? makeUpDays(log, today) : []), [log, started, today]);
  const progression = useMemo(() => progressionSeries(log), [log]);
  const avgCalories = calorieAverage(log);
  const completeDays = GOAL_DAYS.filter((iso) => dayComplete(getDay(log, iso))).length;

  useEffect(() => {
    document.title = "185 · Weight Goal";
    return () => {
      document.title = "Japan 2027 · Trip Companion";
    };
  }, []);

  useEffect(() => {
    saveGoalLog(log);
  }, [log]);

  useEffect(() => {
    const day = getDay(log, selected);
    setWeightDraft(day.weight != null ? String(day.weight) : "");
    setCaloriesDraft(day.calories != null ? String(day.calories) : "");
  }, [selected]);

  function updateDay(iso, patch) {
    setLog((prev) => {
      const current = getDay(prev, iso);
      const next = { ...current, ...patch };
      next.bikeBonus = Math.max(0, Math.min(BIKE_BONUS_BOXES, Math.round(Number(next.bikeBonus) || 0)));
      if (next.bikeBonus > 0) next.bike30 = true;
      if (!next.bike30) next.bikeBonus = 0;
      if (patch.circuit === true) {
        next.bike30 = false;
        next.bikeBonus = 0;
      } else if (patch.bike30 === true || (patch.bikeBonus != null && next.bikeBonus > 0)) {
        next.circuit = false;
      }
      return { ...prev, [iso]: next };
    });
  }

  function setNumber(iso, key, raw) {
    const trimmed = String(raw ?? "").trim();
    if (trimmed === "") {
      updateDay(iso, { [key]: null });
      return;
    }
    if (!/^\d*\.?\d*$/.test(trimmed)) return;
    const value = Number(trimmed);
    if (!Number.isFinite(value)) return;
    updateDay(iso, { [key]: value });
  }

  return (
    <div className="relative min-h-[100dvh] overflow-hidden px-5 pb-12 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, rgba(61,220,151,0.22) 0%, transparent 52%), radial-gradient(80% 50% at 100% 30%, rgba(76,127,209,0.12) 0%, transparent 48%), linear-gradient(180deg, #0b0c10 0%, #101612 55%, #0b0c10 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[420px]">
        <div className="flex justify-center pt-4">
          <TripSwitch current="185" />
        </div>

        <header className="pt-7 text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#3DDC97]/90">Weight goal</p>
          <h1 className="mt-2 font-display text-[56px] leading-none text-foreground">{GOAL_180.name}</h1>
          <p className="mt-3 text-[13px] text-muted-foreground">
            {GOAL_180.startWeight} → {GOAL_180.targetWeight} · {GOAL_RANGE}
          </p>
        </header>

        <section className="mt-6 grid grid-cols-4 gap-2">
          {[
            { label: "Now", value: latest.weight.toFixed(1) },
            { label: "Lost", value: lost.toFixed(1) },
            { label: "To go", value: Math.max(0, toGo).toFixed(1) },
            { label: "Days", value: String(daysLeft) },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-card/60 px-2 py-3 text-center">
              <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground">{stat.label}</p>
              <p className="mt-1.5 text-[18px] tabular-nums text-foreground">{stat.value}</p>
            </div>
          ))}
        </section>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full" style={{ width: `${progress * 100}%`, backgroundColor: ACCENT }} />
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Pace for today is {pace.toFixed(1)} lb · {completeDays} full check-in{completeDays === 1 ? "" : "s"}
          {avgCalories != null ? ` · avg ${avgCalories} cal` : ""}
        </p>

        <ProgressionChart data={progression} />

        <section className="mt-6 rounded-[28px] border border-white/[0.07] bg-card/70 px-5 py-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
                {isMakeUp ? "Make-up day" : selected === today ? "Today" : "Check-in"}
              </p>
              <h2 className="mt-2 font-display text-[26px] leading-none text-foreground">
                {formatGoalDate(selected, { weekday: "long", month: "short", day: "numeric" })}
              </h2>
            </div>
            {dayComplete(selectedDay) ? (
              <span className="rounded-full border border-[#3DDC97]/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#3DDC97]">
                Done
              </span>
            ) : null}
          </div>

          <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
            {GOAL_180.circuit}, or {GOAL_180.bike}. One or the other, not both. Checking in daily is the standard; a
            missed workout day can still be made up.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Weigh in</span>
              <input
                type="text"
                inputMode="decimal"
                disabled={!canEdit}
                value={weightDraft}
                onChange={(event) => {
                  setWeightDraft(event.target.value);
                  setNumber(selected, "weight", event.target.value);
                }}
                placeholder="lb"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[16px] tabular-nums text-foreground placeholder:text-muted-foreground/60 focus:border-[#3DDC97]/50 focus:outline-none disabled:opacity-45"
              />
            </label>
            <label className="block">
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Calories</span>
              <input
                type="text"
                inputMode="numeric"
                disabled={!canEdit}
                value={caloriesDraft}
                onChange={(event) => {
                  setCaloriesDraft(event.target.value);
                  setNumber(selected, "calories", event.target.value);
                }}
                placeholder="kcal"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[16px] tabular-nums text-foreground placeholder:text-muted-foreground/60 focus:border-[#3DDC97]/50 focus:outline-none disabled:opacity-45"
              />
            </label>
          </div>

          <div className="mt-4 space-y-2.5">
            <CheckRow
              checked={selectedDay.weight != null}
              disabled
              label="Weigh in"
              hint={selectedDay.weight != null ? `${selectedDay.weight.toFixed(1)} lb logged` : "Enter the weight above"}
              onToggle={() => {}}
            />
            <CheckRow
              checked={selectedDay.calories != null}
              disabled
              label="Calories"
              hint={selectedDay.calories != null ? `${selectedDay.calories} kcal logged` : "Enter the calories above"}
              onToggle={() => {}}
            />
            <CheckRow
              checked={selectedDay.circuit}
              disabled={!canEdit}
              label="20 × 3"
              hint="20 push-ups, 20 squats, 20 lunges, three rounds. Or the bike, not both."
              onToggle={() => updateDay(selected, { circuit: !selectedDay.circuit })}
            />
            <CheckRow
              checked={selectedDay.bike30}
              disabled={!canEdit}
              label="Bike 30"
              hint="Standard ride. Or the bodyweight set, not both."
              onToggle={() =>
                updateDay(selected, {
                  bike30: !selectedDay.bike30,
                  bikeBonus: selectedDay.bike30 ? 0 : selectedDay.bikeBonus,
                })
              }
            />
            <div
              className={cn(
                "rounded-2xl border px-3.5 py-3",
                selectedDay.bikeBonus > 0 ? "border-[#E0B04A]/40 bg-[#E0B04A]/10" : "border-white/10 bg-white/[0.03]",
                !canEdit ? "opacity-45" : "",
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-medium text-foreground">Bike bonus</span>
                <span className="rounded-full border border-[#E0B04A]/35 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#E0B04A]">
                  +30 min
                </span>
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                Each box is another 30 minutes after the standard ride
                {selectedDay.bikeBonus ? ` · ${selectedDay.bikeBonus * 30} extra min` : ""}.
              </p>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {Array.from({ length: BIKE_BONUS_BOXES }, (_, index) => {
                  const count = index + 1;
                  const checked = selectedDay.bikeBonus >= count;
                  return (
                    <button
                      key={count}
                      type="button"
                      disabled={!canEdit}
                      aria-pressed={checked}
                      aria-label={`Bike bonus ${count * 30} extra minutes`}
                      onClick={() =>
                        updateDay(selected, {
                          bikeBonus: selectedDay.bikeBonus === count ? count - 1 : count,
                          bike30: true,
                        })
                      }
                      className={cn(
                        "flex h-10 items-center justify-center rounded-xl border text-[11px] font-medium tabular-nums transition-colors",
                        checked
                          ? "border-[#E0B04A] bg-[#E0B04A] text-[#1a1406]"
                          : "border-white/15 bg-white/[0.03] text-muted-foreground",
                      )}
                    >
                      {count * 30}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {!canEdit && selected > today ? (
            <p className="mt-4 text-[12px] text-muted-foreground">This day opens when it arrives.</p>
          ) : null}
        </section>

        {makeUps.length ? (
          <section className="mt-6 rounded-[28px] border border-white/[0.07] bg-card/70 px-5 py-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-vermilion/90">Make-ups</p>
            <h2 className="mt-2 font-display text-[22px] leading-none text-foreground">
              {makeUps.length} day{makeUps.length === 1 ? "" : "s"} still open
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              Open a missed day and check off the bodyweight set or the bike when you make it up.
            </p>
            <div className="mt-4 space-y-2">
              {makeUps.map((item) => (
                <button
                  key={item.iso}
                  type="button"
                  onClick={() => setSelected(item.iso)}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-left"
                >
                  <span className="text-[13px] text-foreground">
                    {formatGoalDate(item.iso, { weekday: "short", month: "short", day: "numeric" })}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Workout
                  </span>
                </button>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-8 space-y-8">
          {GOAL_MONTHS.map((month) => (
            <section key={month.label}>
              <h2 className="font-display text-[22px] leading-none text-foreground">{month.label}</h2>
              <div className="mt-3 grid grid-cols-7 gap-1">
                {WEEKDAYS.map((weekday) => (
                  <div
                    key={`${month.label}-${weekday}`}
                    className="pb-1 text-center text-[9px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {weekday}
                  </div>
                ))}
                {goalMonthCells(month.year, month.monthIndex).map((day, index) => {
                  if (!day) return <span key={`${month.label}-empty-${index}`} />;
                  const iso = isoDate(month.year, month.monthIndex, day);
                  return (
                    <DayCell
                      key={iso}
                      iso={iso}
                      day={day}
                      selected={selected}
                      today={today}
                      log={log}
                      onSelect={setSelected}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-muted-foreground">
          {countChecked(log, "circuit")} circuits · {countChecked(log, "bike30")} bike rides · {countBikeBonus(log)} extra
          30 min blocks. Saved on this device only.
        </p>
      </div>
    </div>
  );
}
