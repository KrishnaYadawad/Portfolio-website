import { useEffect, useMemo, useState } from "react";

const TypedJson = ({ entries, formatValue, indentSize = 2 }) => {
  const lines = useMemo(() => {
    const unpositioned = [
      { number: 1, segments: [{ text: "{", className: "text-slate-400" }] },
      ...entries.map(({ key, value }, index) => ({
        number: index + 2,
        segments: [
          { text: " ".repeat(indentSize), className: "text-slate-300" },
          { text: `"${key}"`, className: "text-sky-300" },
          { text: ": ", className: "text-slate-300" },
          {
            text: formatValue(value),
            className: typeof value === "boolean" ? "text-purple-300" : "text-emerald-300",
          },
          ...(index < entries.length - 1
            ? [{ text: ",", className: "text-slate-300" }]
            : []),
        ],
      })),
      { number: entries.length + 2, segments: [{ text: "}", className: "text-slate-400" }] },
    ];

    let offset = 0;
    return unpositioned.map((line) => {
      const length = line.segments.reduce((total, segment) => total + segment.text.length, 0);
      const positionedLine = { ...line, start: offset, length };
      offset += length;
      return positionedLine;
    });
  }, [entries, formatValue, indentSize]);
  const totalCharacters = lines.reduce((total, line) => total + line.length, 0);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    setVisibleCharacters(0);
  }, [totalCharacters]);

  useEffect(() => {
    if (visibleCharacters >= totalCharacters) return undefined;
    const typingTimer = window.setTimeout(() => {
      setVisibleCharacters((current) => current + 1);
    }, 14);
    return () => window.clearTimeout(typingTimer);
  }, [totalCharacters, visibleCharacters]);

  return (
    <div aria-label="JSON data" aria-live="off">
      {lines.map((line, lineIndex) => {
        const shownCharacters = Math.max(
          0,
          Math.min(line.length, visibleCharacters - line.start),
        );
        if (visibleCharacters < line.start) return null;

        const isTypingHere =
          visibleCharacters < line.start + line.length ||
          (lineIndex === lines.length - 1 && visibleCharacters === totalCharacters);
        let remaining = shownCharacters;

        return (
          <div className="flex min-w-0" key={line.number}>
            <span className="mr-5 w-4 shrink-0 text-right text-slate-500">
              {line.number}
            </span>
            <span className="min-w-0 wrap-break-word">
              {line.segments.map((segment, index) => {
                const text = segment.text.slice(0, remaining);
                remaining = Math.max(0, remaining - segment.text.length);
                return text ? (
                  <span className={segment.className} key={`${line.number}-${index}`}>
                    {text}
                  </span>
                ) : null;
              })}
              {isTypingHere && (
                <span
                  aria-hidden="true"
                  className={`ml-px inline-block h-[1.2em] translate-y-[0.3em] border-l-2 border-white ${
                    visibleCharacters === totalCharacters ? "typing-cursor" : ""
                  }`}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default TypedJson;
