import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Employee } from "../../mock-data/types";
import { employees } from "../../mock-data/employees";
import type { Assignment, EmployeeGroup, PositionedJob } from "./types";
import {
  hasSchedulePlacementChanged,
  materializeScheduleStarts,
  moveScheduleAssignment,
  snapTimelineStart,
} from "./scheduleModel";

interface UseScheduleReorderingProps {
  assignments: Assignment[];
  isAssigning: boolean;
  employeeGroups: EmployeeGroup[];
  isAvailableToday: (employee: Employee) => boolean;
  layoutFor: (jobs: Assignment[]) => PositionedJob[];
  onCommitReorder: (assignments: Assignment[]) => void;
}

/**
 * Handles moving cleaning tasks between employees and changing their order in the daily timetable.
 */
export default function useScheduleReordering({
  assignments,
  isAssigning,
  employeeGroups,
  isAvailableToday,
  layoutFor,
  onCommitReorder,
}: UseScheduleReorderingProps) {
  const active = useRef<{
    id: string;
    pointerId: number;
    x: number;
    y: number;
    startX: number;
    startY: number;
    started: boolean;
    sourceRect: DOMRect;
    overlay: HTMLDivElement;
    pointerOffsetX: number;
    pointerOffsetY: number;
  } | null>(null);
  const timelines = useRef(new Map<string, HTMLDivElement>());
  const scrollBox = useRef<HTMLDivElement>(null);
  const layoutRef = useRef(layoutFor);
  const [dragPreview, setDragPreview] = useState<Assignment[] | null>(null);
  const [dragStatus, setDragStatus] = useState("");
  const [dropTarget, setDropTarget] = useState<{
    employeeId: string;
    startMinute: number;
    desiredStartMinute: number;
  } | null>(null);
  const raf = useRef(0);
  const assignmentsRef = useRef(assignments);
  const previewRef = useRef(dragPreview);
  const targetRef = useRef(dropTarget);
  const callbacks = useRef({ onCommitReorder });

  useLayoutEffect(() => {
    assignmentsRef.current = assignments;
    previewRef.current = dragPreview;
    targetRef.current = dropTarget;
    callbacks.current = { onCommitReorder };
    layoutRef.current = layoutFor;
  }, [assignments, dragPreview, dropTarget, layoutFor, onCommitReorder]);

  const updateAt = useCallback(
    (x: number, y: number) => {
      const drag = active.current;
      if (!drag?.started) return;
      const element = document
        .elementFromPoint(x, y)
        ?.closest<HTMLElement>("[data-timeline-employee]");
      let employeeId = element?.dataset.timelineEmployee;
      let timeline = employeeId ? timelines.current.get(employeeId) : undefined;
      if (!timeline) {
        for (const [id, candidate] of timelines.current) {
          const rect = candidate.getBoundingClientRect();
          if (y >= rect.top && y <= rect.bottom) {
            employeeId = id;
            timeline = candidate;
            break;
          }
        }
      }
      if (!employeeId || !timeline || timeline.dataset.available !== "true") {
        const needsReset =
          targetRef.current !== null ||
          previewRef.current?.some((item) => item.locationId === drag.id);
        if (!needsReset) return;
        targetRef.current = null;
        setDropTarget(null);
        const sourceOnly = materializeScheduleStarts(
          assignmentsRef.current,
          layoutRef.current,
        ).filter((item) => item.locationId !== drag.id);
        previewRef.current = sourceOnly;
        setDragPreview(sourceOnly);
        setDragStatus(
          timeline?.dataset.available === "false"
            ? "Työntekijä ei ole käytettävissä. Tehtävää ei voi pudottaa tähän."
            : "Kohdetta ei valittu",
        );
        return;
      }
      const rect = timeline.getBoundingClientRect();
      const startMinute = snapTimelineStart(
        x,
        rect.left,
        timeline.clientWidth,
        drag.pointerOffsetX,
      );
      if (
        targetRef.current?.employeeId === employeeId &&
        targetRef.current.desiredStartMinute === startMinute
      )
        return;
      const next = moveScheduleAssignment(
        assignmentsRef.current,
        drag.id,
        employeeId,
        startMinute,
        layoutFor,
      );
      if (!next) {
        if (!previewRef.current?.some((item) => item.locationId === drag.id)) {
          previewRef.current = assignmentsRef.current;
          setDragPreview(assignmentsRef.current);
          setDropTarget(null);
          targetRef.current = null;
        }
        setDragStatus("Tähän ei mahdu tehtävää ilman päällekkäisyyttä.");
        return;
      }
      const positioned = next.find((item) => item.locationId === drag.id);
      const placedStartMinute = positioned?.startMinute ?? startMinute;
      previewRef.current = next;
      setDragPreview(next);
      setDropTarget({
        employeeId,
        startMinute: placedStartMinute,
        desiredStartMinute: startMinute,
      });
      targetRef.current = {
        employeeId,
        startMinute: placedStartMinute,
        desiredStartMinute: startMinute,
      };
      const time = `${String(Math.floor(placedStartMinute / 60)).padStart(2, "0")}:${String(placedStartMinute % 60).padStart(2, "0")}`;
      setDragStatus(
        `Kohde: ${employees.find((employee) => employee.id === employeeId)?.name}, klo ${time}`,
      );
    },
    [layoutFor],
  );

  const runAutoScroll = useCallback(
    function runAutoScrollFrame() {
      const drag = active.current;
      if (!drag?.started) {
        raf.current = 0;
        return;
      }
      const edge = 72;
      if (drag.y < edge)
        window.scrollBy({ top: -Math.ceil(((edge - drag.y) / edge) * 18), behavior: "instant" });
      else if (drag.y > window.innerHeight - edge)
        window.scrollBy({
          top: Math.ceil(((drag.y - (window.innerHeight - edge)) / edge) * 18),
          behavior: "instant",
        });
      const viewport = scrollBox.current;
      if (viewport) {
        const rect = viewport.getBoundingClientRect();
        const horizontalEdge = 56;
        if (drag.x < rect.left + horizontalEdge)
          viewport.scrollLeft -= Math.ceil(
            ((rect.left + horizontalEdge - drag.x) / horizontalEdge) * 14,
          );
        else if (drag.x > rect.right - horizontalEdge)
          viewport.scrollLeft += Math.ceil(
            ((drag.x - (rect.right - horizontalEdge)) / horizontalEdge) * 14,
          );
      }
      updateAt(drag.x, drag.y);
      raf.current = requestAnimationFrame(runAutoScrollFrame);
    },
    [updateAt],
  );

  const cancelDrag = useCallback((animate: boolean) => {
    const drag = active.current;
    if (!drag) return;
    active.current = null;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    if (animate && drag.started) {
      const rect = drag.overlay.getBoundingClientRect();
      drag.overlay.animate(
        [
          { transform: `translate(${rect.left}px, ${rect.top}px)` },
          { transform: `translate(${drag.sourceRect.left}px, ${drag.sourceRect.top}px)` },
        ],
        {
          duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220,
          easing: "cubic-bezier(.2,.8,.2,1)",
        },
      ).onfinish = () => drag.overlay.remove();
      drag.overlay.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
    } else drag.overlay.remove();
    previewRef.current = null;
    setDragPreview(null);
    setDropTarget(null);
    setDragStatus("Siirto peruutettu");
  }, []);

  const finishDrag = useCallback((valid: boolean) => {
    const drag = active.current;
    if (!drag) return;
    const next = previewRef.current;
    if (valid && drag.started && next && next.some((item) => item.locationId === drag.id)) {
      const original = assignmentsRef.current;
      if (hasSchedulePlacementChanged(original, next, layoutRef.current))
        callbacks.current.onCommitReorder(next);
      drag.overlay.remove();
      setDragStatus("Tehtävä siirretty");
    } else if (drag.started) {
      const rect = drag.overlay.getBoundingClientRect();
      drag.overlay.animate(
        [
          { transform: `translate(${rect.left}px, ${rect.top}px)` },
          { transform: `translate(${drag.sourceRect.left}px, ${drag.sourceRect.top}px)` },
        ],
        {
          duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220,
          easing: "cubic-bezier(.2,.8,.2,1)",
        },
      ).onfinish = () => drag.overlay.remove();
      drag.overlay.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
      setDragStatus("Siirto peruutettu");
    } else drag.overlay.remove();
    active.current = null;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    previewRef.current = null;
    setDragPreview(null);
    setDropTarget(null);
  }, []);

  const actions = useRef({ updateAt, runAutoScroll, cancelDrag, finishDrag });
  useLayoutEffect(() => {
    actions.current = { updateAt, runAutoScroll, cancelDrag, finishDrag };
  }, [updateAt, runAutoScroll, cancelDrag, finishDrag]);

  useEffect(() => {
    const move = (event: globalThis.PointerEvent) => {
      const drag = active.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      drag.x = event.clientX;
      drag.y = event.clientY;
      if (
        !drag.started &&
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) >=
          (event.pointerType === "touch" ? 10 : 5)
      ) {
        drag.started = true;
        drag.overlay.style.display = "block";
        setDragStatus("Tehtävä nostettu. Siirrä sitä aikajanalla tai toiselle työntekijälle.");
        const sourceOnly = materializeScheduleStarts(
          assignmentsRef.current,
          layoutRef.current,
        ).filter((item) => item.locationId !== drag.id);
        previewRef.current = sourceOnly;
        setDragPreview(sourceOnly);
      }
      if (drag.started) {
        drag.overlay.style.transform = `translate(${event.clientX - drag.pointerOffsetX}px, ${event.clientY - drag.pointerOffsetY}px)`;
        actions.current.updateAt(event.clientX, event.clientY);
        if (!raf.current) raf.current = requestAnimationFrame(actions.current.runAutoScroll);
      }
    };
    const up = (event: globalThis.PointerEvent) => {
      if (active.current?.pointerId === event.pointerId) {
        actions.current.updateAt(event.clientX, event.clientY);
        let target = document
          .elementFromPoint(event.clientX, event.clientY)
          ?.closest<HTMLElement>("[data-timeline-employee]");
        if (!target) {
          for (const timeline of timelines.current.values()) {
            const rect = timeline.getBoundingClientRect();
            if (event.clientY >= rect.top && event.clientY <= rect.bottom) {
              target = timeline;
              break;
            }
          }
        }
        actions.current.finishDrag(target?.dataset.available === "true");
      }
    };
    const cancel = () => actions.current.cancelDrag(true);
    const key = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && active.current) {
        event.preventDefault();
        actions.current.cancelDrag(true);
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("keydown", key);
      actions.current.cancelDrag(false);
    };
  }, []);

  const onTaskPointerDown = (event: PointerEvent<HTMLElement>, position: PositionedJob) => {
    if (isAssigning || event.button !== 0 || (event.target as HTMLElement).closest("button"))
      return;
    const block = event.currentTarget;
    const rect = block.getBoundingClientRect();
    const overlay = block.cloneNode(true) as HTMLDivElement;
    Object.assign(overlay.style, {
      position: "fixed",
      left: "0",
      top: "0",
      zIndex: "10000",
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      margin: "0",
      pointerEvents: "none",
      display: "none",
      transform: `translate(${rect.left}px, ${rect.top}px)`,
      boxShadow: "0 12px 30px #17213c35",
      opacity: ".94",
    });
    document.body.append(overlay);
    active.current = {
      id: position.assignment.locationId,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      started: false,
      sourceRect: rect,
      overlay,
      pointerOffsetX: event.clientX - rect.left,
      pointerOffsetY: event.clientY - rect.top,
    };
    event.preventDefault();
  };

  const onTaskKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    position: PositionedJob,
    employeeId: string,
  ) => {
    if (isAssigning || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
      return;
    event.preventDefault();
    const taskIndex = assignments
      .filter((item) => item.employeeId === employeeId)
      .findIndex((item) => item.locationId === position.assignment.locationId);
    const rows = employeeGroups.flatMap((group) => group.employees).filter(isAvailableToday);
    let destination = employeeId;
    let insertion = taskIndex;
    if (event.key === "ArrowLeft") insertion = Math.max(0, taskIndex - 1);
    if (event.key === "ArrowRight") insertion = taskIndex + 1;
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      const current = rows.findIndex((person) => person.id === employeeId);
      if (rows.length === 0) return;
      destination =
        rows[Math.max(0, Math.min(rows.length - 1, current + (event.key === "ArrowUp" ? -1 : 1)))]
          .id;
    }
    const without = assignments.filter(
      (item) => item.locationId !== position.assignment.locationId,
    );
    const employeeAssignments = without.filter((item) => item.employeeId === destination);
    const targetIndex =
      event.key === "ArrowUp" || event.key === "ArrowDown"
        ? employeeAssignments.length
        : Math.max(0, Math.min(employeeAssignments.length, insertion));
    const targetAssignment = employeeAssignments[targetIndex];
    const at = targetAssignment
      ? without.findIndex((item) => item.locationId === targetAssignment.locationId)
      : without.reduce(
          (n, item, i) => (item.employeeId === destination ? i + 1 : n),
          without.length,
        );
    const next = [...without];
    next.splice(at, 0, { ...position.assignment, employeeId: destination });
    onCommitReorder(next);
    setDragStatus(
      `Tehtävä siirretty: ${employees.find((person) => person.id === destination)?.name}`,
    );
  };

  const registerTimeline = (employeeId: string, node: HTMLDivElement | null) => {
    if (node) timelines.current.set(employeeId, node);
    else timelines.current.delete(employeeId);
  };

  return {
    dragPreview,
    dragStatus,
    dropTarget,
    scrollBoxRef: scrollBox,
    onTaskPointerDown,
    onTaskKeyDown,
    registerTimeline,
  };
}
