import type { Employee, EmployeeAvailability, Location, Weekday } from "../../mock-data/types";
import { weeklyWorkHourLimits } from "./workTime";
import type { Plan } from "./types";

export const MAX_DAILY_WORK_MINUTES = 7.5 * 60;

export const DEFAULT_PLACEMENT_PREFERENCE_ORDER = [
  "familiarity",
  "shortDay",
  "travel",
  "workload",
] as const;

export type PlacementPreference = (typeof DEFAULT_PLACEMENT_PREFERENCE_ORDER)[number];

export interface GenerateWeekInput {
  /** ISO date for the Monday that starts the generated week. */
  weekStart: string;
  locations: Location[];
  employees: Employee[];
  availability: EmployeeAvailability[];
  /** Missing route estimates use the same 16-minute fallback as the schedule UI. */
  travelMinutes: (fromLocationId: string, toLocationId: string) => number | undefined;
  /** Reorders the soft criteria; every criterion must appear exactly once. */
  preferenceOrder?: readonly PlacementPreference[];
}

export interface GenerateWeekResult {
  /** Assignments use the existing `${weekStart}-${weekdayIndex}` plan keys. */
  plan: Plan;
  notPlaced: Array<{
    locationId: string;
    reason: string;
  }>;
}

interface RouteCandidate {
  employeeId: string;
  dayIndex: number;
  insertionIndex: number;
  travelDelta: number;
  familiarityDate?: string;
  projectedRemainingWeeklyMinutes: number;
  opensDay: boolean;
}

interface EmployeeSchedule {
  employee: Employee;
  weeklyMinutes: number;
  dayRoutes: Location[][];
}

const weekdays: Weekday[] = ["monday", "tuesday", "wednesday", "thursday", "friday"];

const unplacedReason =
  "No available employee-day can fit the location within the daily and weekly hour limits.";

function assertValidWeekStart(weekStart: string): void {
  const parsedDate = new Date(`${weekStart}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(weekStart) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== weekStart ||
    parsedDate.getUTCDay() !== 1
  ) {
    throw new RangeError("weekStart must be a valid ISO Monday date.");
  }
}

function assertValidInput(input: GenerateWeekInput): void {
  assertValidWeekStart(input.weekStart);

  const employeeIds = new Set<string>();
  for (const employee of input.employees) {
    if (employeeIds.has(employee.id)) {
      throw new Error(`Duplicate employee ID: ${employee.id}`);
    }
    employeeIds.add(employee.id);
  }

  const locationIds = new Set<string>();
  for (const location of input.locations) {
    if (locationIds.has(location.id)) {
      throw new Error(`Duplicate location ID: ${location.id}`);
    }
    if (!Number.isFinite(location.duration) || location.duration < 0) {
      throw new RangeError(`Location ${location.id} must have a non-negative finite duration.`);
    }
    locationIds.add(location.id);
  }
}

function getPreferenceOrder(
  preferenceOrder: readonly PlacementPreference[] | undefined,
): readonly PlacementPreference[] {
  const order = preferenceOrder ?? DEFAULT_PLACEMENT_PREFERENCE_ORDER;
  const validPreferences = new Set<PlacementPreference>(DEFAULT_PLACEMENT_PREFERENCE_ORDER);
  if (
    order.length !== validPreferences.size ||
    new Set(order).size !== validPreferences.size ||
    order.some((preference) => !validPreferences.has(preference))
  ) {
    throw new Error("preferenceOrder must contain each placement preference exactly once.");
  }
  return order;
}

function getAvailabilityByEmployee(
  availability: EmployeeAvailability[],
  weekStart: string,
): Map<string, Set<Weekday>> {
  const availableDaysByEmployee = new Map<string, Set<Weekday>>();
  for (const entry of availability) {
    if (entry.weekStartDate !== weekStart) continue;
    const availableDays = availableDaysByEmployee.get(entry.employeeId) ?? new Set<Weekday>();
    for (const day of entry.availableWeekdays) availableDays.add(day);
    availableDaysByEmployee.set(entry.employeeId, availableDays);
  }
  return availableDaysByEmployee;
}

function createTravelLookup(
  getTravelMinutes: GenerateWeekInput["travelMinutes"],
): (fromLocationId: string, toLocationId: string) => number {
  const cache = new Map<string, number>();
  return (fromLocationId, toLocationId) => {
    const key = `${fromLocationId}\u0000${toLocationId}`;
    const cached = cache.get(key);
    if (cached !== undefined) return cached;

    const travelMinutes = getTravelMinutes(fromLocationId, toLocationId) ?? 16;
    if (!Number.isFinite(travelMinutes) || travelMinutes < 0) {
      throw new RangeError("Travel estimates must be non-negative finite minutes.");
    }
    cache.set(key, travelMinutes);
    return travelMinutes;
  };
}

function getRouteTravelMinutes(
  route: Location[],
  travelMinutes: (fromLocationId: string, toLocationId: string) => number,
): number {
  let total = 0;
  for (let index = 1; index < route.length; index += 1) {
    const previous = route[index - 1];
    const current = route[index];
    if (!previous || !current) continue;
    total += travelMinutes(previous.locationId, current.locationId);
  }
  return total;
}

function getRouteWorkMinutes(
  route: Location[],
  travelMinutes: (fromLocationId: string, toLocationId: string) => number,
): number {
  const cleaningMinutes = route.reduce((total, location) => total + location.duration, 0);
  return cleaningMinutes + getRouteTravelMinutes(route, travelMinutes);
}

function getLastCleaningDate(location: Location): string | undefined {
  if (location.kind === "one-time") return location.orderDate;
  return location.cleaningHistory.reduce<string | undefined>(
    (latestDate, entry) =>
      latestDate === undefined || entry.date > latestDate ? entry.date : latestDate,
    undefined,
  );
}

function compareLocationsByPriority(left: Location, right: Location): number {
  const leftUrgency = getLastCleaningDate(left) ?? "";
  const rightUrgency = getLastCleaningDate(right) ?? "";
  const urgencyDifference = leftUrgency.localeCompare(rightUrgency);
  if (urgencyDifference !== 0) return urgencyDifference;

  return right.duration - left.duration || left.id.localeCompare(right.id);
}

function getEmployeeCleaningDate(location: Location, employeeId: string): string | undefined {
  if (location.kind === "one-time") return undefined;
  return location.cleaningHistory.reduce<string | undefined>(
    (latestDate, entry) =>
      entry.employeeId === employeeId && (latestDate === undefined || entry.date > latestDate)
        ? entry.date
        : latestDate,
    undefined,
  );
}

function compareFamiliarity(left: string | undefined, right: string | undefined): number {
  if (left === undefined && right === undefined) return 0;
  if (left === undefined) return 1;
  if (right === undefined) return -1;
  return right.localeCompare(left);
}

function compareCandidates(
  left: RouteCandidate,
  right: RouteCandidate,
  preferenceOrder: readonly PlacementPreference[],
): number {
  for (const preference of preferenceOrder) {
    let comparison = 0;
    switch (preference) {
      case "travel":
        comparison = left.travelDelta - right.travelDelta;
        break;
      case "familiarity":
        comparison = compareFamiliarity(left.familiarityDate, right.familiarityDate);
        break;
      case "workload":
        comparison = right.projectedRemainingWeeklyMinutes - left.projectedRemainingWeeklyMinutes;
        break;
      case "shortDay":
        comparison = Number(left.opensDay) - Number(right.opensDay);
        break;
    }
    if (comparison !== 0) return comparison;
  }

  return (
    left.dayIndex - right.dayIndex ||
    left.employeeId.localeCompare(right.employeeId) ||
    left.insertionIndex - right.insertionIndex
  );
}

function getRouteCandidates(
  location: Location,
  schedules: EmployeeSchedule[],
  availableDaysByEmployee: Map<string, Set<Weekday>>,
  travelMinutes: (fromLocationId: string, toLocationId: string) => number,
): RouteCandidate[] {
  const candidates: RouteCandidate[] = [];

  schedules.forEach((schedule) => {
    const weeklyCapMinutes = weeklyWorkHourLimits[schedule.employee.employmentCategory] * 60;
    const availability = availableDaysByEmployee.get(schedule.employee.id);

    weekdays.forEach((weekday, dayIndex) => {
      if (!availability?.has(weekday)) return;
      const currentRoute = schedule.dayRoutes[dayIndex] ?? [];
      const currentDayMinutes = getRouteWorkMinutes(currentRoute, travelMinutes);
      const currentTravelMinutes = getRouteTravelMinutes(currentRoute, travelMinutes);

      for (let insertionIndex = 0; insertionIndex <= currentRoute.length; insertionIndex += 1) {
        const proposedRoute = [
          ...currentRoute.slice(0, insertionIndex),
          location,
          ...currentRoute.slice(insertionIndex),
        ];
        const projectedDayMinutes = getRouteWorkMinutes(proposedRoute, travelMinutes);
        if (projectedDayMinutes > MAX_DAILY_WORK_MINUTES) continue;

        const travelDelta =
          getRouteTravelMinutes(proposedRoute, travelMinutes) - currentTravelMinutes;
        const projectedWeeklyMinutes =
          schedule.weeklyMinutes + projectedDayMinutes - currentDayMinutes;
        if (projectedWeeklyMinutes > weeklyCapMinutes) continue;

        candidates.push({
          employeeId: schedule.employee.id,
          dayIndex,
          insertionIndex,
          travelDelta,
          familiarityDate: getEmployeeCleaningDate(location, schedule.employee.id),
          projectedRemainingWeeklyMinutes: weeklyCapMinutes - projectedWeeklyMinutes,
          opensDay: currentRoute.length === 0,
        });
      }
    });
  });

  return candidates;
}

/**
 * Processes locations by oldest reference date first (most overdue recurring clean or oldest
 * one-time order), then by longer duration. For each location, it considers only available
 * employee-day routes that fit the daily limit, including travel, and the employee's weekly cap.
 *
 * By default, feasible placements prefer the employee with the most recent history at the
 * location, then an existing workday over opening a new one, less added travel, and more weekly
 * capacity remaining. Callers can override this soft-priority order with `preferenceOrder`.
 * Locations with no feasible placement are returned as unplaced.
 */
export function generateWeeklyPlan(input: GenerateWeekInput): GenerateWeekResult {
  assertValidInput(input);
  const preferenceOrder = getPreferenceOrder(input.preferenceOrder);
  const travelMinutes = createTravelLookup(input.travelMinutes);
  const availableDaysByEmployee = getAvailabilityByEmployee(input.availability, input.weekStart);
  const schedules: EmployeeSchedule[] = [...input.employees]
    .sort((left, right) => left.id.localeCompare(right.id))
    .map((employee) => ({
      employee,
      weeklyMinutes: 0,
      dayRoutes: weekdays.map(() => []),
    }));

  const plan: Plan = {};
  weekdays.forEach((_, dayIndex) => {
    plan[`${input.weekStart}-${dayIndex}`] = [];
  });

  const remainingLocations = [...input.locations].sort(compareLocationsByPriority);
  const notPlaced: GenerateWeekResult["notPlaced"] = [];

  while (remainingLocations.length > 0) {
    const next = remainingLocations.shift();
    if (!next) {
      throw new Error("The planner could not select a remaining location.");
    }

    // Task priority stays fixed; only its feasible routes change as the plan fills.
    const candidates = getRouteCandidates(next, schedules, availableDaysByEmployee, travelMinutes);

    if (candidates.length === 0) {
      notPlaced.push({ locationId: next.id, reason: unplacedReason });
      continue;
    }

    const selectedCandidate = [...candidates].sort((left, right) =>
      compareCandidates(left, right, preferenceOrder),
    )[0];
    if (!selectedCandidate) {
      throw new Error(`No placement was selected for ${next.id}.`);
    }

    const schedule = schedules.find((entry) => entry.employee.id === selectedCandidate.employeeId);
    if (!schedule) {
      throw new Error(`Employee ${selectedCandidate.employeeId} is missing from the plan.`);
    }

    const route = schedule.dayRoutes[selectedCandidate.dayIndex];
    if (!route) {
      throw new Error(`Day ${selectedCandidate.dayIndex} is missing from the employee plan.`);
    }
    route.splice(selectedCandidate.insertionIndex, 0, next);
    schedule.weeklyMinutes = schedule.dayRoutes.reduce(
      (total, dayRoute) => total + getRouteWorkMinutes(dayRoute, travelMinutes),
      0,
    );

    const dayKey = `${input.weekStart}-${selectedCandidate.dayIndex}`;
    // Plan entries follow route order, which is also the timetable's travel order.
    plan[dayKey] = schedules.flatMap(
      (employeeSchedule) =>
        employeeSchedule.dayRoutes[selectedCandidate.dayIndex]?.map((location) => ({
          locationId: location.id,
          employeeId: employeeSchedule.employee.id,
        })) ?? [],
    );
  }

  return { plan, notPlaced };
}
