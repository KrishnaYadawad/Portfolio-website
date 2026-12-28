import { Reveal } from "@awesome-reveal/react";
import CardIntro from "./CardIntro";
// import { LuConstruction } from "react-icons/lu";
const Introduction = () => {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:mt-16 sm:px-6 lg:mt-24 lg:px-8">
      {/* <div className="mb-10 flex h-8 w-full items-center justify-center gap-2 bg-[var(--notice-background)] text-[var(--notice-text)]">
        <LuConstruction size={30} strokeWidth={1.2} />
        <p style={{ fontSize: "24px" }}>Work in Progress...</p>
      </div> */}

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center md:gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left xl:gap-16">
        <Reveal from="left" duration={3000}>
          <div className="w-full min-w-0 lg:flex-1">
          <h1 className="mt-1 pt-1 text-[clamp(2rem,7vw,3.4rem)] font-normal leading-tight text-(--accent-color)">
            <span className="block"><span className="text-[clamp(1.75rem,5vw,2.5rem)] font-extralight text-(--text-primary)">Hi, I am</span></span>
            <span className="m-0 block p-0 text-[clamp(2.8rem,10vw,4.5rem)]">Krishna R Y</span>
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
              Downlaod Resume
            </a>
          </div>
          </div>
        </Reveal>
        <div className="w-full max-w-[420px] lg:w-[min(46%,420px)] lg:shrink-0">
          <CardIntro />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
