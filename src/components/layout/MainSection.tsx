import type { ReactNode } from "react";
import { addDays, dateLabel, weekdays, weekNo } from "../../utils/date";

interface MainSectionProps {
  week: Date;
  day: number;
  notice: string;
  isAssigning: boolean;
  onDismissNotice: () => void;
  children: ReactNode;
}

export default function MainSection({
  week,
  day,
  notice,
  isAssigning,
  onDismissNotice,
  children,
}: MainSectionProps) {
  return (
    <main className="mx-auto w-auto min-w-0 max-w-362.5 flex-1 px-[clamp(24px,4vw,64px)] pb-7.5 pt-9.5 max-[1050px]:px-6.25 max-[720px]:w-full max-[720px]:px-4 max-[720px]:pb-7.5 max-[720px]:pt-6.25">
      <div
        className={`mb-8 flex items-center justify-between max-[720px]:mb-6.25 ${isAssigning ? "pointer-events-none opacity-[.36] transition-opacity" : ""}`}
      >
        <div>
          <div className="mb-2.25 text-[11px] font-bold tracking-[.12em] text-[#5e6b85]">
            VUOROSUUNNITTELU <span className="px-1.5 text-[#c4cbd7]">/</span> VKO {weekNo(week)} (
            {dateLabel(week)}-{dateLabel(addDays(week, 6))})
          </div>
          <h1 className="m-0 [font:Manrope,DM_Sans,sans-serif] text-[26px] leading-tight font-bold tracking-[-.04em] text-[#111d3c] max-[720px]:text-[23px]">
            {weekdays[day]}{" "}
            <small className="ml-1.75 [font:DM_Sans,sans-serif] text-[14px] font-medium tracking-normal text-[#596780]">
              {dateLabel(addDays(week, day))}
            </small>
          </h1>
        </div>
      </div>
      {notice && (
        <div
          className={`-mt-4.5 mb-5 flex justify-between rounded-[5px] border border-[#dbe7db] bg-[#f4faf4] px-3 py-2.25 text-[12px] text-[#506d52] ${isAssigning ? "pointer-events-none opacity-[.36]" : ""}`}
          role="status"
        >
          {notice}
          <button
            className="border-0 bg-transparent text-[14px] text-inherit"
            onClick={onDismissNotice}
            aria-label="Sulje"
          >
            ×
          </button>
        </div>
      )}

      {children}

      <footer
        className={`mt-9.25 flex justify-between border-t border-[#edf0f4] pt-4 text-[10px] text-[#5c6880] ${isAssigning ? "pointer-events-none opacity-[.36]" : ""}`}
      >
        <span>Kotova Software Developer Trainee rekrytointitehtävä: Vuorosuunnittelu demo</span>
        <span className="max-[720px]:text-right">Jiri Simell - 2026</span>
      </footer>
    </main>
  );
}
