import TypedJson from "./TypedJson";

const skills = [
  { key: "Languages", value: "Python, JavaScript" },
  { key: "Backend", value: "FastAPI, Django, REST API" },
  { key: "Security", value: "JWT, RBAC, OAuth" },
  { key: "Frontend", value: "React JS, HTML5, CSS3, TailwindCSS" },
  { key: "Databases", value: "MySQL, Postgres SQL, DBMS Concepts" },
  { key: "Tools", value: "Git and GitHub, VS Code, Postman" },
];

const Skills = ({ formatValue }) => (
  <TypedJson entries={skills} formatValue={formatValue} />
);

export default Skills;
