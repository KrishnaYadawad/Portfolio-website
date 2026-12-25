const skills = [
  { key: "Languages", value: "Python, JavaScript" },
  { key: "Backend", value: "FastAPI, Django, REST API" },
  { key: "Security", value: "JWT, RBAC, OAuth" },
  { key: "Frontend", value: "React JS, HTML5, CSS3, TailwindCSS" },
  { key: "Databases", value: "MySQL, Postgres SQL, DBMS Concepts" },
  { key: "Tools", value: "Git and GitHub, VS Code, Postman" },
];
const Skills = ({ formatValue }) => {
  return (
    <div>
      <div className="flex">
        <span className="mr-5 w-4 shrink-0 text-right text-slate-500">1</span>
        <span className="text-slate-400">{"{"}</span>
      </div>
      {skills.map(({ key, value }, index) => (
        <div className="flex" key={key}>
          <span className="mr-5 w-4 shrink-0 text-right text-slate-500">
            {index + 1}
          </span>
          <span className="min-w-0 wrap-break">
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
            {index < skills.length - 1 && (
              <span className="text-slate-300">,</span>
            )}
          </span>
        </div>
      ))}
      <div className="flex">
        <span className="mr-5 w-4 shrink-0 text-right text-slate-500">
          {skills.length + 2}
        </span>
        <span className="text-slate-400">{"}"}</span>
      </div>
    </div>
  );
};

export default Skills;
