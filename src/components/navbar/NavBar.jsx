import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoSunnyOutline, IoSunnySharp } from "react-icons/io5";
import { VscHome } from "react-icons/vsc";
import { TbBrandLeetcode } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";

const NavBar = ({ isDark, onToggleTheme }) => {
  const location = useLocation();
  let [isHoverd, setHoverd] = useState(null);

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
        <div className="flex w-full min-w-0 items-center justify-between rounded-[50px] border border-[var(--border-color)] bg-[var(--surface-background)]/80 px-3 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-[12px] backdrop-saturate-[180%] sm:w-[75%] sm:px-6 lg:w-[45%] lg:min-w-[340px] lg:px-8">
          <Link
            className="bg-transparent text-[var(--text-primary)] no-underline"
            to="/"
            {...hoverEffect("home")}
          >
            <VscHome size={26} />
          </Link>
          <a
            href="https://leetcode.com/u/krishnayadawad2904/"
            target="_blank"
            className="bg-transparent text-[var(--text-primary)] no-underline"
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
            className="bg-transparent text-[var(--text-primary)] no-underline"
            {...hoverEffect("github")}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <FaGithub size={22} />
              <span className="hidden sm:inline">github</span>
            </span>
          </a>
          <Link
            className="bg-transparent text-[var(--text-primary)] no-underline"
            to={location.pathname === "/contact" ? "/" : "/contact"}
            {...hoverEffect("contact")}
          >
            Contact
          </Link>
        </div>
        <span className="flex shrink-0 justify-end lg:w-[300px]">
          <div
            className="m-2 lg:m-5 cursor-pointer select-none"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle dark mode"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onToggleTheme();
              }
            }}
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
                <IoSunnySharp
                  size={34}
                  className="h-7 w-7 lg:h-[34px] lg:w-[34px]"
                  color="inherit"
                />
              ) : (
                <IoSunnyOutline
                  size={34}
                  className="h-7 w-7 lg:h-[34px] lg:w-[34px]"
                  color="inherit"
                />
              )}
            </span>
            <p className="hidden text-sm sm:block">
              {isDark ? "Light" : "Dark"}
            </p>
          </div>
        </span>
      </nav>
    </div>
  );
};

export default NavBar;
