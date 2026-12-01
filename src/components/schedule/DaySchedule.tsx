import {
  useEffect,
  useRef,
  useState,
  type RefObject,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Employee, Location } from "../../mock-data/types";
import { employees } from "../../mock-data/employees";
import { formatDuration } from "../../utils/formatDuration";
import EmployeeScheduleRow from "./EmployeeScheduleRow";
import type { Assignment, EmployeeGroup, PositionedJob } from "./types";

interface DayScheduleProps {
  scheduleRef: RefObject<HTMLElement | null>;
  isAssigning: boolean;
  assignmentLocation: Location | undefined;
  assignmentLocationId: string | null;
  onCancelAssignment: () => void;
  onConfirmAssignment: (employeeId: string) => void;
  assignments: Assignment[];
  dragPreview: Assignment[] | null;
  onDragPreview: (value: Assignment[] | null) => void;
  onCommitReorder: (value: Assignment[]) => void;
  locationsById: Map<string, Location>;
  onAssignExisting: (locationId: string, employeeId: string) => void;
  onRemoveJob: (locationId: string) => void;
  employeeGroups: EmployeeGroup[];
  isAvailableToday: (employee: Employee) => boolean;
  previewEmployeeId: string | null;
  onPreviewEmployee: (employeeId: string) => void;
  layoutFor: (employeeId: string, jobs: Assignment[]) => PositionedJob[];
}

/**
 * Renders the selected day's employee timetable, including confirmed assignments
 * and the temporary preview used while adding a location.
 */
export default function DaySchedule({
  scheduleRef,
  isAssigning,
  assignmentLocation,
  assignmentLocationId,
  onCancelAssignment,
  onConfirmAssignment,
  assignments,
  dragPreview,
  onDragPreview,
  onCommitReorder,
  locationsById,
  onAssignExisting,
  onRemoveJob,
  employeeGroups,
  isAvailableToday,
  previewEmployeeId,
  onPreviewEmployee,
  layoutFor,
}: DayScheduleProps) {
  const active = useRef<{
    id: string;
    pointerId: number;
    x: number;
    y: number;
    startX: number;
    startY: number;
    started: boolean;
    sourceRect: DOMRect;
    sourceEmployee: string;
    overlay: HTMLDivElement;
    pointerOffsetX: number;
    pointerOffsetY: number;
    snapshot: Map<string, { left: number; width: number }[]>;
  } | null>(null);
  const timelines = useRef(new Map<string, HTMLDivElement>());
  const scrollBox = useRef<HTMLDivElement>(null);
  const [dragStatus, setDragStatus] = useState("");
  const [dropTarget, setDropTarget] = useState<{ employeeId: string; index: number } | null>(null);
  const raf = useRef(0);
  const assignmentsRef = useRef(assignments);
  assignmentsRef.current = assignments;
  const previewRef = useRef(dragPreview);
  previewRef.current = dragPreview;
  const targetRef = useRef(dropTarget);
  targetRef.current = dropTarget;
  const callbacks = useRef({ onDragPreview, onCommitReorder });
  callbacks.current = { onDragPreview, onCommitReorder };

  const updateAt = (x: number, y: number) => {
    const drag = active.current;
    if (!drag?.started) return;
    const element = document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>("[data-timeline-employee]");
    const employeeId = element?.dataset.timelineEmployee;
    const timeline = employeeId ? timelines.current.get(employeeId) : undefined;
    if (!employeeId || !timeline || element?.dataset.available !== "true") {
      const needsReset =
        targetRef.current !== null || previewRef.current?.some((item) => item.locationId === drag.id);
      if (!needsReset) return;
      targetRef.current = null;
      setDropTarget(null);
      const sourceOnly = assignmentsRef.current.filter((item) => item.locationId !== drag.id);
      previewRef.current = sourceOnly;
      callbacks.current.onDragPreview(sourceOnly);
      setDragStatus(
        element?.dataset.available === "false"
          ? "Työntekijä ei ole käytettävissä. Tehtävää ei voi pudottaa tähän."
          : "Kohdetta ei valittu",
      );
      return;
    }
    const rect = timeline.getBoundingClientRect();
    const contentX = x - rect.left + timeline.scrollLeft;
    const employeeJobs = assignmentsRef.current.filter(
      (item) => item.employeeId === employeeId && item.locationId !== drag.id,
    );
    const slots = drag.snapshot.get(employeeId) ?? [];
    const index = slots.findIndex((slot) => contentX < slot.left + slot.width / 2);
    const insertion = index < 0 ? employeeJobs.length : Math.min(index, employeeJobs.length);
    if (targetRef.current?.employeeId === employeeId && targetRef.current.index === insertion)
      return;
    const remaining = assignmentsRef.current.filter((item) => item.locationId !== drag.id);
    const targetAssignment = employeeJobs[insertion];
    const targetIndex = targetAssignment
      ? remaining.findIndex((item) => item.locationId === targetAssignment.locationId)
      : remaining.reduce(
          (n, item, i) => (item.employeeId === employeeId ? i + 1 : n),
          remaining.length,
        );
    remaining.splice(targetIndex, 0, { locationId: drag.id, employeeId });
    previewRef.current = remaining;
    callbacks.current.onDragPreview(remaining);
    setDropTarget({ employeeId, index: insertion });
    targetRef.current = { employeeId, index: insertion };
    setDragStatus(
      `Kohde: ${employees.find((employee) => employee.id === employeeId)?.name}, paikka ${insertion + 1}`,
    );
  };

  const runAutoScroll = () => {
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
    raf.current = requestAnimationFrame(runAutoScroll);
  };

  const cancelDrag = (animate: boolean) => {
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
    callbacks.current.onDragPreview(null);
    setDropTarget(null);
    setDragStatus("Siirto peruutettu");
  };

  const finishDrag = (valid: boolean) => {
    const drag = active.current;
    if (!drag) return;
    const next = previewRef.current;
    if (valid && drag.started && next && next.some((item) => item.locationId === drag.id)) {
      const original = assignmentsRef.current;
      if (JSON.stringify(original) !== JSON.stringify(next))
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
    callbacks.current.onDragPreview(null);
    setDropTarget(null);
  };

  useEffect(() => {
    const move = (event: PointerEvent) => {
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
        setDragStatus("Tehtävä nostettu. Siirrä työntekijän riville.");
        const sourceOnly = assignmentsRef.current.filter((item) => item.locationId !== drag.id);
        previewRef.current = sourceOnly;
        callbacks.current.onDragPreview(sourceOnly);
      }
      if (drag.started) {
        drag.overlay.style.transform = `translate(${event.clientX - drag.pointerOffsetX}px, ${event.clientY - drag.pointerOffsetY}px)`;
        updateAt(event.clientX, event.clientY);
        if (!raf.current) raf.current = requestAnimationFrame(runAutoScroll);
      }
    };
    const up = (event: PointerEvent) => {
      if (active.current?.pointerId === event.pointerId) {
        updateAt(event.clientX, event.clientY);
        const target = document
          .elementFromPoint(event.clientX, event.clientY)
          ?.closest<HTMLElement>("[data-timeline-employee]");
        finishDrag(target?.dataset.available === "true");
      }
    };
    const cancel = () => cancelDrag(true);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && active.current) {
        event.preventDefault();
        cancelDrag(true);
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
      cancelDrag(false);
    };
  }, []);

  const beginDrag = (
    event: ReactPointerEvent<HTMLElement>,
    position: PositionedJob,
    employeeId: string,
  ) => {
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
    const snapshot = new Map<string, { left: number; width: number }[]>();
    for (const [id, timeline] of timelines.current) {
      const assignmentsForRow = assignments.filter(
        (item) => item.employeeId === id && item.locationId !== position.assignment.locationId,
      );
      const positioned = layoutFor(id, assignmentsForRow);
      const width = timeline.clientWidth;
      snapshot.set(
        id,
        positioned.map((job) => ({
          left: ((job.cleaningStart - 420) / 660) * width,
          width: Math.max((job.location.duration / 660) * width, 52),
        })),
      );
    }
    active.current = {
      id: position.assignment.locationId,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      started: false,
      sourceRect: rect,
      sourceEmployee: employeeId,
      overlay,
      pointerOffsetX: event.clientX - rect.left,
      pointerOffsetY: event.clientY - rect.top,
      snapshot,
    };
    event.preventDefault();
  };
  return (
    <section
      className={`relative mt-8.75 scroll-mt-22 rounded-lg bg-white ${isAssigning ? "z-2 shadow-[0_0_0_8px_#fff,0_12px_38px_#14295b18]" : ""}`}
      ref={scheduleRef}
    >
      <div
        className={`mb-4.25 flex items-center justify-between max-[720px]:block ${isAssigning ? "mb-3" : ""}`}
      >
        <div className="min-w-0 flex-1">
          <span className="mb-1 block text-[11px] font-bold tracking-[.14em] text-[#5e6b85]">
            TYÖVUOROT
          </span>
          <h2 className="m-0 [font:Manrope,DM_Sans,sans-serif] text-[18px] font-bold tracking-[-.04em] text-[#111d3c]">
            Päivän työvuorosuunnittelu
          </h2>
          {isAssigning && assignmentLocation ? (
            <div
              className="mt-2.5 flex w-fit max-w-full flex-wrap items-center justify-start gap-2 rounded-md border border-[#aeb6c3] bg-[#e5e8ed] px-3 py-2.5 text-[12px] font-medium text-[#263246] shadow-[0_2px_8px_#14295b12]"
              role="status"
            >
              <span>
                Valitse työntekijä kohteelle <strong>{assignmentLocation.address}</strong> (
                {formatDuration(assignmentLocation.duration)}). Vie osoitin riville
                esikatsellaksesi.
              </span>
              <button
                className="shrink-0 rounded border border-[#aeb9ca] bg-white px-1.75 py-1 text-[11px] font-bold text-[#263957] shadow-sm hover:bg-[#f4f6fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456ba8]"
                onClick={onCancelAssignment}
              >
                Peruuta lisäys
              </button>
            </div>
          ) : (
            <p className="mt-1.75 text-[13px] text-[#596780]">
              Lisää kohteita päivän kulkuun ja osoita ne työntekijöille.
            </p>
          )}
        </div>
        <div className="flex gap-3.75 text-[11px] text-[#56637b] max-[1050px]:gap-2 max-[720px]:mt-3">
          <span className="flex items-center gap-1.25">
            <i className="h-2 w-2.75 rounded-xs bg-[#dce5f5]" /> Vakiokohde
          </span>
          <span className="flex items-center gap-1.25">
            <i className="h-2 w-2.75 rounded-xs border border-[#e7d596] bg-[#fbf2d9]" />{" "}
            Kertaluonteinen
          </span>
          <span className="flex items-center gap-1.25">
            <i className="h-2 w-2.75 rounded-xs border border-[#ccd5e5] bg-[repeating-linear-gradient(135deg,#fff,#fff_2px,#bdc8dc_2px,#bdc8dc_4px)]" />{" "}
            Siirtymä
          </span>
        </div>
      </div>
      {!isAssigning && assignments.some((a) => !a.employeeId) && (
        <div className="-mt-1 mb-3 flex flex-wrap items-center gap-2.5 rounded-md border border-[#e8ecf2] bg-[#fbfcfe] px-2.5 py-2 text-[11px] text-[#53617a]">
          <span>Osoita työntekijälle:</span>
          {assignments
            .filter((a) => !a.employeeId)
            .map((a) => (
              <label className="flex items-center gap-1.5 text-[#485571]" key={a.locationId}>
                {locationsById.get(a.locationId)?.address}
                <select
                  className="rounded border border-[#e0e5ee] bg-white px-1.5 py-1 text-[11px] text-[#455372]"
                  aria-label={`Valitse työntekijä kohteelle ${locationsById.get(a.locationId)?.address}`}
                  value=""
                  onChange={(e) => onAssignExisting(a.locationId, e.target.value)}
                >
                  <option value="" disabled>
                    Valitse työntekijä
                  </option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
                <button
                  className="rounded border border-[#e0e5ee] bg-white px-1.5 py-1 text-[11px] text-[#9a6565]"
                  onClick={() => onRemoveJob(a.locationId)}
                >
                  Poista
                </button>
              </label>
            ))}
        </div>
      )}
      <div className="overflow-x-auto" ref={scrollBox}>
        <div className="min-w-200 max-[720px]:min-w-185">
          <div className="grid h-4 grid-cols-[174px_1fr] max-[720px]:grid-cols-[145px_1fr]">
            <div />
            <div className="relative text-[9px] font-semibold text-[#66748c]">
              <span className="absolute top-0 left-[9.09%] -translate-x-1/2 whitespace-nowrap">
                Työaika alkaa aikaisintaan
              </span>
              <span className="absolute top-0 left-[90.91%] -translate-x-1/2 whitespace-nowrap">
                Työaika päättyy viimeistään
              </span>
            </div>
          </div>
          <div className="relative rounded-lg border border-[#e8ecf2] bg-white">
            <div className="grid grid-cols-[174px_1fr] max-[720px]:grid-cols-[145px_1fr]">
              <div className="flex h-9.75 items-center border-r border-b border-[#e9edf3] bg-[#e9edf6] pl-3.25 text-[11px] font-bold text-[#5a6780]">
                Työntekijä
              </div>
              <div className="relative h-9.75 border-b border-[#e9edf3] bg-[#e9edf6]">
                {Array.from({ length: 12 }, (_, i) => (
                  <span
                    className={`absolute bottom-2 text-[11px] text-[#5a6780] ${i === 0 ? "translate-x-0 pl-1" : i === 11 ? "-translate-x-full pr-1" : "-translate-x-1/2"}`}
                    key={i}
                    style={{ left: `${(i / 11) * 100}%` }}
                  >{`${String(7 + i).padStart(2, "0")}:00`}</span>
                ))}
              </div>
              {employeeGroups.flatMap((group) => [
                <div
                  className={`col-span-2 grid h-7 grid-cols-[174px_1fr] bg-[#f1f3f6] max-[720px]:grid-cols-[145px_1fr] ${group.id === "full-time" ? "border-t-4 border-white" : ""}`}
                  key={`group-${group.id}`}
                >
                  <div className="relative z-1 flex items-center whitespace-nowrap border-b border-[#e9edf3] pl-3.25 text-[10px] font-bold text-[#5a6780]">
                    {group.label}
                  </div>
                  <div className="border-b border-[#e9edf3]" />
                </div>,
                ...group.employees.map((employee) => {
                  const employeeIsAvailable = isAvailableToday(employee);
                  const sourceAssignments = dragPreview ?? assignments;
                  const employeeJobs = sourceAssignments.filter(
                    (item) => item.employeeId === employee.id,
                  );
                  const isPreviewEmployee =
                    isAssigning && employeeIsAvailable && previewEmployeeId === employee.id && assignmentLocation;
                  const displayedJobs = layoutFor(
                    employee.id,
                    isPreviewEmployee && assignmentLocationId
                      ? [
                          ...employeeJobs,
                          { locationId: assignmentLocationId, employeeId: employee.id },
                        ]
                      : employeeJobs,
                  );
                  return (
                    <EmployeeScheduleRow
                      key={employee.id}
                      employee={employee}
                      employeeIsAvailable={employeeIsAvailable}
                      isAssigning={isAssigning}
                      isPreviewEmployee={Boolean(isPreviewEmployee)}
                      displayedJobs={displayedJobs}
                      onPreview={onPreviewEmployee}
                      onConfirmAssignment={onConfirmAssignment}
                      onRemoveJob={onRemoveJob}
                      onTaskPointerDown={(event, position) =>
                        beginDrag(event, position, employee.id)
                      }
                      onTaskKeyDown={(event, position) => {
                        if (
                          isAssigning ||
                          !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
                        )
                          return;
                        event.preventDefault();
                        const taskIndex = assignments
                          .filter((item) => item.employeeId === employee.id)
                          .findIndex((item) => item.locationId === position.assignment.locationId);
                        const rows = employeeGroups
                          .flatMap((group) => group.employees)
                          .filter(isAvailableToday);
                        let destination = employee.id;
                        let insertion = taskIndex;
                        if (event.key === "ArrowLeft") insertion = Math.max(0, taskIndex - 1);
                        if (event.key === "ArrowRight") insertion = taskIndex + 1;
                        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                          const current = rows.findIndex((person) => person.id === employee.id);
                          if (rows.length === 0) return;
                          destination =
                            rows[
                              Math.max(
                                0,
                                Math.min(
                                  rows.length - 1,
                                  current + (event.key === "ArrowUp" ? -1 : 1),
                                ),
                              )
                            ].id;
                        }
                        const without = assignments.filter(
                          (item) => item.locationId !== position.assignment.locationId,
                        );
                        const employeeAssignments = without.filter(
                          (item) => item.employeeId === destination,
                        );
                        const targetIndex =
                          event.key === "ArrowUp" || event.key === "ArrowDown"
                            ? employeeAssignments.length
                            : Math.max(0, Math.min(employeeAssignments.length, insertion));
                        const targetAssignment = employeeAssignments[targetIndex];
                        const at = targetAssignment
                          ? without.findIndex(
                              (item) => item.locationId === targetAssignment.locationId,
                            )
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
                      }}
                      dropTarget={dropTarget?.employeeId === employee.id ? dropTarget.index : null}
                      timelineRef={(node) => {
                        if (node) timelines.current.set(employee.id, node);
                        else timelines.current.delete(employee.id);
                      }}
                      available={employeeIsAvailable}
                    />
                  );
                }),
              ])}
            </div>
          </div>
        </div>
      </div>
      <div className="sr-only" role="status" aria-live="polite">
        {dragStatus}
      </div>
    </section>
  );
}
