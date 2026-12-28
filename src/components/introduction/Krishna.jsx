import TypedJson from "./TypedJson";

const introData = [
  { key: "status", value: "Open to entry-level roles" },
  { key: "availability", value: "Immediate" },
  { key: "college", value: "SDMCET, Dharwad" },
  { key: "education", value: "B.E. CSE (2026)" },
  { key: "building", value: "FastAPI, ReactJS, Applied AI" },
];

const Krishna = ({ formatValue }) => (
  <TypedJson entries={introData} formatValue={formatValue} />
);

export default Krishna;
