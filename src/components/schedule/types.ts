import type { Employee, Location } from "../../mock-data/types";

export type Assignment = { locationId: string; employeeId: string };
export type Plan = Record<string, Assignment[]>;

export interface PositionedJob {
  assignment: Assignment;
  location: Location;
  travelMinutes: number;
  travelStart: number;
  cleaningStart: number;
}

export interface EmployeeGroup {
  id: string;
  label: string;
  employees: Employee[];
}
