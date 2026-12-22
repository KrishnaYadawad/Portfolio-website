import { Reveal } from "@awesome-reveal/react";
import CardIntro from "./CardIntro";
import { LuConstruction } from "react-icons/lu";
const Introduction = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center px-5 mt-10 sm:gap-12 md:px-8  lg:px-0">
      <div className="w-full h-8 bg-blue-300 mb-10 flex items-center justify-center gap-2">
        <LuConstruction size={30} strokeWidth={1.2} />
        <p style={{fontSize:'24px'}}>Work in Progress...</p>
      </div>

      <div className="w-full max-w-xl text-center lg:w-auto lg:max-w-none lg:text-left flex gap-40">
        <Reveal from="left" duration={3000}>
          <h1 className="text-2xl font-extralight text-[#111827] sm:text-3xl lg:text-[30px]">
            Hi,
          </h1>
          <h1 className="mt-1 pt-1 text-4xl font-normal leading-tight text-[#C2410C] sm:text-5xl lg:mt-[5px] lg:pt-[7px] lg:text-[55px]">
            <span className="block">I am</span>
            <span className="block">Krishna R Y</span>
          </h1>
          <h4 className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-gray-600 sm:gap-x-5 sm:text-base lg:mt-0 lg:flex-nowrap lg:justify-start lg:gap-[20px]">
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
          <div className="mt-8">
            <a
              href="/files/krishna_resume_new.pdf"
              download="krishna_yadawad_resume.pdf"
              className="inline-block rounded-2xl bg-[#0F172A] px-4 py-3 text-lg text-white sm:py-4 sm:text-2xl"
            >
              Downlaod Resume
            </a>
          </div>
        </Reveal>
        <div className="w-full max-w-[420px] lg:w-auto lg:max-w-none">
          <CardIntro />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
