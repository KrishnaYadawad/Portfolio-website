import { VscJson } from "react-icons/vsc";
import Krishna from "./Krishna";
import { useState } from "react";
import Skills from "./Skills";

const formatValue = (value) =>
  typeof value === "string" ? `"${value}"` : JSON.stringify(value);

const tabs = [
  { id: "krishna", label: "krishna.json" },
  { id: "skills", label: "skills.json" },
];

const CardIntro = () => {
  const [isSelected, setSelected] = useState("krishna");

  return (
    <div className="flex h-fit w-full min-w-0 flex-col overflow-hidden rounded-xl bg-[#0F172A] shadow-lg shadow-slate-900/15">
      {/* Removed overflow-hidden and border-b from <nav> */}
      <nav className="flex h-9 w-full items-stretch rounded-t-xl bg-[#1E293B]">
        {/* Left dots — border-b keeps the line under the dots */}
        <span className="flex shrink-0 items-center gap-1 border-b border-amber-600/60 pl-3 pr-2 sm:pl-5 sm:pr-3">
          <div className="h-3.5 w-3.5 rounded-full bg-[#FF5F56]" />
          <div className="h-3.5 w-3.5 rounded-full bg-[#FFBD2E]" />
          <div className="h-3.5 w-3.5 rounded-full bg-[#27C93F]" />
        </span>

        {/* Tabs — removed mt-3.5, active tab has NO border-b */}
        <div className="flex h-full items-stretch">
          {tabs.map((el) => {
            const isActive = isSelected === el.id;
            return (
              <span
                key={el.id}
                onClick={() => setSelected(el.id)}
                className={`flex h-full cursor-pointer items-center gap-1 border-r border-amber-600/60 px-1.5 font-mono transition-colors sm:px-2.5 ${
                  isActive
                    ? "bg-[#0F172A] text-white border-t border-t-amber-500 border-b-0"
                    : "bg-transparent text-slate-400 border-t-2 border-t-transparent border-b border-b-amber-600/60 hover:text-slate-200"
                }`}
              >
                <VscJson className="text-[16px] text-yellow-500" />
                <p
                  className={`m-0 p-0 text-[10px] leading-none sm:text-[12px] ${
                    isActive ? "text-white" : "text-slate-300"
                  }`}
                >
                  {el.label}
                </p>
              </span>
            );
          })}
        </div>

        {/* Right spacer + JSON badge — keeps border-b continuing to the right */}
        <div className="flex min-w-0 flex-1 items-center justify-end border-b border-amber-600/60 pr-2 sm:pr-7">
          <p className="rounded-[5px] bg-[#334155] px-1.5 py-0.5 text-center text-[10px] font-bold text-[#94A3B8] sm:px-2 sm:text-[12px]">
            JSON
          </p>
        </div>
      </nav>

      <main className="min-h-[220px] w-full overflow-x-auto px-2 py-3 font-mono text-[10px] leading-6 sm:min-h-[240px] sm:px-4 sm:py-4 sm:text-[13px]">
        {
          isSelected === "krishna" ? <Krishna formatValue={formatValue} />:
                                     <Skills formatValue={formatValue} />
        }
      </main>

      <footer className="flex h-6 w-full items-center justify-end gap-2 rounded-b-xl bg-[#1E293B] text-[10px] font-bold text-slate-500 sm:text-xs">
        <span>UTF-8</span>
        <span aria-hidden="true">·</span>
        <span className="mr-2">JSON</span>
      </footer>
    </div>
  );
};

export default CardIntro;
