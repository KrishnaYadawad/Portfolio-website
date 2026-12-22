import { Outlet } from "react-router-dom"
import NavBar from "../components/navbar/NavBar"

const Layout = () => {
  return (
    <div>
      <NavBar />
      {/* <BannerConstruction/> */}
      <Outlet />
    </div>
  )
}

export default Layout
