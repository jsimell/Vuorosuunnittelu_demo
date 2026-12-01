import { employees } from "./employees";
import type { EmployeeAvailability, Weekday } from "./types";

const weekdays: Weekday[] = ["monday", "tuesday", "wednesday", "thursday", "friday"];
const cache = new Map<string, EmployeeAvailability[]>();

/** Small stable hash used as a seeded pseudo-random source, avoiding rerender-dependent randomness. */
function hash(value: string): number {
  let result = 2166136261;
  for (const char of value) result = Math.imul(result ^ char.charCodeAt(0), 16777619);
  return result >>> 0;
}

function createWeekAvailability(employeeId: string, weekStartDate: string): Weekday[] {
  const employee = employees.find((person) => person.id === employeeId)!;
  let seed = hash(`${employeeId}:${weekStartDate}`);
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  // Full-time staff normally offer five weekdays; only a small minority offer four.
  const count = employee.employmentCategory === "full-time"
    ? (random() < 0.16 ? 4 : 5)
    // Part-time and gig availability spans two to five days, with varied week-to-week patterns.
    : 2 + Math.floor(random() * 4);
  return [...weekdays].sort(() => random() - 0.5).slice(0, count).sort((a, b) => weekdays.indexOf(a) - weekdays.indexOf(b));
}

/**
 * Simulates an asynchronous availability API. Results are cached by Monday's ISO date,
 * so repeated requests and React rerenders see the same employee responses for that week.
 * The delay represents network/database latency; this function does not assign shifts.
 */
export function fetchEmployeeAvailability(weekStartDate: string): Promise<EmployeeAvailability[]> {
  let data = cache.get(weekStartDate);
  if (!data) {
    data = employees.map(({ id }) => ({ employeeId: id, weekStartDate, availableWeekdays: createWeekAvailability(id, weekStartDate) }));
    cache.set(weekStartDate, data);
  }
  return new Promise((resolve) => setTimeout(() => resolve(data!.map((entry) => ({ ...entry, availableWeekdays: [...entry.availableWeekdays] }))), 120));
}
