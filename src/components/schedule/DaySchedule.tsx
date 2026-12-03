import { useState, type RefObject } from "react";
import type { Employee, Location } from "../../mock-data/types";
import { employees } from "../../mock-data/employees";
import { formatDuration } from "../../utils/formatDuration";
import EmployeeScheduleRow from "./EmployeeScheduleRow";
import useScheduleReordering from "./useScheduleReordering";
import type { Assignment, EmployeeGroup, PositionedJob } from "./types";
import { getScheduledWorkMinutes } from "./workTime";

interface DayScheduleProps {
  dateLabel: string;
  scheduleRef: RefObject<HTMLElement | null>;
  isAssigning: boolean;
  isPlanPreview: boolean;
  assignmentLocation: Location | undefined;
  assignmentLocationId: string | null;
  onCancelAssignment: () => void;
  onConfirmAssignment: (employeeId: string) => void;
  assignments: Assignment[];
  weeklyWorkMinutesByEmployee: Map<string, number>;
  onCommitReorder: (value: Assignment[]) => void;
  locationsById: Map<string, Location>;
  onAssignExisting: (locationId: string, employeeId: string) => void;
  onRemoveJob: (locationId: string) => void;
  employeeGroups: EmployeeGroup[];
  isAvailableToday: (employee: Employee) => boolean;
  previewEmployeeId: string | null;
  onPreviewEmployee: (employeeId: string) => void;
  layoutFor: (jobs: Assignment[]) => PositionedJob[];
  hasWeeklyAssignments: boolean;
  onClearPlan: () => void;
}

/**
 * Renders the selected day's employee timetable, including confirmed assignments
 * and the temporary preview used while adding a location.
 */
export default function DaySchedule({
  dateLabel,
  scheduleRef,
  isAssigning,
  isPlanPreview,
  assignmentLocation,
  assignmentLocationId,
  onCancelAssignment,
  onConfirmAssignment,
  assignments,
  weeklyWorkMinutesByEmployee,
  onCommitReorder,
  locationsById,
  onAssignExisting,
  onRemoveJob,
  employeeGroups,
  isAvailableToday,
  previewEmployeeId,
  onPreviewEmployee,
  layoutFor,
  hasWeeklyAssignments,
  onClearPlan,
}: DayScheduleProps) {
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const {
    dragPreview,
    dragStatus,
    dropTarget,
    scrollBoxRef,
    onTaskPointerDown,
    onTaskKeyDown,
    registerTimeline,
  } = useScheduleReordering({
    assignments,
    isAssigning: isAssigning || isPlanPreview,
    employeeGroups,
    isAvailableToday,
    layoutFor,
    onCommitReorder,
  });
  return (
    <section
      className={`relative mt-8.75 scroll-mt-22 rounded-lg bg-white ${isAssigning ? "z-2 shadow-[0_0_0_8px_#fff,0_12px_38px_#14295b18]" : ""}`}
      ref={scheduleRef}
    >
      <div
        className={`mb-4.25 flex items-center justify-between max-[720px]:block ${isAssigning ? "mb-3" : ""}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-4 pr-7 max-[1050px]:gap-2 max-[1050px]:pr-4 max-[720px]:flex-wrap max-[720px]:pr-0">
          <div className="min-w-0 flex-1">
            <span className="mb-1 block text-[12px] font-bold tracking-[.14em] text-[#5e6b85]">
              TYÖVUOROT
            </span>
            <h2 className="m-0 [font:Manrope,DM_Sans,sans-serif] text-[18px] font-bold tracking-[-.04em] text-[#111d3c]">
              Päiväkohtainen työvuorosuunnitelma - {dateLabel}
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
            ) : isPlanPreview ? (
              <p className="mt-1.75 text-[13px] text-[#596780]">
                Esikatsele ehdotettua työvuorosuunnitelmaa viikonpäivä kerrallaan.
              </p>
            ) : (
              <p className="mt-1.75 text-[13px] text-[#596780]">
                Siirtele olemassa olevia siivouskohteita raahaamalla tai lisää uusi kohde ylhäällä
                olevasta listasta.
              </p>
            )}
          </div>
          {hasWeeklyAssignments && isConfirmingClear ? (
            <div
              className="flex shrink-0 items-center gap-1.5 text-[11px]"
              role="group"
              aria-label="Tyhjennä suunnitelma"
            >
              <span className="font-semibold text-[#13275e]">
                Tyhjennä koko viikon suunnitelma?
              </span>
              <button
                className="whitespace-nowrap rounded-md border border-[#13275e] bg-white px-2.5 py-1.25 font-bold text-[#13275e] transition-colors hover:bg-[#f1f4fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456ba8]"
                onClick={() => setIsConfirmingClear(false)}
              >
                Peruuta
              </button>
              <button
                className="whitespace-nowrap rounded-md border border-[#13275e] bg-[#13275e] px-2.5 py-1.25 font-bold text-white transition-colors hover:bg-[#233b75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456ba8]"
                onClick={() => {
                  onClearPlan();
                  setIsConfirmingClear(false);
                }}
              >
                Tyhjennä
              </button>
            </div>
          ) : hasWeeklyAssignments ? (
            <button
              className="flex shrink-0 items-center gap-1.25 rounded-md border border-[#13275e] bg-white px-2.5 py-1.25 text-[11px] font-bold text-[#13275e] transition-colors hover:bg-[#f1f4fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456ba8] disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => setIsConfirmingClear(true)}
              disabled={isAssigning || isPlanPreview}
            >
              <TrashIcon />
              Tyhjennä suunnitelma
            </button>
          ) : null}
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
      <div className="min-w-0 overflow-x-auto" ref={scrollBoxRef}>
        <div className="min-w-200 max-[720px]:min-w-185">
          <div className="grid h-4 grid-cols-[150px_116px_minmax(0,1fr)] max-[720px]:grid-cols-[135px_104px_minmax(0,1fr)]">
            <div />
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
          <div className="relative overflow-hidden rounded-lg border border-[#e8ecf2] bg-white">
            <div className="grid grid-cols-[150px_116px_minmax(0,1fr)] max-[720px]:grid-cols-[135px_104px_minmax(0,1fr)]">
              <div className="flex h-9.75 items-center border-r border-b border-[#e9edf3] bg-[#e9edf6] pl-3.25 text-[11px] font-bold text-[#5a6780]">
                Työntekijä
              </div>
              <div className="flex h-9.75 items-center justify-center border-r border-b border-[#e9edf3] bg-[#e9edf6] text-[11px] font-bold text-[#5a6780]">
                Työtunnit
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
                  className={`col-span-3 grid h-7 grid-cols-[150px_116px_minmax(0,1fr)] bg-[#f1f3f6] max-[720px]:grid-cols-[135px_104px_minmax(0,1fr)] ${group.id === "full-time" ? "border-t-4 border-white" : ""}`}
                  key={`group-${group.id}`}
                >
                  <div className="relative z-1 flex items-center whitespace-nowrap border-b border-[#e9edf3] pl-3.25 text-[10px] font-bold text-[#5a6780]">
                    {group.label}
                  </div>
                  <div className="border-r border-b border-[#e9edf3]" />
                  <div className="border-b border-[#e9edf3]" />
                </div>,
                ...group.employees.map((employee) => {
                  const employeeIsAvailable = isAvailableToday(employee);
                  const sourceAssignments = dragPreview ?? assignments;
                  const employeeJobs = sourceAssignments.filter(
                    (item) => item.employeeId === employee.id,
                  );
                  const isPreviewEmployee =
                    isAssigning &&
                    employeeIsAvailable &&
                    previewEmployeeId === employee.id &&
                    assignmentLocation;
                  const displayedJobs = layoutFor(
                    isPreviewEmployee && assignmentLocationId
                      ? [
                          ...employeeJobs,
                          { locationId: assignmentLocationId, employeeId: employee.id },
                        ]
                      : employeeJobs,
                  );
                  const dailyWorkMinutes = getScheduledWorkMinutes(displayedJobs);
                  const committedDailyWorkMinutes = getScheduledWorkMinutes(
                    layoutFor(assignments.filter((item) => item.employeeId === employee.id)),
                  );
                  const weeklyWorkMinutes =
                    (weeklyWorkMinutesByEmployee.get(employee.id) ?? 0) +
                    dailyWorkMinutes -
                    committedDailyWorkMinutes;
                  return (
                    <EmployeeScheduleRow
                      key={employee.id}
                      employee={employee}
                      employeeIsAvailable={employeeIsAvailable}
                      dailyWorkMinutes={dailyWorkMinutes}
                      weeklyWorkMinutes={weeklyWorkMinutes}
                      isAssigning={isAssigning}
                      isPlanPreview={isPlanPreview}
                      isPreviewEmployee={Boolean(isPreviewEmployee)}
                      displayedJobs={displayedJobs}
                      onPreview={onPreviewEmployee}
                      onConfirmAssignment={onConfirmAssignment}
                      onCancelAssignment={onCancelAssignment}
                      onRemoveJob={onRemoveJob}
                      onTaskPointerDown={(event, position) =>
                        onTaskPointerDown(event, position, employee.id)
                      }
                      onTaskKeyDown={(event, position) =>
                        onTaskKeyDown(event, position, employee.id)
                      }
                      dropTarget={dropTarget?.employeeId === employee.id ? dropTarget.index : null}
                      timelineRef={(node) => registerTimeline(employee.id, node)}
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

function TrashIcon() {
  return (
    <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 16 16" fill="none">
      <path
        d="M2.5 4h11M6 4V2.5h4V4m2.5 0-.7 9H4.2l-.7-9m3 2.5v4m3-4v4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
