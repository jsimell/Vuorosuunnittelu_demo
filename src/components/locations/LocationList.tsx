import { useRef } from "react";
import type { Location } from "../../mock-data/types";
import LocationCard from "./LocationCard";

export type SortKey = "age" | "duration" | "address" | "orderDate";

interface LocationListProps {
  title: string;
  kicker: string;
  kind: "recurring" | "one-time";
  locations: Location[];
  scheduledDateByLocation: Map<string, string>;
  locationsPlacedThisWeek: Set<string>;
  visibleCount: number;
  onShowMore: () => void;
  onShowLess: () => void;
  showScheduled: boolean;
  onShowScheduledChange: (show: boolean) => void;
  sort: SortKey;
  direction: Record<SortKey, boolean>;
  onSort: (sort: SortKey) => void;
  onDirection: (sort: SortKey) => void;
  disabled: boolean;
  onAdd: (location: Location) => void;
}

export default function LocationList({
  title,
  kicker,
  kind,
  locations,
  scheduledDateByLocation,
  locationsPlacedThisWeek,
  visibleCount,
  onShowMore,
  onShowLess,
  showScheduled,
  onShowScheduledChange,
  sort,
  direction,
  onSort,
  onDirection,
  disabled,
  onAdd,
}: LocationListProps) {
  const locationListRef = useRef<HTMLDivElement>(null);
  const sortOptions: [SortKey, string][] =
    kind === "recurring"
      ? [
          ["age", "Viimeisestä siivouksesta"],
          ["duration", "Siivouksen kesto"],
          ["address", "Osoite (A-Ö)"],
        ]
      : [
          ["orderDate", "Tilauspäivä"],
          ["duration", "Siivouksen kesto"],
          ["address", "Osoite (A-Ö)"],
        ];
  const collapseByFive = () => {
    const list = locationListRef.current;
    const rows = list ? Array.from(list.querySelectorAll<HTMLElement>("article")).slice(0, 5) : [];
    const gap = list ? Number.parseFloat(getComputedStyle(list).rowGap) || 0 : 0;
    const distance =
      rows.reduce((total, row) => total + row.getBoundingClientRect().height, 0) +
      gap * Math.max(0, rows.length - 1);
    onShowLess();
    if (distance)
      requestAnimationFrame(() => window.scrollBy({ top: -distance, behavior: "smooth" }));
  };
  return (
    <section
      className={`mb-5.5 min-w-0 max-[1240px]:mb-5 ${kind === "one-time" ? "mt-0 border-l border-[#dce3ed] pl-7 max-[1240px]:mt-0.5 max-[1240px]:border-l-0 max-[1240px]:border-t max-[1240px]:pt-6 max-[1240px]:pl-0" : ""}`}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <div>
          <span className="mb-1 block text-[11px] font-bold tracking-[.14em] text-[#5e6b85]">
            {kicker}
          </span>
          <h2 className="m-0 font-[Manrope,DM_Sans,sans-serif] text-[18px] font-bold tracking-[-.04em] text-[#111d3c] max-[720px]:text-[17px]">
            {title}
          </h2>
        </div>
        <span
          className={`mb-px rounded-[20px] border px-2.25 py-1.25 text-[12px] ${kind === "one-time" ? "border-[#eee1bc] bg-[#fdf8e8] text-[#78602b]" : "border-[#dce4f1] bg-[#f1f4fb] text-[#53617a]"}`}
        >
          {locations.length} kohdetta
        </span>
      </div>
      <div className="mb-2.25 flex flex-wrap items-center gap-1.25 text-[12px] text-[#9aa3b3]">
        <span>Järjestä:</span>
        {sortOptions.map(([id, label]) => (
          <button
            key={id}
            className={`rounded-[5px] border px-1.75 py-1.25 text-[12px] ${sort === id ? "border-[#dfe6f3] bg-[#f0f4fb] font-bold text-[#172b5c]" : "border-[#e7ebf1] bg-white text-[#69758c]"}`}
            disabled={disabled}
            onClick={() => (sort === id ? onDirection(id) : onSort(id))}
          >
            {label}
            <span
              className={`ml-2 text-[13px] ${sort === id ? "text-[#1d3974]" : "text-[#53627e]"}`}
            >
              {direction[id] ? "↓" : "↑"}
            </span>
          </button>
        ))}
      </div>
      <label className="mb-2.5 flex items-center justify-between gap-2 rounded-[5px] border border-[#e3e8f0] bg-[#fafbfd] px-2.25 py-1.75 text-[10px] leading-[1.35] text-[#40506b] max-[720px]:items-start max-[720px]:flex-col">
        <span>
          {showScheduled ? "Näytetään kaikki kohteet" : "Näytetään vain jäljellä olevat kohteet"}
        </span>
        <span className="flex items-center gap-1.25 whitespace-nowrap font-semibold text-[#354562] max-[720px]:whitespace-normal">
          <input
            className="m-0 h-3.5 w-3.5 accent-[#24477e]"
            type="checkbox"
            checked={showScheduled}
            disabled={disabled}
            onChange={(event) => onShowScheduledChange(event.target.checked)}
          />{" "}
          Näytä myös aikataulutetut kohteet
        </span>
      </label>
      <div className="grid grid-cols-1 gap-1.75" ref={locationListRef}>
        {locations.slice(0, visibleCount).map((location) => (
          <LocationCard
            key={location.id}
            location={location}
            scheduledDate={scheduledDateByLocation.get(location.id)}
            alreadyScheduled={locationsPlacedThisWeek.has(location.id)}
            disabled={disabled}
            onAdd={() => onAdd(location)}
          />
        ))}
      </div>
      {locations.length === 0 && (
        <div className="rounded-md border border-dashed border-[#ccd6e4] bg-[#fafbfd] px-2.5 py-4.5 text-center text-[11px] text-[#455570]">
          {showScheduled
            ? "Ei näytettäviä kohteita."
            : "Kaikki kohteet on aikataulutettu tälle viikolle."}
        </div>
      )}
      {visibleCount > 5 && locations.length > 5 && (
        <button
          className="mt-2 block w-full rounded-[5px] border border-[#d9e1ed] bg-white px-2.25 py-1.5 text-[10px] font-bold text-[#354968] hover:bg-[#fafbfd] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          onClick={collapseByFive}
        >
          Näytä vähemmän (5)
        </button>
      )}
      {visibleCount < locations.length && (
        <button
          className="mt-1.25 block w-full rounded-[5px] border border-[#d9e1ed] bg-[#fafbfd] px-2.25 py-1.5 text-[10px] font-bold text-[#354968] hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          onClick={onShowMore}
        >
          Näytä lisää (5)
        </button>
      )}
    </section>
  );
}
