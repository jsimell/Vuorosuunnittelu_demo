import type { Employee } from "../../mock-data/types";
import { formatDuration } from "../../utils/formatDuration";
import type { PositionedJob } from "./types";
import type { PointerEvent, KeyboardEvent, RefCallback } from "react";

interface EmployeeScheduleRowProps {
  employee: Employee;
  employeeIsAvailable: boolean;
  isAssigning: boolean;
  isPreviewEmployee: boolean;
  displayedJobs: PositionedJob[];
  onPreview: (employeeId: string) => void;
  onConfirmAssignment: (employeeId: string) => void;
  onRemoveJob: (locationId: string) => void;
  onTaskPointerDown: (event: PointerEvent<HTMLElement>, position: PositionedJob) => void;
  onTaskKeyDown: (event: KeyboardEvent<HTMLElement>, position: PositionedJob) => void;
  dropTarget: number | null;
  timelineRef: RefCallback<HTMLDivElement>;
  available: boolean;
}

export default function EmployeeScheduleRow({
  employee,
  employeeIsAvailable,
  isAssigning,
  isPreviewEmployee,
  displayedJobs,
  onPreview,
  onConfirmAssignment,
  onRemoveJob,
  onTaskPointerDown,
  onTaskKeyDown,
  dropTarget,
  timelineRef,
  available,
}: EmployeeScheduleRowProps) {
  return (
    <div className="contents">
      <div
        className={`flex h-14.5 items-center gap-2 border-r border-b border-[#e9edf3] px-2.75 text-[11px] whitespace-nowrap text-[#394761] ${employeeIsAvailable ? "" : "bg-[#f5f6f8]"} ${isPreviewEmployee ? "bg-[#eff4fc] text-[#1e3767] shadow-[inset_3px_0_#315b9b]" : ""}`}
        onMouseEnter={() => isAssigning && onPreview(employee.id)}
      >
        <span
          className={`grid h-6.25 w-6.25 shrink-0 place-items-center rounded-full bg-[#e9edf6] text-[8px] font-bold text-[#344c7d] ${isPreviewEmployee ? "bg-[#dbe6f7] text-[#294878]" : ""}`}
        >
          {employee.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
        <span>{employee.name}</span>
      </div>
      <div
        className={`relative h-14.5 border-b border-[#e7ebf1] ${employeeIsAvailable ? "bg-white" : "bg-[#f5f6f8]"} bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(9.0909%-1px),#e9edf3_calc(9.0909%-1px),#e9edf3_9.0909%)] ${dropTarget !== null ? "shadow-[inset_0_0_0_2px_#8ba4cc]" : ""} ${isAssigning ? "cursor-crosshair" : ""}`}
        onMouseEnter={() => isAssigning && onPreview(employee.id)}
        onFocus={() => isAssigning && onPreview(employee.id)}
        ref={timelineRef}
        data-timeline-employee={employee.id}
        data-available={available}
      >
        <i
          className="pointer-events-none absolute bottom-0 top-0 border-l-2 border-dotted border-[#c4cedd]"
          style={{ left: `${100 / 11}%` }}
        />
        <i
          className="pointer-events-none absolute bottom-0 top-0 border-l-2 border-dotted border-[#c4cedd]"
          style={{ left: `${1000 / 11}%` }}
        />
        {displayedJobs.map((position, index) => {
          const preview = Boolean(isPreviewEmployee && index === displayedJobs.length - 1);
          const travelLeft = ((position.cleaningStart - position.travelMinutes - 420) / 660) * 100;
          const cleaningLeft = ((position.cleaningStart - 420) / 660) * 100;
          const width = Math.max((position.location.duration / 660) * 100, 7);
          return (
            <span key={`${position.assignment.locationId}-${preview ? "preview" : "confirmed"}`}>
              {position.travelMinutes > 0 && (
                <i
                  className={`absolute top-5 h-4.25 min-w-0.75 rounded-sm border border-[#e1e5ec] bg-[repeating-linear-gradient(135deg,#fff,#fff_3px,#d8dfeb_3px,#d8dfeb_5px)] ${preview ? "z-2 border-[#7188ac] bg-[repeating-linear-gradient(135deg,#edf3fc,#edf3fc_3px,#7892bb_3px,#7892bb_5px)]" : ""}`}
                  style={{
                    left: `${travelLeft}%`,
                    width: `${(position.travelMinutes / 660) * 100}%`,
                  }}
                  title={`Siirtymä ${position.travelMinutes} min`}
                />
              )}
              {preview ? (
                <span
                  className="absolute top-3 h-8.5 min-w-0"
                  style={{ left: `${cleaningLeft}%`, width: `${width}%` }}
                >
                  <span
                    className={`relative z-1 flex h-8.5 min-w-13 flex-col justify-center gap-0.5 overflow-hidden rounded border border-dashed pl-1.5 pr-4.25 text-left leading-tight shadow-[0_0_0_2px_#fff] ${position.location.kind === "one-time" ? "border-[#9a7a32] bg-[#fff7df] text-[#674f1d]" : "border-[#456ba8] bg-[#f0f5fd] text-[#233b6c]"}`}
                    title={`${position.location.address} · ${position.location.duration} min`}
                  >
                    <b className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] leading-tight">
                      {position.location.address.split(",")[0]}
                    </b>
                    <span
                      className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] leading-tight ${position.location.kind === "one-time" ? "text-[#735c2a]" : "text-[#425f90]"}`}
                    >
                      {formatDuration(position.location.duration)} · esikatselu
                    </span>
                  </span>
                  <button
                    className={`absolute left-[calc(100%+5px)] top-1 z-3 whitespace-nowrap rounded px-2 py-1.25 text-[9px] font-bold text-white shadow-[0_2px_6px_#14295b25] ${position.location.kind === "one-time" ? "border border-[#806527] bg-[#806527] hover:bg-[#6e5521]" : "border border-[#24477e] bg-[#24477e] hover:bg-[#183562]"}`}
                    onClick={() => onConfirmAssignment(employee.id)}
                  >
                    Lisää
                  </button>
                </span>
              ) : (
                <span
                  className="group/job absolute top-3 h-8.5 min-w-0"
                  style={{ left: `${cleaningLeft}%`, width: `${width}%` }}
                  onPointerDown={(event) => onTaskPointerDown(event, position)}
                >
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`${position.location.address}, ${formatDuration(position.location.duration)}. Käytä nuolinäppäimiä siirtämiseen.`}
                    onKeyDown={(event) => onTaskKeyDown(event, position)}
                    className={`relative z-1 flex h-8.5 min-w-13 touch-pan-y cursor-grab flex-col justify-center gap-0.5 overflow-hidden rounded border border-[#cad7ec] bg-[#eaf0fa] pl-1.5 pr-4.25 text-left leading-tight text-[#233b6c] active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#456ba8] ${position.location.kind === "one-time" ? "border-[#e7d596] bg-[#fbf2d9] text-[#674f1d]" : ""}`}
                    title={`${position.location.address} · ${position.location.duration} min`}
                  >
                    <b className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] leading-tight">
                      {position.location.address.split(",")[0]}
                    </b>
                    <span
                      className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] leading-tight text-[#526585] ${position.location.kind === "one-time" ? "text-[#735c2a]" : ""}`}
                    >
                      {formatDuration(position.location.duration)}
                    </span>
                  </span>
                  {!isAssigning && (
                    <button
                      className={`absolute right-1.5 top-1 z-2 border-0 pb-1 pl-1 text-[12px] leading-none opacity-0 group-hover/job:opacity-100 focus:opacity-100 ${position.location.kind === "one-time" ? "bg-[#fbf2d9] text-[#735c2a]" : "bg-[#eaf0fa] text-[#52688e]"}`}
                      aria-label={`Poista ${position.location.address}`}
                      onClick={() => onRemoveJob(position.location.id)}
                    >
                      ✕
                    </button>
                  )}
                </span>
              )}
            </span>
          );
        })}
        {dropTarget !== null &&
          (() => {
            const next = displayedJobs[dropTarget];
            const left = next
              ? ((next.cleaningStart - 420) / 660) * 100
              : displayedJobs.length
                ? ((displayedJobs.at(-1)!.cleaningStart +
                    displayedJobs.at(-1)!.location.duration -
                    420) /
                    660) *
                  100
                : 0;
            return (
              <i
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 bottom-2.5 z-4 w-0.75 rounded-full bg-[#315b9b] shadow-[0_0_0_2px_white]"
                style={{ left: `${left}%` }}
              />
            );
          })()}
      </div>
    </div>
  );
}
