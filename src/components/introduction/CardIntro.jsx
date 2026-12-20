import { VscJson } from "react-icons/vsc";

const introData = [
  { key: "status", value: "Open to entry-level roles" },
  { key: "availability", value: "Immediate" },
  { key: "college", value: "SDMCET, Dharwad" },
  { key: "education", value: "B.E. CSE (2026)" },
  { key: "building", value: ["FastAPI","ReactJS","Applied AI"] },
];

const formatValue = (value) =>
  typeof value === "string" ? `"${value}"` : JSON.stringify(value);

const CardIntro = () => {
  
  return (
    <div className="flex h-fit w-full flex-col overflow-hidden rounded-xl bg-[#0F172A] lg:w-[420px]">
      <nav className="bg-[#1E293B] h-9 rounded-t-xl flex items-center gap-3 w-full">
        <span className="flex gap-1 ml-5">
          <div className="h-3.5 w-3.5 bg-[#FF5F56] rounded-full"></div>
          <div className="h-3.5 w-3.5 bg-[#FFBD2E] rounded-full"></div>
          <div className="h-3.5 w-3.5 bg-[#27C93F] rounded-full"></div>
        </span>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center bg-[#0F172A] gap-x-0.5 p-2 mt-3.5 rounded-t-[7px]">
            <VscJson className="text-yellow-500 text-[16px]" />
            <p className="text-slate-300 text-[12px]">krishna.json</p>
          </div>

          <p className="mr-3 rounded-[5px] bg-[#334155] px-2 py-0.5 text-center text-[12px] font-bold text-[#94A3B8] sm:mr-7">
            JSON
          </p>
        </div>
      </nav>
      <main className="overflow-x-auto px-3 py-3 font-mono text-xs leading-6 sm:px-5 sm:py-4 sm:text-[13px]">
        <div className="flex">
          <span className="mr-5 w-4 shrink-0 text-right text-slate-500">1</span>
          <span className="text-slate-400">{"{"}</span>
        </div>
          {introData.map(({ key, value }, index) => (
            <div className="flex" key={key}>
              <span className="mr-5 w-4 shrink-0 text-right text-slate-500">{index + 2}</span>
              <span className="min-w-0 break-words">
              <span className="text-sky-300">&quot;{key}&quot;</span>
              <span className="text-slate-300">: </span>
              <span className={typeof value === "boolean" ? "text-purple-300" : "text-emerald-300"}>
                {formatValue(value)}
              </span>
              {index < introData.length - 1 && <span className="text-slate-300">,</span>}
              </span>
            </div>
          ))}
        <div className="flex">
          <span className="mr-5 w-4 shrink-0 text-right text-slate-500">{introData.length + 2}</span>
          <span className="text-slate-400">{"}"}</span>
        </div>
      </main>
      <footer className="bg-[#1E293B] rounded-b-xl w-full h-6 flex items-center justify-end text-slate-500 text-xs font-bold gap-2">
        <span>UTF-8</span>
        <span aria-hidden="true">·</span>
        <span className="mr-2">JSON</span>
      </footer>
    </div>
  );
};

export default CardIntro;
