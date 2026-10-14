import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

const AdminLayout = () => {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-white">
      <Sidebar />
      <main className="min-h-dvh pt-16 md:ml-64 md:pt-0">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout