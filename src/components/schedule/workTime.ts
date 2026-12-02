import type { EmploymentCategory } from "../../mock-data/types";
import type { PositionedJob } from "./types";

export const weeklyWorkHourLimits: Record<EmploymentCategory, number> = {
  "full-time": 40,
  "part-time": 20,
  "gig-worker": 10,
};

/** Adds cleaning and between-location travel time for every scheduled job. */
export function getScheduledWorkMinutes(jobs: PositionedJob[]): number {
  return jobs.reduce(
    (total, job) => total + job.location.duration + job.travelMinutes,
    0,
  );
}
