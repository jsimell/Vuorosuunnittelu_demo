import {
  TIMELINE_END_MINUTE,
  TIMELINE_START_MINUTE,
  WORKDAY_START_MINUTE,
  type Assignment,
  type PositionedJob,
} from "./types";
import type { Location } from "../../mock-data/types";

export const DRAG_START_MINUTE = TIMELINE_START_MINUTE;
export const DRAG_LATEST_START_MINUTE = TIMELINE_END_MINUTE - 30;
export const DRAG_SNAP_MINUTES = 15;

export function snapTimelineStart(
  pointerX: number,
  timelineLeft: number,
  timelineWidth: number,
  pointerOffsetX: number,
): number {
  if (!Number.isFinite(timelineWidth) || timelineWidth <= 0) {
    throw new RangeError("Timeline width must be a positive finite number.");
  }
  const rawMinute =
    TIMELINE_START_MINUTE +
    ((pointerX - timelineLeft - pointerOffsetX) / timelineWidth) *
      (TIMELINE_END_MINUTE - TIMELINE_START_MINUTE);
  const clampedMinute = Math.max(DRAG_START_MINUTE, Math.min(DRAG_LATEST_START_MINUTE, rawMinute));
  return Math.round(clampedMinute / DRAG_SNAP_MINUTES) * DRAG_SNAP_MINUTES;
}

export function layoutSchedule(
  assignments: Assignment[],
  locationsById: Map<string, Location>,
  getTravelTime: (fromLocationId: string, toLocationId: string) => number | undefined,
): PositionedJob[] {
  const positioned: PositionedJob[] = [];
  let previousEnd = WORKDAY_START_MINUTE;
  let previousLocationId: string | undefined;

  for (const assignment of assignments) {
    const location = locationsById.get(assignment.locationId);
    if (!location) continue;

    const estimate =
      previousLocationId === undefined
        ? 0
        : (getTravelTime(previousLocationId, location.locationId) ?? 16);
    const cleaningStart =
      assignment.startMinute ??
      (previousLocationId === undefined ? WORKDAY_START_MINUTE : previousEnd + estimate);
    const travelMinutes =
      previousLocationId === undefined
        ? 0
        : assignment.startMinute === undefined
          ? estimate
          : Math.max(0, cleaningStart - previousEnd);

    positioned.push({
      assignment,
      location,
      travelMinutes,
      cleaningStart,
    });
    previousEnd = cleaningStart + location.duration;
    previousLocationId = location.locationId;
  }

  return positioned;
}

export function resolveNonOverlappingPlacement(
  desiredStart: number,
  duration: number,
  otherJobs: PositionedJob[],
): { startMinute: number; shiftedStarts: Map<string, number> } | null {
  const end = desiredStart + duration;
  const jobs = [...otherJobs].sort((left, right) => left.cleaningStart - right.cleaningStart);
  const conflicts = jobs.filter(
    (job) => desiredStart < job.cleaningStart + job.location.duration && end > job.cleaningStart,
  );
  const draggedCenter = desiredStart + duration / 2;
  const findGapPair = (minute: number) => {
    if (
      jobs.some(
        (job) =>
          minute > job.cleaningStart &&
          minute < job.cleaningStart + job.location.duration,
      )
    ) {
      return undefined;
    }

    const precedingJob = jobs
      .filter((job) => job.cleaningStart + job.location.duration <= minute)
      .at(-1);
    const followingIndex = jobs.findIndex((job) => job.cleaningStart >= minute);
    const followingJob = followingIndex >= 0 ? jobs[followingIndex] : undefined;
    return precedingJob && followingJob
      ? { precedingJob, followingIndex, followingJob }
      : undefined;
  };
  const taskUnderCenterIndex = jobs.findIndex(
    (job) =>
      draggedCenter >= job.cleaningStart &&
      draggedCenter < job.cleaningStart + job.location.duration,
  );
  const taskUnderCenter = jobs[taskUnderCenterIndex];
  const precedingJob =
    taskUnderCenterIndex > 0 ? jobs[taskUnderCenterIndex - 1] : undefined;
  const gapPair =
    findGapPair(draggedCenter) ??
    (precedingJob &&
    taskUnderCenter &&
    draggedCenter <
      taskUnderCenter.cleaningStart + taskUnderCenter.location.duration / 2
      ? {
          precedingJob,
          followingIndex: taskUnderCenterIndex,
          followingJob: taskUnderCenter,
        }
      : undefined);
  if (
    gapPair &&
    duration >
      gapPair.followingJob.cleaningStart -
        gapPair.precedingJob.cleaningStart -
        gapPair.precedingJob.location.duration
  ) {
    const startMinute =
      gapPair.precedingJob.cleaningStart + gapPair.precedingJob.location.duration;
    if (startMinute > DRAG_LATEST_START_MINUTE) return null;

    const shift = startMinute + duration - gapPair.followingJob.cleaningStart;
    const shiftedStarts = new Map<string, number>();
    for (const job of jobs.slice(gapPair.followingIndex)) {
      shiftedStarts.set(job.assignment.locationId, job.cleaningStart + shift);
    }
    return { startMinute, shiftedStarts };
  }

  if (conflicts.length === 0) {
    return { startMinute: desiredStart, shiftedStarts: new Map() };
  }

  const thresholdJob = [...conflicts].sort(
    (left, right) =>
      Math.abs(left.cleaningStart + left.location.duration / 2 - draggedCenter) -
      Math.abs(right.cleaningStart + right.location.duration / 2 - draggedCenter),
  )[0];
  if (!thresholdJob) return null;

  const thresholdIndex = jobs.indexOf(thresholdJob);
  const shiftedStarts = new Map<string, number>();
  const moveBefore =
    draggedCenter < thresholdJob.cleaningStart + thresholdJob.location.duration / 2;

  if (moveBefore) {
    const beforeStart = thresholdJob.cleaningStart - duration;
    const previousJob = jobs[thresholdIndex - 1];
    if (
      beforeStart >= DRAG_START_MINUTE &&
      (!previousJob ||
        previousJob.cleaningStart + previousJob.location.duration <= beforeStart)
    ) {
      return { startMinute: beforeStart, shiftedStarts };
    }

    const firstJob = jobs[0];
    if (firstJob) {
      const shift = Math.max(0, DRAG_START_MINUTE + duration - firstJob.cleaningStart);
      for (const job of jobs) {
        shiftedStarts.set(job.assignment.locationId, job.cleaningStart + shift);
      }
    }
    return { startMinute: DRAG_START_MINUTE, shiftedStarts };
  }

  const draggedStart = thresholdJob.cleaningStart + thresholdJob.location.duration;
  if (draggedStart > DRAG_LATEST_START_MINUTE) return null;
  const followingJobs = jobs.slice(thresholdIndex + 1);
  const firstFollowingJob = followingJobs[0];
  if (firstFollowingJob) {
    const shift = Math.max(
      0,
      draggedStart + duration - firstFollowingJob.cleaningStart,
    );
    if (shift > 0) {
      for (const job of followingJobs) {
        shiftedStarts.set(job.assignment.locationId, job.cleaningStart + shift);
      }
    }
  }
  return { startMinute: draggedStart, shiftedStarts };
}

export function appendScheduleAssignment(
  assignments: Assignment[],
  assignment: Assignment,
): Assignment[] {
  return [...assignments, assignment];
}

export function materializeScheduleStarts(
  assignments: Assignment[],
  layoutFor: (jobs: Assignment[]) => PositionedJob[],
): Assignment[] {
  const materialized = assignments.map((assignment) => ({ ...assignment }));
  const employeeIds = new Set(assignments.map((assignment) => assignment.employeeId));
  for (const employeeId of employeeIds) {
    for (const job of layoutFor(
      assignments.filter((assignment) => assignment.employeeId === employeeId),
    )) {
      const index = materialized.findIndex(
        (assignment) => assignment.locationId === job.assignment.locationId,
      );
      if (index >= 0) {
        materialized[index] = { ...materialized[index]!, startMinute: job.cleaningStart };
      }
    }
  }
  return materialized;
}

export function moveScheduleAssignment(
  assignments: Assignment[],
  locationId: string,
  employeeId: string,
  desiredStart: number,
  layoutFor: (jobs: Assignment[]) => PositionedJob[],
): Assignment[] | null {
  const positions = new Map<string, PositionedJob>();
  const employeeIds = new Set(assignments.map((assignment) => assignment.employeeId));
  for (const currentEmployeeId of employeeIds) {
    for (const job of layoutFor(
      assignments.filter((assignment) => assignment.employeeId === currentEmployeeId),
    )) {
      positions.set(job.assignment.locationId, job);
    }
  }
  const movedPosition = positions.get(locationId);
  if (!movedPosition) return null;

  const materialized = assignments.map((assignment) => ({
    ...assignment,
    startMinute: positions.get(assignment.locationId)?.cleaningStart ?? assignment.startMinute,
  }));
  const moved = materialized.find((assignment) => assignment.locationId === locationId);
  if (!moved) return null;

  const remaining = materialized.filter((assignment) => assignment.locationId !== locationId);
  const targetRow = remaining.filter((assignment) => assignment.employeeId === employeeId);
  const targetJobs = layoutFor(targetRow);
  const placement = resolveNonOverlappingPlacement(
    desiredStart,
    movedPosition.location.duration,
    targetJobs,
  );
  if (!placement) return null;
  const { startMinute, shiftedStarts } = placement;

  const orderedTargetRow = [
    ...targetRow.map((assignment) => ({
      ...assignment,
      startMinute: shiftedStarts.get(assignment.locationId) ?? assignment.startMinute,
    })),
    { ...moved, employeeId, startMinute },
  ]
    .map((assignment, index) => ({ assignment, index }))
    .sort(
      (left, right) =>
        (left.assignment.startMinute ?? 0) - (right.assignment.startMinute ?? 0) ||
        left.index - right.index,
    )
    .map(({ assignment }) => assignment);

  const firstTargetIndex = remaining.findIndex(
    (assignment) => assignment.employeeId === employeeId,
  );
  const targetGlobalIndex =
    firstTargetIndex < 0
      ? remaining.length
      : remaining
          .slice(0, firstTargetIndex)
          .filter((assignment) => assignment.employeeId !== employeeId).length;
  const otherAssignments = remaining.filter((assignment) => assignment.employeeId !== employeeId);
  otherAssignments.splice(targetGlobalIndex, 0, ...orderedTargetRow);
  return otherAssignments;
}

export function hasSchedulePlacementChanged(
  before: Assignment[],
  after: Assignment[],
  layoutFor: (jobs: Assignment[]) => PositionedJob[],
): boolean {
  const employeeIds = new Set([
    ...before.map((assignment) => assignment.employeeId),
    ...after.map((assignment) => assignment.employeeId),
  ]);
  for (const employeeId of employeeIds) {
    const previous = layoutFor(before.filter((assignment) => assignment.employeeId === employeeId));
    const next = layoutFor(after.filter((assignment) => assignment.employeeId === employeeId));
    if (
      previous.length !== next.length ||
      previous.some(
        (job, index) =>
          job.assignment.locationId !== next[index]?.assignment.locationId ||
          job.cleaningStart !== next[index]?.cleaningStart,
      )
    ) {
      return true;
    }
  }
  return false;
}
