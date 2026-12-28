import { GOAL_180, GOAL_DAYS, inGoalRange } from "@/data/goal180";

const STORAGE_KEY = "goal-180-v1";
export const BIKE_BONUS_BOXES = 6;

export function emptyDay() {
  return {
    weight: null,
    calories: null,
    circuit: false,
    bike30: false,
    bikeBonus: 0,
  };
}

function bonusCount(raw) {
  const counted = Number(raw?.bikeBonus);
  if (Number.isFinite(counted)) return Math.max(0, Math.min(BIKE_BONUS_BOXES, Math.round(counted)));
  return raw?.bike60 ? 1 : 0;
}

function normalizeDay(raw) {
  const day = emptyDay();
  if (!raw || typeof raw !== "object") return day;

  const weight = Number(raw.weight);
  const calories = Number(raw.calories);
  day.weight = Number.isFinite(weight) && weight > 0 ? Math.round(weight * 10) / 10 : null;
  day.calories = Number.isFinite(calories) && calories > 0 ? Math.round(calories) : null;
  day.circuit = Boolean(raw.circuit);
  day.bikeBonus = bonusCount(raw);
  day.bike30 = Boolean(raw.bike30) || day.bikeBonus > 0;
  if (!day.bike30) day.bikeBonus = 0;
  return day;
}

export function loadGoalLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const days = {};
    for (const iso of GOAL_DAYS) {
      if (parsed[iso]) days[iso] = normalizeDay(parsed[iso]);
    }
    return days;
  } catch {
    return {};
  }
}

export function saveGoalLog(days) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
}

export function getDay(log, iso) {
  return normalizeDay(log[iso]);
}

export function dayHasEntry(day) {
  return day.weight != null || day.calories != null || day.circuit || day.bike30 || day.bikeBonus > 0;
}

export function dayComplete(day) {
  return day.weight != null && day.calories != null && day.circuit && day.bike30;
}

export function latestWeight(log, throughIso) {
  for (let i = GOAL_DAYS.length - 1; i >= 0; i -= 1) {
    const iso = GOAL_DAYS[i];
    if (iso > throughIso) continue;
    const weight = getDay(log, iso).weight;
    if (weight != null) return { iso, weight };
  }
  return { iso: GOAL_180.startDate, weight: GOAL_180.startWeight };
}

export function previousWeight(log, iso) {
  const index = GOAL_DAYS.indexOf(iso);
  for (let i = index - 1; i >= 0; i -= 1) {
    const weight = getDay(log, GOAL_DAYS[i]).weight;
    if (weight != null) return weight;
  }
  return GOAL_180.startWeight;
}

export function weightTrend(log, iso) {
  const weight = getDay(log, iso).weight;
  if (weight == null) return null;
  const previous = previousWeight(log, iso);
  if (weight < previous) return "down";
  if (weight > previous) return "up";
  return "same";
}

export function progressionSeries(log) {
  let last = GOAL_180.startWeight;
  return GOAL_DAYS.map((iso) => {
    const logged = getDay(log, iso).weight;
    if (logged != null) last = logged;
    return {
      iso,
      weight: last,
      logged: logged != null,
    };
  });
}

export function makeUpDays(log, today) {
  return GOAL_DAYS.filter((iso) => {
    if (iso >= today || !inGoalRange(iso)) return false;
    const day = getDay(log, iso);
    return !day.circuit || !day.bike30;
  }).map((iso) => {
    const day = getDay(log, iso);
    return {
      iso,
      circuit: !day.circuit,
      bike: !day.bike30,
    };
  });
}

export function calorieAverage(log) {
  const values = GOAL_DAYS.map((iso) => getDay(log, iso).calories).filter((value) => value != null);
  if (!values.length) return null;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function countChecked(log, key) {
  return GOAL_DAYS.filter((iso) => getDay(log, iso)[key]).length;
}

export function countBikeBonus(log) {
  return GOAL_DAYS.reduce((sum, iso) => sum + getDay(log, iso).bikeBonus, 0);
}
