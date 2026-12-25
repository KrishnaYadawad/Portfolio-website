
const introData = [
  { key: "status", value: "Open to entry-level roles" },
  { key: "availability", value: "Immediate" },
  { key: "college", value: "SDMCET, Dharwad" },
  { key: "education", value: "B.E. CSE (2026)" },
  { key: "building", value: "FastAPI, ReactJS, Applied AI" },
];

const Krishna = ({ formatValue }) => {
  return (
    <div>
      <div className="flex">
        <span className="mr-5 w-4 shrink-0 text-right text-slate-500">1</span>
        <span className="text-slate-400">{"{"}</span>
      </div>
      {introData.map(({ key, value }, index) => (
        <div className="flex" key={key}>
          <span className="mr-5 w-4 shrink-0 text-right text-slate-500">
            {index + 1}
          </span>
          <span className="min-w-0 break-words">
            <span className="text-sky-300">&quot;{key}&quot;</span>
            <span className="text-slate-300">: </span>
            <span
              className={
                typeof value === "boolean"
                  ? "text-purple-300"
                  : "text-emerald-300"
              }
            >
              {formatValue(value)}
            </span>
            {index < introData.length - 1 && (
              <span className="text-slate-300">,</span>
            )}
          </span>
        </div>
      ))}
      <div className="flex">
        <span className="mr-5 w-4 shrink-0 text-right text-slate-500">
          {introData.length + 2}
        </span>
        <span className="text-slate-400">{"}"}</span>
      </div>
    </div>
  );
}

export default Krishna
