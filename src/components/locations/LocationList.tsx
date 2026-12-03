import { useMemo, useRef, useState } from "react";
import type { Location } from "../../mock-data/types";
import LocationCard from "./LocationCard";

export type SortKey = "age" | "duration" | "address" | "orderDate";

interface LocationListProps {
  title: string;
  kicker: string;
  kind: "recurring" | "one-time";
  locations: Location[];
  totalCount: number;
  unplannedCount: number;
  scheduledDateByLocation: Map<string, string>;
  scheduledEmployeeByLocation: Map<string, string>;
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
  totalCount,
  unplannedCount,
  scheduledDateByLocation,
  scheduledEmployeeByLocation,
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
  const [search, setSearch] = useState("");

  const locationListRef = useRef<HTMLDivElement>(null);

  const matchingLocations = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fi-FI");
    if (!query) return locations;
    return locations.filter((location) =>
      [location.address, location.subtitle].some((value) =>
        value.toLocaleLowerCase("fi-FI").includes(query),
      ),
    );
  }, [locations, search]);

  const sortOptions: [SortKey, string][] =
    kind === "recurring"
      ? [
          ["duration", "Siivouksen kesto"],
          ["age", "Viimeisestä siivouksesta"],
          ["address", "Osoite (A-Ö)"],
        ]
      : [
          ["duration", "Siivouksen kesto"],
          ["orderDate", "Tilauspäivä"],
          ["address", "Osoite (A-Ö)"],
        ];

  const countPillColors =
    kind === "one-time"
      ? "border-[#eee1bc] bg-[#fbf2d9] text-[#78602b]"
      : "border-[#dce4f1] bg-[#edf2fa] text-[#31476f]";

  const totalCountPillColors =
    kind === "one-time"
      ? "border-[#d9c98f] bg-[#f3edda] text-[#78602b]"
      : "border-[#aebfdb] bg-[#e5ecf7] text-[#31476f]";

  const totalCountPillClass = `inline-flex min-w-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full border-2 px-2 py-1 text-center text-[11px] font-bold ${totalCountPillColors}`;

  const unplannedCountPillClass = `inline-flex min-w-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-2 py-1.25 text-center text-[11px] font-medium ${countPillColors}`;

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
          <span className="mb-1 block text-[12px] font-bold tracking-[.14em] text-[#5e6b85]">
            {kicker}
          </span>
          <h2 className="m-0 font-[Manrope,DM_Sans,sans-serif] text-[18px] font-bold tracking-[-.04em] text-[#111d3c] max-[720px]:text-[17px]">
            {title}
          </h2>
        </div>
        <div className="mb-px flex flex-col items-end gap-1 text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#596780]">Kohteita yhteensä:</span>
            <span className={totalCountPillClass}>{totalCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#596780]">Suunnittelematta:</span>
            <span className={unplannedCountPillClass}>{unplannedCount}</span>
          </div>
        </div>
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
            {sort === id && (
              <span className="ml-2 text-[13px] text-[#1d3974]">{direction[id] ? "↓" : "↑"}</span>
            )}
          </button>
        ))}
      </div>
      <div className="relative mb-2.5">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7b879b]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.5 15.5 4.2 4.2" />
        </svg>
        <input
          className="w-full rounded-[5px] border border-[#dfe5ee] bg-white py-2 pl-9 pr-9 text-[12px] text-[#34445f] outline-none placeholder:text-[#98a2b3] focus:border-[#9aaecb] focus:ring-2 focus:ring-[#eaf0fa]"
          type="text"
          role="searchbox"
          value={search}
          placeholder="Suodata osoitteen tai asiakkaan perusteella"
          aria-label={`Suodata ${title.toLocaleLowerCase("fi-FI")} osoitteen tai asiakkaan perusteella`}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search.length > 0 && (
          <button
            className="absolute top-1/2 right-2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded text-[18px] leading-none text-[#68758a] hover:bg-[#f1f4f8] hover:text-[#263957] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#456ba8]"
            type="button"
            aria-label="Tyhjennä haku"
            onClick={() => setSearch("")}
          >
            ×
          </button>
        )}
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
        {matchingLocations.slice(0, visibleCount).map((location) => (
          <LocationCard
            key={location.id}
            location={location}
            scheduledDate={scheduledDateByLocation.get(location.id)}
            scheduledEmployee={scheduledEmployeeByLocation.get(location.id)}
            alreadyScheduled={locationsPlacedThisWeek.has(location.id)}
            disabled={disabled}
            onAdd={() => onAdd(location)}
          />
        ))}
      </div>
      {matchingLocations.length === 0 && (
        <div className="rounded-md border border-dashed border-[#ccd6e4] bg-[#fafbfd] px-2.5 py-4.5 text-center text-[11px] text-[#455570]">
          {search.trim()
            ? "Hakuehdoilla ei löytynyt kohteita."
            : showScheduled
              ? "Ei näytettäviä kohteita."
              : "Kaikki viikon kohteet aikataulutettu."}
        </div>
      )}
      {visibleCount > 5 && matchingLocations.length > 5 && (
        <button
          className="mt-2 block w-full rounded-[5px] border border-[#d9e1ed] bg-white px-2.25 py-1.5 text-[10px] font-bold text-[#354968] hover:bg-[#fafbfd] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          onClick={collapseByFive}
        >
          <span className="inline-flex items-center justify-center gap-1">
            <svg aria-hidden="true" className="h-3 w-3 shrink-0" viewBox="0 0 12 12" fill="none">
              <path
                d="m3 7.5 3-3 3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Näytä vähemmän (5)</span>
          </span>
        </button>
      )}
      {visibleCount < matchingLocations.length && (
        <button
          className="mt-1.25 block w-full rounded-[5px] border border-[#d9e1ed] bg-[#fafbfd] px-2.25 py-1.5 text-[10px] font-bold text-[#354968] hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          onClick={onShowMore}
        >
          <span className="inline-flex items-center justify-center gap-1">
            <svg aria-hidden="true" className="h-3 w-3 shrink-0" viewBox="0 0 12 12" fill="none">
              <path
                d="m3 4.5 3 3 3-3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Näytä lisää (5)</span>
          </span>
        </button>
      )}
    </section>
  );
}
