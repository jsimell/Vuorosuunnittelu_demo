import type { Employee } from "../../mock-data/types";
import { formatDuration } from "../../utils/formatDuration";
import { TIMELINE_DURATION_MINUTES, TIMELINE_START_MINUTE, type PositionedJob } from "./types";
import type { PointerEvent, KeyboardEvent, RefCallback } from "react";
import { weeklyWorkHourLimits } from "./workTime";

interface EmployeeScheduleRowProps {
  employee: Employee;
  employeeIsAvailable: boolean;
  dailyWorkMinutes: number;
  weeklyWorkMinutes: number;
  isAssigning: boolean;
  isPlanPreview: boolean;
  isPreviewEmployee: boolean;
  displayedJobs: PositionedJob[];
  onPreview: (employeeId: string) => void;
  onConfirmAssignment: (employeeId: string) => void;
  onCancelAssignment: () => void;
  onRemoveJob: (locationId: string) => void;
  onTaskPointerDown: (event: PointerEvent<HTMLElement>, position: PositionedJob) => void;
  onTaskKeyDown: (event: KeyboardEvent<HTMLElement>, position: PositionedJob) => void;
  dropTarget: { startMinute: number } | null;
  timelineRef: RefCallback<HTMLDivElement>;
  available: boolean;
}

export default function EmployeeScheduleRow({
  employee,
  employeeIsAvailable,
  dailyWorkMinutes,
  weeklyWorkMinutes,
  isAssigning,
  isPlanPreview,
  isPreviewEmployee,
  displayedJobs,
  onPreview,
  onConfirmAssignment,
  onCancelAssignment,
  onRemoveJob,
  onTaskPointerDown,
  onTaskKeyDown,
  dropTarget,
  timelineRef,
  available,
}: EmployeeScheduleRowProps) {
  const formatWorkHours = (minutes: number) => {
    const roundedHours = Math.round(minutes / 15) / 4;
    return `${roundedHours.toLocaleString("fi-FI", { maximumFractionDigits: 2 })} h`;
  };

  const dailyHoursExceeded = dailyWorkMinutes > 7.5 * 60;
  const dailyHoursLabel = dailyHoursExceeded ? "Päivän työtunnit ylittävät 7,5 h." : undefined;
  const weeklyHourLimit = weeklyWorkHourLimits[employee.employmentCategory];
  const weeklyHoursExceeded = weeklyWorkMinutes > weeklyHourLimit * 60;
  const weeklyHoursLabel = weeklyHoursExceeded
    ? `Viikon työtunnit ylittävät sopimuksen tuntirajan (${weeklyHourLimit} h/vko).`
    : undefined;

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
        className={`flex h-14.5 flex-col justify-center gap-0.75 border-r border-b border-[#e9edf3] px-2 pr-3 text-[9px] text-[#53617a] ${employeeIsAvailable ? "bg-white" : "bg-[#f5f6f8]"}`}
      >
        <div className="flex items-center justify-between gap-1 whitespace-nowrap">
          <span>Päivä:</span>
          <span
            className={`inline-flex min-w-11 items-center justify-center rounded-full border px-1.25 py-0.5 font-semibold tabular-nums ${dailyHoursExceeded ? "border-[#e8bd78] bg-[#fff1d6] text-[#815313]" : "border-[#dce4f1] bg-[#edf2fa] text-[#31476f]"}`}
            title={dailyHoursLabel}
          >
            {formatWorkHours(dailyWorkMinutes)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1 whitespace-nowrap">
          <span>Viikko:</span>
          <span
            className={`inline-flex min-w-11 items-center justify-center rounded-full border px-1.25 py-0.5 font-semibold tabular-nums ${weeklyHoursExceeded ? "border-[#e8bd78] bg-[#fff1d6] text-[#815313]" : "border-[#dce4f1] bg-[#edf2fa] text-[#31476f]"}`}
            title={weeklyHoursLabel}
          >
            {formatWorkHours(weeklyWorkMinutes)}
          </span>
        </div>
      </div>
      <div
        className={`relative h-14.5 border-b border-[#e7ebf1] ${employeeIsAvailable ? "bg-white" : "bg-[#f5f6f8]"} ${dropTarget !== null ? "shadow-[inset_0_0_0_2px_#8ba4cc]" : ""} ${isAssigning ? "cursor-crosshair" : ""}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0, transparent calc(100% / 11 - 1px), #e9edf3 calc(100% / 11 - 1px), #e9edf3 calc(100% / 11))",
        }}
        onMouseEnter={() => isAssigning && onPreview(employee.id)}
        onFocus={() => isAssigning && onPreview(employee.id)}
        ref={timelineRef}
        data-timeline-employee={employee.id}
        data-available={available}
      >
        <i
          className="pointer-events-none absolute bottom-0 top-0 border-l-2 border-dotted border-[#c4cedd]"
          style={{ left: "9.09%" }}
        />
        <i
          className="pointer-events-none absolute bottom-0 top-0 border-l-2 border-dotted border-[#c4cedd]"
          style={{ left: "90.91%" }}
        />
        {displayedJobs.map((position, index) => {
          const preview =
            isPlanPreview || Boolean(isPreviewEmployee && index === displayedJobs.length - 1);
          const visibleDuration = Math.max(
            0,
            Math.min(
              position.location.duration,
              TIMELINE_START_MINUTE + TIMELINE_DURATION_MINUTES - position.cleaningStart,
            ),
          );
          const travelStart = position.cleaningStart - position.travelMinutes;
          const travelLeft =
            ((travelStart - TIMELINE_START_MINUTE) / TIMELINE_DURATION_MINUTES) * 100;
          const cleaningLeft =
            ((position.cleaningStart - TIMELINE_START_MINUTE) / TIMELINE_DURATION_MINUTES) * 100;
          const width = (visibleDuration / TIMELINE_DURATION_MINUTES) * 100;
          const visibleTravelDuration = Math.max(
            0,
            Math.min(
              position.travelMinutes,
              TIMELINE_START_MINUTE + TIMELINE_DURATION_MINUTES - travelStart,
            ),
          );
          return (
            <span key={`${position.assignment.locationId}-${preview ? "preview" : "confirmed"}`}>
              {position.travelMinutes > 0 && visibleTravelDuration > 0 && (
                <span
                  role="img"
                  aria-label={`Siirtymä ${position.travelMinutes} min`}
                  className="group/travel absolute top-5 z-3 h-4.25"
                  style={{
                    left: `${travelLeft}%`,
                    width: `${(visibleTravelDuration / TIMELINE_DURATION_MINUTES) * 100}%`,
                  }}
                >
                  <i
                    aria-hidden="true"
                    className={`absolute inset-0 min-w-0.75 rounded-sm border border-[#e1e5ec] bg-[repeating-linear-gradient(135deg,#fff,#fff_3px,#d8dfeb_3px,#d8dfeb_5px)] ${preview ? "border-[#7188ac] bg-[repeating-linear-gradient(135deg,#edf3fc,#edf3fc_3px,#7892bb_3px,#7892bb_5px)]" : ""}`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1 -translate-x-1/2 rounded border border-[#dce3ed] bg-white px-2 py-1 text-[9px] font-semibold whitespace-nowrap text-[#263957] shadow-[0_2px_6px_#14295b15] opacity-0 group-hover/travel:opacity-100"
                  >
                    Siirtymä {position.travelMinutes} min
                  </span>
                </span>
              )}
              {preview ? (
                <span
                  className="absolute top-3 h-8.5 min-w-0"
                  style={{ left: `${cleaningLeft}%`, width: `${width}%` }}
                >
                  <button
                    type="button"
                    className={`relative z-1 flex h-8.5 w-full min-w-13 cursor-crosshair flex-col justify-center gap-0.5 overflow-hidden rounded border border-dashed pl-1.5 pr-4.25 text-left leading-tight font-[inherit] shadow-[0_0_0_2px_#fff] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#456ba8] ${position.location.kind === "one-time" ? "border-[#9a7a32] bg-[#fff7df] text-[#674f1d]" : "border-[#456ba8] bg-[#f0f5fd] text-[#233b6c]"}`}
                    aria-label={`Lisää ${position.location.address} suunnitelmaan`}
                    title={`${position.location.address} · ${formatDuration(position.location.duration)}`}
                    onClick={() => onConfirmAssignment(employee.id)}
                  >
                    <b className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[10px] leading-tight">
                      {position.location.address}
                    </b>
                    <span
                      className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] leading-tight ${position.location.kind === "one-time" ? "text-[#735c2a]" : "text-[#425f90]"}`}
                    >
                      {formatDuration(position.location.duration)} · esikatselu
                    </span>
                  </button>
                  {!isPlanPreview && (
                    <span className="absolute left-[calc(100%+5px)] top-1 z-3 inline-flex gap-1">
                      <button
                        type="button"
                        className={`whitespace-nowrap rounded px-2 py-1.25 text-[9px] font-bold text-white shadow-[0_2px_6px_#14295b25] ${position.location.kind === "one-time" ? "border border-[#806527] bg-[#806527] hover:bg-[#6e5521]" : "border border-[#24477e] bg-[#24477e] hover:bg-[#183562]"}`}
                        onClick={() => onConfirmAssignment(employee.id)}
                      >
                        Lisää
                      </button>
                      <button
                        type="button"
                        className="whitespace-nowrap rounded border border-[#aeb9ca] bg-white px-2 py-1.25 text-[9px] font-bold text-[#263957] shadow-[0_2px_6px_#14295b15] hover:bg-[#f4f6fa] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#456ba8]"
                        onClick={onCancelAssignment}
                      >
                        Peruuta
                      </button>
                    </span>
                  )}
                </span>
              ) : (
                <span
                  className={`group/job absolute top-3 h-8.5 min-w-0 ${isPlanPreview ? "cursor-default" : ""}`}
                  style={{ left: `${cleaningLeft}%`, width: `${width}%` }}
                  onPointerDown={
                    isPlanPreview ? undefined : (event) => onTaskPointerDown(event, position)
                  }
                >
                  <span
                    role={isPlanPreview ? undefined : "button"}
                    tabIndex={isPlanPreview ? undefined : 0}
                    aria-label={
                      isPlanPreview
                        ? undefined
                        : `${position.location.address}, ${formatDuration(position.location.duration)}. Käytä nuolinäppäimiä siirtämiseen.`
                    }
                    onKeyDown={
                      isPlanPreview ? undefined : (event) => onTaskKeyDown(event, position)
                    }
                    className={`relative z-1 flex h-8.5 min-w-13 touch-pan-y cursor-grab flex-col justify-center gap-0.5 overflow-hidden rounded border border-[#cad7ec] bg-[#eaf0fa] pl-1.5 pr-4.25 text-left leading-tight text-[#233b6c] active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#456ba8] ${position.location.kind === "one-time" ? "border-[#e7d596] bg-[#fbf2d9] text-[#674f1d]" : ""}`}
                    title={`${position.location.address} · ${formatDuration(position.location.duration)}`}
                  >
                    <b className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[10px] leading-tight">
                      <span className="relative z-2">{position.location.address}</span>
                    </b>
                    <span
                      className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] leading-tight text-[#526585] ${position.location.kind === "one-time" ? "text-[#735c2a]" : ""}`}
                    >
                      <span className="relative z-2">
                        {formatDuration(position.location.duration)}
                      </span>
                    </span>
                  </span>
                  {!isAssigning && !isPlanPreview && (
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
            const left =
              ((dropTarget.startMinute - TIMELINE_START_MINUTE) / TIMELINE_DURATION_MINUTES) * 100;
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
