import { useState } from "react";
import { IoSunnyOutline, IoSunnySharp } from "react-icons/io5";
import { VscHome } from "react-icons/vsc";
import { TbBrandLeetcode } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";

const NavBar = () => {
  let [isOpen, setOpen] = useState(false);
  let [isDark, setDark] = useState(false);
  let [isHoverd, setHoverd] = useState(null);

  let handleContactClick = (e) => {
    e.preventDefault();
    setOpen(!isOpen);
  };
  let hoverEffect = (name) => ({
    onMouseEnter: () => setHoverd(name),
    onMouseLeave: () => setHoverd(null),
    style: {
      transform: isHoverd === name ? "scale(1.05)" : "scale(1)",
      transition: "transform 0.25s ease-in",
    },
  });
  return (
    <div>
      <nav className="sticky mt-2 flex h-[60px] w-full items-center justify-center gap-2 px-3 text-base font-normal sm:gap-4 sm:px-5 lg:mt-[10px] lg:gap-[200px] lg:px-0 lg:text-[20px]">
        <span className="hidden w-[300px] shrink-0 lg:block"></span>
        <div className="flex w-full min-w-0 items-center justify-between rounded-[50px] border border-[rgba(255,255,255,0.75)] bg-[rgba(255,255,255,0.15)] px-3 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-[12px] backdrop-saturate-[180%] sm:w-[75%] sm:px-6 lg:w-[45%] lg:min-w-[340px] lg:px-8">
          <a
            className="bg-transparent text-black no-underline"
            href="#"
            {...hoverEffect("home")}
          >
            <VscHome size={26} />
          </a>
          <a
            href="https://leetcode.com/u/krishnayadawad2904/"
            target="_blank"
            className="bg-transparent text-black no-underline"
            {...hoverEffect("leetcode")}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "2px" }}>
              <TbBrandLeetcode size={22} />
              <span className="hidden sm:inline">Leetcode</span>
            </span>
          </a>
          <a
            href="https://github.com/KrishnaYadawad"
            target="_blank"
            className="bg-transparent text-black no-underline"
            {...hoverEffect("github")}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <FaGithub size={22} />
              <span className="hidden sm:inline">github</span>
            </span>
          </a>
          <a
            className="bg-transparent text-black no-underline"
            href="#contact"
            onClick={handleContactClick}
            {...hoverEffect("contact")}
          >
            Contact
          </a>
        </div>
        <span className="flex shrink-0 justify-end lg:w-[300px]">
          <div className="m-2 lg:m-5"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            onClick={() => setDark(!isDark)}
          >
            <span
              style={{
                display: "inline-flex",
                transform: `rotate(${isDark ? 180 : 0}deg)`,
                transition: "transform 1.3s ease, color 1.3s ease",
                color: isDark ? "gold" : "#333",
              }}
            >
              {isDark ? (
                <IoSunnySharp size={34} className="h-7 w-7 lg:h-[34px] lg:w-[34px]" color="inherit" />
              ) : (
                <IoSunnyOutline size={34} className="h-7 w-7 lg:h-[34px] lg:w-[34px]" color="inherit" />
              )}
            </span>
            <p className="hidden text-sm sm:block">{isDark ? "Light" : "Dark"}</p>
          </div>
        </span>
      </nav>

      {isOpen && (
        <div className="mt-8 flex w-full items-center justify-center px-4 sm:mt-12 lg:mt-[100px] lg:h-[400px]">
          <div className="flex h-fit w-full max-w-[400px] flex-col gap-5 rounded-[15px] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] sm:p-[30px]">
            <h1 style={{ textAlign: "center", fontWeight: "100" }}>
              Contact Me
            </h1>
            <div className="flex flex-col gap-[5px]">
              <label htmlFor="name">Name:</label>
              <input type="text" placeholder="Enter name" required={true} />
            </div>
            <div className="flex flex-col gap-[5px]">
              <label htmlFor="designation">Enter your role:</label>
              <input type="text" placeholder="Ex: SDE-1" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <label htmlFor="email">Email</label>
              <input type="text" placeholder="yourname@gmail.com" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <label htmlFor="desc">Enter Your Message:</label>
              <textarea
                type="text"
                placeholder="Enter Message..."
                rows={5}
                className="text-base"
              />
            </div>
            <div className="text-center">
              <button
                className="w-fit rounded-[5px] border-0 px-[10px] py-[3px] text-center text-[20px]"
                onClick={() => setOpen(false)}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
