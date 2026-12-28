import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import NavBar from "../components/navbar/NavBar"

const Layout = () => {
  const [isDark, setIsDark] = useState(
    () => window.localStorage.getItem("portfolio-theme") === "dark",
  )

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", isDark ? "dark" : "light")
  }, [isDark])

  return (
    <div className="app-shell" data-theme={isDark ? "dark" : "light"}>
      <NavBar isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <Outlet />
    </div>
  )
}

export default Layout
