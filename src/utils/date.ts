// The planner and availability data both use Monday as the first day of a work week.
export const weekStart = (date: Date) => {
  const d = new Date(date);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date: Date, n: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
};

export const weekNo = (date: Date) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const year = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - year.getTime()) / 86400000 + 1) / 7);
};

export const dateLabel = (date: Date) => `${date.getDate()}.${date.getMonth() + 1}.`;

export const weekdayDateLabel = (date: Date) =>
  `${["Su", "Ma", "Ti", "Ke", "To", "Pe", "La"][date.getDay()]} ${dateLabel(date)}`;

export const dateStamp = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const dayKey = (week: Date, day: number) => `${dateStamp(week)}-${day}`;

export const demoWeek = new Date(2026, 11, 7);
export const weeks = Array.from({ length: 9 }, (_, i) => addDays(demoWeek, (i - 4) * 7));
export const weekdays = ["Maanantai", "Tiistai", "Keskiviikko", "Torstai", "Perjantai"];
