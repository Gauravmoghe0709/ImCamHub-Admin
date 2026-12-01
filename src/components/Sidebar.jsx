import { useState, useEffect } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  House,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  Users,
  X,
  TableOfContentsIcon,
  MessageSquare
  
} from "lucide-react"
import { useAuth } from "../context/AuthContext"
import * as authApi from "../services/authApi"
import * as bookingEnquiryApi from "../services/BookDemopage services/bookingEnquiryApi"
import { toast } from "../utils/toast"

const navigationItems = [
  { label: "Home", to: "/home", icon: House },
   { label: "Admin Dashboard", to: "/adminpage", icon: LayoutDashboard },
  { label: "Caseworker Portal", to: "/caseworker", icon: Users },
  { label: "Individual Portal ", to: "/individual-Portal", icon: Users },
   { label: "Organizations Portal", to: "/organizations-Portal", icon: BriefcaseBusiness },
     { label: "Solutions Page", to: "/solutions", icon: Lightbulb },
  { label: "Pricing Page", to: "/pricing", icon: CreditCard },
  { label: "Book Demo Page", to: "/demo", icon: CalendarDays },
  { label: "Footer", to: "/footer", icon: TableOfContentsIcon },
  { label: "Booking Enquiry", to: "/booking-enquiry", icon: MessageSquare, badge: true },
]

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [hasNewEnquiry, setHasNewEnquiry] = useState(false)
  const navigate = useNavigate()
  const { logout, token } = useAuth()

  // Check for new enquiries periodically
  useEffect(() => {
    if (!token) return

    const checkForNewEnquiries = async () => {
      try {
        const response = await bookingEnquiryApi.getAllBookingEnquiries(token)
        const enquiries = response.data || []
        const hasNew = enquiries.some((e) => e.status === "New")
        setHasNewEnquiry(hasNew)
      } catch (error) {
        console.error("Failed to check for new enquiries:", error)
      }
    }

    // Check immediately
    checkForNewEnquiries()

    // Set up interval to check every 30 seconds
    const interval = setInterval(checkForNewEnquiries, 30000)

    return () => clearInterval(interval)
  }, [token])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await authApi.logout()
      logout()
      toast.success("Logged out successfully")
      navigate("/login", { replace: true })
    } catch (error) {
      toast.error(error.message || "Logout failed")
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        className="fixed left-4 top-4 z-30 inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-500 text-white shadow-lg shadow-blue-950/10 transition hover:bg-blue-50 hover:text-blue-700 md:hidden"
      >
        <Menu size={20} />
      </button>

      {isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[1px] md:hidden"
        />
      )}

      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-[#0b1f3a] text-white transition-transform duration-200 ease-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
              <span className="text-xl font-bold text-white">I</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-100">ImCam Hub</p>
              <p className="mt-0.5 text-xs text-slate-400">Admin Portal</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-700 md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="space-y-1">
            {navigationItems.map(({ label, to, icon: Icon, badge }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors relative ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20 [&>svg]:text-white"
                      : "text-slate-200 hover:bg-blue-50 hover:text-blue-700 [&>svg]:text-slate-500 hover:[&>svg]:text-blue-600"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>{label}</span>
                {badge && hasNewEnquiry && (
                  <span className="absolute right-3 h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" title="New enquiries available" />
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="shrink-0 border-t border-slate-200 p-3">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="group flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut size={18} strokeWidth={1.9} aria-hidden="true" className="text-rose-500 transition-colors group-hover:text-rose-600" />
            <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar