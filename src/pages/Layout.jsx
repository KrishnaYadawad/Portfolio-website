import { useState } from "react"
import { Outlet } from "react-router-dom"
import NavBar from "../components/navbar/NavBar"

const Layout = () => {
  const [isDark, setIsDark] = useState(false)

  return (
    <div className="app-shell" data-theme={isDark ? "dark" : "light"}>
      <NavBar isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <Outlet />
    </div>
  )
}

export default Layout
