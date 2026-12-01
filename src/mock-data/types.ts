/** Shared data contracts used by the demo's local mock-data services. Durations are minutes. */
export type EmploymentCategory = "full-time" | "part-time" | "gig-worker";
export type Weekday = "monday" | "tuesday" | "wednesday" | "thursday" | "friday";

export interface Employee {
  id: string;
  name: string;
  employmentCategory: EmploymentCategory;
  /** Weekly contracted hours for permanent staff; typical weekly hours for gig workers. */
  weeklyHours: number;
  wage: number;
  isInTraining: boolean;
  startingLocationId: string;
}

export interface EmployeeAvailability {
  employeeId: string;
  /** ISO date of the Monday that starts this availability week. */
  weekStartDate: string;
  availableWeekdays: Weekday[];
}

export interface CleaningHistoryEntry { employeeId: string; date: string }
interface LocationBase {
  id: string;
  address: string;
  subtitle: string;
  duration: number;
  /** Stable mock routing node corresponding to this customer address. */
  locationId: string;
}
export interface RecurringLocation extends LocationBase {
  kind: "recurring";
  cleaningHistory: CleaningHistoryEntry[];
  /** A recurring customer may already have several visits booked. */
  plannedCleaningDates: string[];
}
export interface OneTimeLocation extends LocationBase {
  kind: "one-time";
  /** ISO date when the client ordered the one-time cleaning. */
  orderDate: string;
  /** One-off work has at most one booking date. */
  plannedCleaningDate: string | null;
}
export type Location = RecurringLocation | OneTimeLocation;
export interface TravelTime { fromLocationId: string; toLocationId: string; durationMinutes: number }
