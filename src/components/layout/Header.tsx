import logo from "../../assets/logo-white.svg";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-17 items-center justify-between bg-[#000c45] px-9.5 text-white max-[720px]:h-14.5 max-[720px]:px-4">
      <div className="flex items-center gap-9.5 max-[720px]:gap-4">
        <img className="h-8.25 w-8.25 shrink-0 object-contain" src={logo} alt="" />
        <span className="rounded-md bg-[#ffffff] px-3 py-1.75 text-[12px] font-bold tracking-[.02em] text-[#10215e] max-[720px]:px-2 max-[720px]:py-1.5 max-[720px]:text-[11px]">
          Vuorosuunnittelu demo
        </span>
      </div>
    </header>
  );
}
