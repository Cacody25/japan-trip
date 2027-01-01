export const GOAL_180 = {
  name: "185",
  startDate: "2026-12-28",
  goalDate: "2027-01-27",
  startWeight: 196,
  targetWeight: 185,
  circuit: "20 push-ups · 20 squats · 20 lunges × 3",
  bike: "30 min on the bike, then optional +30 min blocks",
};

// Recovered from this machine's tracker storage for Dec 28, 2026.
// Calories and the bike ride were not logged that day.
// Dec 29, 2026: 195.8 lb and the bodyweight set. Bike was not logged.
// Dec 30, 2026: 193 lb. No bodyweight set and no bike.
// Dec 31, 2026: 192.8 lb. No bodyweight set and no bike.
export const GOAL_SEED = {
  "2026-12-28": {
    weight: 196,
    calories: null,
    circuit: true,
    bike30: false,
    bikeBonus: 0,
  },
  "2026-12-29": {
    weight: 195.8,
    calories: null,
    circuit: true,
    bike30: false,
    bikeBonus: 0,
  },
  "2026-12-30": {
    weight: 193,
    calories: null,
    circuit: false,
    bike30: false,
    bikeBonus: 0,
  },
  "2026-12-31": {
    weight: 192.8,
    calories: null,
    circuit: false,
    bike30: false,
    bikeBonus: 0,
  },
};

export const GOAL_MONTHS = [
  { label: "December", year: 2026, monthIndex: 11 },
  { label: "January", year: 2027, monthIndex: 0 },
];

export function parseIso(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function toIso(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayIso() {
  return toIso(new Date());
}

export function isoDate(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return `${year}-${month}-${date}`;
}

export function addDays(iso, amount) {
  const date = parseIso(iso);
  date.setDate(date.getDate() + amount);
  return toIso(date);
}

export function daysBetween(startIso, endIso) {
  const start = parseIso(startIso);
  const end = parseIso(endIso);
  return Math.round((end - start) / 86_400_000);
}

export function eachDay(startIso, endIso) {
  const days = [];
  let cursor = startIso;
  while (cursor <= endIso) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return days;
}

export function inGoalRange(iso) {
  return iso >= GOAL_180.startDate && iso <= GOAL_180.goalDate;
}

export function formatGoalDate(iso, options) {
  return parseIso(iso).toLocaleDateString("en-US", options);
}

export function monthCells(year, monthIndex) {
  const first = new Date(year, monthIndex, 1);
  const sundayOffset = first.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = Array.from({ length: sundayOffset }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function goalMonthCells(year, monthIndex) {
  const cells = monthCells(year, monthIndex).map((day) => {
    if (day == null) return null;
    return inGoalRange(isoDate(year, monthIndex, day)) ? day : null;
  });
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const weekHasGoalDay = (week) => week.some((day) => day != null);

  let start = 0;
  while (start < weeks.length && !weekHasGoalDay(weeks[start])) start += 1;

  let end = weeks.length - 1;
  while (end >= start && !weekHasGoalDay(weeks[end])) end -= 1;

  if (start > end) return [];
  return weeks.slice(start, end + 1).flat();
}

export function expectedWeight(iso) {
  if (iso <= GOAL_180.startDate) return GOAL_180.startWeight;
  if (iso >= GOAL_180.goalDate) return GOAL_180.targetWeight;
  const total = daysBetween(GOAL_180.startDate, GOAL_180.goalDate);
  const elapsed = daysBetween(GOAL_180.startDate, iso);
  const lost = (GOAL_180.startWeight - GOAL_180.targetWeight) * (elapsed / total);
  return Math.round((GOAL_180.startWeight - lost) * 10) / 10;
}

export const GOAL_DAYS = eachDay(GOAL_180.startDate, GOAL_180.goalDate);
