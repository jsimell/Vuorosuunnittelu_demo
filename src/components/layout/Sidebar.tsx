import { useLayoutEffect, useRef } from "react";
import {
  addDays,
  dateLabel,
  dateStamp,
  demoWeek,
  weekNo,
  weekStart,
  weekdays,
  weeks,
} from "../../utils/date";

interface SidebarProps {
  week: Date;
  day: number;
  disabled: boolean;
  weekDisabled: boolean;
  isPlanPreview: boolean;
  isGeneratingPlan: boolean;
  canGeneratePlan: boolean;
  onWeekChange: (week: Date) => void;
  onDayChange: (day: number) => void;
  onGeneratePlan: () => void;
}

export default function Sidebar({
  week,
  day,
  disabled,
  weekDisabled,
  isPlanPreview,
  isGeneratingPlan,
  canGeneratePlan,
  onWeekChange,
  onDayChange,
  onGeneratePlan,
}: SidebarProps) {
  const weekSelectRef = useRef<HTMLSelectElement>(null);
  const weekOptions = weeks.map(
    (w) => `Vko ${weekNo(w)} (${dateLabel(w)}-${dateLabel(addDays(w, 6))})`,
  );
  const enabledWeekKey = dateStamp(demoWeek);

  // Native selects size themselves against their longest option. Measure the
  // selected current-week label explicitly so disabled demo labels don't widen
  // the sidebar; retain a full-width selector on the compact mobile layout.
  useLayoutEffect(() => {
    const select = weekSelectRef.current;
    if (!select) return;
    const updateWidth = () => {
      if (window.matchMedia("(max-width: 720px)").matches) {
        select.style.removeProperty("width");
        return;
      }
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) return;
      context.font = getComputedStyle(select).font;
      const labelWidth = context.measureText(select.selectedOptions[0]?.textContent ?? "").width;
      // Account for the selector's horizontal padding, border, and native arrow.
      select.style.width = `${Math.ceil(labelWidth + 38)}px`;
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [enabledWeekKey]);

  return (
    <aside
      className={`sticky top-17 z-8 flex h-[calc(100vh-68px)] w-max shrink-0 flex-col overflow-y-auto border-r border-[#edf0f6] bg-[#f1f4fb] px-4.75 pb-5 pt-7.25 max-[720px]:top-14.5 max-[720px]:grid max-[720px]:h-auto max-[720px]:min-h-0 max-[720px]:w-full max-[720px]:grid-cols-[1fr_1.5fr] max-[720px]:gap-x-3 max-[720px]:gap-y-2 max-[720px]:overflow-visible max-[720px]:border-r-0 max-[720px]:border-b max-[720px]:border-[#e9edf4] max-[720px]:px-4 max-[720px]:py-3.5 ${disabled ? "pointer-events-none opacity-[.36]" : ""}`}
    >
      <label
        className="mb-2 mt-5.75 block text-[14px] font-bold text-[#2e3442] max-[720px]:my-0.5 max-[720px]:self-center"
        htmlFor="week-select"
      >
        Suunnitteluviikko
      </label>
      <select
        className="h-10 max-w-77.5 rounded-[7px] border border-[#e3e8f1] bg-white px-2.5 text-[13px] text-[#1a2541] outline-[#738bc2] max-[720px]:col-start-2 max-[720px]:row-span-2 max-[720px]:row-start-1 max-[720px]:w-full max-[720px]:min-w-0 max-[720px]:max-w-none"
        ref={weekSelectRef}
        id="week-select"
        value={dateStamp(week)}
        disabled={disabled || weekDisabled || isGeneratingPlan}
        onChange={(e) => {
          const selectedWeek = weekStart(new Date(`${e.target.value}T00:00:00`));
          if (dateStamp(selectedWeek) === enabledWeekKey) onWeekChange(selectedWeek);
        }}
      >
        {weeks.map((w, i) => {
          const isEnabledWeek = dateStamp(w) === enabledWeekKey;
          return (
            <option key={i} value={dateStamp(w)} disabled={!isEnabledWeek}>
              {weekOptions[i]} · {isEnabledWeek ? "Seuraava viikko" : "EI SAATAVILLA DEMOSSA"}
            </option>
          );
        })}
      </select>
      <div className="mb-5.5 h-px bg-[#e6eaf2] max-[720px]:hidden" />
      <div className="text-[9px] font-bold tracking-[.14em] text-[#5e6b85] max-[720px]:hidden">
        VIIKONPÄIVÄT
      </div>
      <nav className="mt-3 grid gap-1 max-[720px]:col-span-2 max-[720px]:flex max-[720px]:gap-1 max-[720px]:overflow-auto max-[720px]:-mx-0.5 max-[720px]:mt-1">
        {weekdays.map((name, i) => (
          <button
            key={name}
            className={`flex h-10.5 items-center justify-between rounded-md border-0 px-2.5 text-left text-[13px] text-[#4e5a73] max-[720px]:h-9 max-[720px]:min-w-18.5 max-[720px]:flex-1 max-[720px]:justify-center max-[720px]:gap-1.25 max-[720px]:px-1.75 max-[720px]:text-[11px] ${day === i ? "bg-[#e1eafa] font-bold text-[#00104e] shadow-[inset_2px_0_#13275e] max-[720px]:shadow-[inset_0_-2px_#13275e,inset_0_0_0_1px_#dce4f2]" : "bg-transparent"}`}
            disabled={disabled || isGeneratingPlan}
            onClick={() => onDayChange(i)}
          >
            <span>{name}</span>
            <span
              className={`text-[12px] font-normal text-[#68758d] max-[720px]:text-[10px] ${day === i ? "text-[#5c6c92]" : ""}`}
            >
              {dateLabel(addDays(week, i))}
            </span>
          </button>
        ))}
      </nav>
      {!isPlanPreview && (
        <section className="mt-auto w-64 max-w-full px-2 pb-3 pt-7 max-[720px]:col-span-2 max-[720px]:mt-0 max-[720px]:w-full max-[720px]:pt-3">
          <div className="mb-4 h-px bg-[#e1e6ef]" />
          <h2 className="mb-2 mt-5.75 block text-[14px] font-bold text-[#2e3442] max-[720px]:my-0.5 max-[720px]:self-center">
            Generoi viikkokohtainen vuorosuunnitelma
          </h2>
          <p className="mt-2 text-[11px] leading-[1.5] text-[#596780]">
            Luo ehdotus viikon työvuoroista. Järjestelmä ottaa huomioon työntekijöiden saatavuuden,
            tuntirajat, siivousten keston sekä välttää pitkiä siirtymiä. Voit tarkistaa ehdotuksen
            ennen hyväksymistä.
          </p>
          <div className="mt-3 flex justify-center">
            {isGeneratingPlan ? (
              <div
                className="inline-flex items-center gap-2 rounded-md border border-[#dce4f1] bg-white px-3 py-2 text-[11px] font-semibold text-[#31476f]"
                role="status"
                aria-live="polite"
              >
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-[#dce4f1] border-t-[#13275e]"
                  aria-hidden="true"
                />
                Luodaan suunnitelmaa...
              </div>
            ) : (
              <button
                className="w-[75%] mt-1 max-w-52 rounded-md border border-[#13275e] bg-[#13275e] px-3 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#0f1f52] disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!canGeneratePlan}
                onClick={onGeneratePlan}
              >
                Luo suunnitelma
              </button>
            )}
          </div>
        </section>
      )}
    </aside>
  );
}
