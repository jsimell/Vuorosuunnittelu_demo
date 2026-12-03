import type { CleaningHistoryEntry, Location } from "../../mock-data/types";
import { employees } from "../../mock-data/employees";
import { formatDuration } from "../../utils/formatDuration";

function finnishDateLabel(date: string): string {
  const label = new Intl.DateTimeFormat("fi-FI", {
    weekday: "short",
    day: "numeric",
    month: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
  return label.charAt(0).toLocaleUpperCase("fi-FI") + label.slice(1);
}

function plannedLabel(date: string | undefined): string {
  return date ? finnishDateLabel(date) : "Ei suunniteltu";
}

interface LocationCardProps {
  location: Location;
  scheduledDate?: string;
  scheduledEmployee?: string;
  alreadyScheduled: boolean;
  disabled: boolean;
  onAdd: () => void;
}

export default function LocationCard({
  location,
  scheduledDate,
  scheduledEmployee,
  alreadyScheduled,
  disabled,
  onAdd,
}: LocationCardProps) {
  const history: CleaningHistoryEntry[] =
    location.kind === "recurring" ? location.cleaningHistory : [];
  const cardColors = alreadyScheduled
    ? location.kind === "one-time"
      ? "border-[#d9c98f] bg-[#f3edda]"
      : "border-[#aebfdb] bg-[#e5ecf7]"
    : location.kind === "one-time"
      ? "border-[#eee1bc] bg-[#fdf8e8]"
      : "border-[#dce4f1] bg-[#f1f4fb]";
  return (
    <article
      className={`group/row relative flex min-h-23 items-center gap-2.25 rounded-md border px-2.25 py-2.75 transition-[border-color,box-shadow,background-color] duration-150 hover:border-[#c7d2e5] hover:shadow-[0_3px_12px_#14295b10] max-[720px]:gap-1.75 max-[720px]:px-2 max-[720px]:py-2.5 max-[440px]:grid max-[440px]:min-h-0 max-[440px]:grid-cols-[minmax(0,1fr)_auto] max-[440px]:gap-1.75 max-[440px]:px-2.25 ${cardColors}`}
    >
      <div className="min-w-27.5 flex-[1.5_1_0] max-[720px]:min-w-22.5 max-[440px]:col-start-1">
        <h3 className="m-0 mb-1 overflow-hidden text-ellipsis whitespace-nowrap text-[12px] leading-[1.35] font-semibold text-[#1c2947]">
          {location.address}
        </h3>
        <div className="overflow-hidden text-ellipsis whitespace-nowrap text-[11px] leading-[1.3] font-medium text-[#53617a] max-[720px]:text-[10px]">
          {location.subtitle}
        </div>
      </div>
      <div className="flex flex-[0_0_82px] flex-col items-center justify-center gap-1 max-[720px]:basis-18.75 max-[440px]:col-start-2 max-[440px]:row-start-1">
        <small className="text-[9px] leading-[1.2] text-[#53617a] max-[720px]:text-[8px]">
          Arvioitu kesto
        </small>
        <span
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border px-2 py-1.25 text-[11px] font-bold ${location.kind === "one-time" ? "border-[#eee1bc] bg-[#fbf2d9] text-[#78602b]" : "border-[#dce4f1] bg-[#edf2fa] text-[#31476f]"}`}
        >
          {formatDuration(location.duration)}
        </span>
      </div>
      {location.kind === "one-time" && (
        <div className="flex min-w-13 flex-[0_0_58px] flex-col justify-center gap-0.75 border-l border-[#d9e0e9] pl-2 text-center max-[440px]:col-start-1 max-[440px]:row-start-2 max-[440px]:border-l-0 max-[440px]:pl-0 max-[440px]:text-left">
          <small className="text-[9px] leading-[1.2] text-[#53617a] max-[720px]:text-[8px]">
            Tilattu
          </small>
          <strong className="text-[11px] leading-[1.3] font-bold text-[#34445f] max-[720px]:text-[10px]">
            {plannedLabel(location.orderDate)}
          </strong>
        </div>
      )}
      {location.kind === "recurring" && (
        <div
          className="grid min-w-0 flex-[1.2_1_0] gap-0.75 border-l border-[#d9e0e9] pl-2 max-[440px]:col-span-full max-[440px]:grid-cols-3 max-[440px]:gap-1.25 max-[440px]:border-l-0 max-[440px]:border-t max-[440px]:pt-1.5 max-[440px]:pl-0"
          aria-label="Kolme viimeisintä siivouskäyntiä"
        >
          <strong className="mb-px block text-[9px] leading-tight font-bold text-[#34445f]">
            Viimeisimmät siivouskäynnit
          </strong>
          {history.slice(0, 3).map((visit) => {
            const cleaner =
              employees.find((employee) => employee.id === visit.employeeId)?.name ??
              "Tuntematon työntekijä";
            return (
              <div
                className="flex min-w-0 items-center justify-between gap-1.25 text-[10px] leading-[1.3] text-[#3f4e68] max-[440px]:grid max-[440px]:gap-px"
                key={`${visit.employeeId}-${visit.date}`}
              >
                <span className="overflow-hidden text-ellipsis whitespace-nowrap">{cleaner}</span>
                <time className="whitespace-nowrap text-[9px] text-[#53617a]">
                  {finnishDateLabel(visit.date)}
                </time>
              </div>
            );
          })}
        </div>
      )}
      <div
        className={`relative flex min-h-8.5 min-w-0 flex-[0_0_92px] flex-col justify-center gap-0.75 border-l border-[#d9e0e9] pl-2 max-[720px]:basis-21.5 max-[440px]:col-span-full max-[440px]:border-l-0 max-[440px]:border-t max-[440px]:px-0 max-[440px]:pt-1.5 ${location.kind === "one-time" ? "ml-auto max-[440px]:ml-0" : ""}`}
      >
        <div className="flex flex-col gap-0.75 transition-[visibility] duration-100 group-hover/row:invisible group-focus-within/row:invisible">
          <small className="text-[9px] leading-[1.2] text-[#53617a] max-[720px]:text-[8px] max-[440px]:text-[8px]">
            {"Suunniteltu siivous"}
          </small>
          <strong className="text-[11px] leading-[1.3] font-bold text-[#34445f] max-[720px]:text-[10px]">
            {plannedLabel(scheduledDate)}
          </strong>
          {scheduledEmployee && (
            <span
              className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] leading-[1.3] text-[#3f4e68]"
              title={scheduledEmployee}
            >
              {scheduledEmployee}
            </span>
          )}
        </div>
        {!disabled && (
          <button
            className={`pointer-events-none absolute inset-0 z-1 flex h-full w-full items-center justify-center rounded px-1.25 py-1.5 text-center text-[9px] font-bold whitespace-normal text-white opacity-0 transition-opacity group-hover/row:pointer-events-auto group-focus-within/row:pointer-events-auto ${alreadyScheduled ? "group-hover/row:opacity-45 group-focus-within/row:opacity-45" : "group-hover/row:opacity-100 group-focus-within/row:opacity-100"} disabled:cursor-not-allowed ${location.kind === "one-time" ? "bg-[#806527]" : "bg-[#102456]"}`}
            disabled={alreadyScheduled}
            onClick={onAdd}
          >
            {alreadyScheduled ? "Suunniteltu jo" : "Lisää päivän suunnitelmaan"}
          </button>
        )}
      </div>
    </article>
  );
}
