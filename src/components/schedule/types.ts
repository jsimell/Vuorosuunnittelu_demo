import type { Employee, Location } from "../../mock-data/types";

export const TIMELINE_START_MINUTE = 7 * 60;
export const WORKDAY_START_MINUTE = 8 * 60;
export const TIMELINE_END_MINUTE = 18 * 60;
export const TIMELINE_DURATION_MINUTES = TIMELINE_END_MINUTE - TIMELINE_START_MINUTE;

export type Assignment = {
  locationId: string;
  employeeId: string;
  startMinute?: number;
};
export type Plan = Record<string, Assignment[]>;

export interface PositionedJob {
  assignment: Assignment;
  location: Location;
  travelMinutes: number;
  cleaningStart: number;
}

export interface EmployeeGroup {
  id: string;
  label: string;
  employees: Employee[];
}
