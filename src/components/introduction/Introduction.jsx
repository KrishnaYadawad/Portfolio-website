import { Reveal } from "@awesome-reveal/react";
import CardIntro from "./CardIntro";
import { useEffect, useState } from "react";
// import { LuConstruction } from "react-icons/lu";


const Introduction = () => {
  const name = "Krishna R Y";
  const [typedCharacters, setTypedCharacters] = useState(0);

  useEffect(() => {
    if (typedCharacters >= name.length) return undefined;

    const typingTimer = window.setTimeout(() => {
      setTypedCharacters((current) => current + 1);
    }, 150);

    return () => window.clearTimeout(typingTimer);
  }, [name.length, typedCharacters]);

  return (
    <div className="mx-auto mt-8 flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:mt-16 sm:px-6 lg:mt-24 lg:px-8">

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center md:gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left xl:gap-16">
          <div className="w-full min-w-0 lg:flex-1">
          <h1 className="mt-1 pt-1 text-[clamp(2rem,7vw,3.4rem)] font-normal leading-tight text-(--accent-color)">
            <Reveal from="left" duration={600}>
            <span className="block"><span className="text-[clamp(1.75rem,5vw,2.5rem)] font-extralight text-(--text-primary)">Hi, I am</span></span>
            </Reveal>
            <span
              aria-label={name}
              className="m-0 block min-h-[1.1em] p-0 text-[clamp(2.8rem,10vw,4.5rem)]"
            >
              <span aria-hidden="true">{name.slice(0, typedCharacters)}</span>
              <span
                aria-hidden="true"
                className={`ml-1 inline-block h-[0.8em] translate-y-[0.08em] border-l-2 border-current ${
                  typedCharacters === name.length ? "typing-cursor" : ""
                }` }
              />
            </span>
          </h1>
          <h4 className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-(--text-secondary) sm:gap-x-4 sm:text-base lg:justify-start">
            <span>Python</span>
            <span aria-hidden="true">·</span>
            <span>FastAPI</span>
            <span aria-hidden="true">·</span>
            <span>SQL</span>
            <span aria-hidden="true">·</span>
            <span>React JS</span>
            <span aria-hidden="true">·</span>
            <span>Applied AI</span>
          </h4>
          <div className="mt-6 sm:mt-8">
            <a
              href="/files/krishna_resume_new.pdf"
              download="krishna_yadawad_resume.pdf"
              className="inline-block rounded-2xl border border-amber-400/60 bg-slate-900 px-4 py-2 text-base text-white duration-200 hover:bg-slate-800 sm:px-6 sm:py-3 sm:text-xl"
            >
              Download Resume
            </a>
          </div>
          </div>
        <div className="w-full max-w-[420px] lg:w-[min(46%,420px)] lg:shrink-0">
          <CardIntro />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
