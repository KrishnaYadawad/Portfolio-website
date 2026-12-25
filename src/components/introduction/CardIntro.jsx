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
    <div className="flex h-fit w-full flex-col overflow-hidden rounded-xl bg-[#0F172A] shadow-lg shadow-slate-900/15 lg:w-[420px]">
      {/* Removed overflow-hidden and border-b from <nav> */}
      <nav className="flex h-9 w-full items-stretch rounded-t-xl bg-[#1E293B]">
        {/* Left dots — border-b keeps the line under the dots */}
        <span className="flex items-center gap-1 pl-5 pr-3 border-b border-amber-600/60">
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
                className={`flex h-full cursor-pointer items-center gap-1 px-2.5 font-mono transition-colors border-r border-amber-600/60 ${
                  isActive
                    ? "bg-[#0F172A] text-white border-t border-t-amber-500 border-b-0"
                    : "bg-transparent text-slate-400 border-t-2 border-t-transparent border-b border-b-amber-600/60 hover:text-slate-200"
                }`}
              >
                <VscJson className="text-[16px] text-yellow-500" />
                <p
                  className={`m-0 p-0 text-[12px] leading-none ${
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
        <div className="flex flex-1 items-center justify-end border-b border-amber-600/60 pr-3 sm:pr-7">
          <p className="rounded-[5px] bg-[#334155] px-2 py-0.5 text-center text-[12px] font-bold text-[#94A3B8]">
            JSON
          </p>
        </div>
      </nav>

      <main className="overflow-x-auto px-3 py-3 font-mono text-xs leading-6 sm:px-5 sm:py-4 sm:text-[13px] w-125 h-55">
        {
          isSelected === "krishna" ? <Krishna formatValue={formatValue} />:
                                     <Skills formatValue={formatValue} />
        }
      </main>

      <footer className="flex h-6 w-full items-center justify-end gap-2 rounded-b-xl bg-[#1E293B] text-xs font-bold text-slate-500">
        <span>UTF-8</span>
        <span aria-hidden="true">·</span>
        <span className="mr-2">JSON</span>
      </footer>
    </div>
  );
};

export default CardIntro;
