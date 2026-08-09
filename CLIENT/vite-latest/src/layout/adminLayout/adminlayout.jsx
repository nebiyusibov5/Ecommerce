import AdminNavbar from "./adminNavbar"
import AdminFooter from "./adminFooter"
import { Outlet } from "react-router-dom"

const adminlayout = () => {
  return (
    <div>
      <AdminNavbar></AdminNavbar>
      <Outlet></Outlet>
      <AdminFooter></AdminFooter>
    </div>
  )
}

export default adminlayout
