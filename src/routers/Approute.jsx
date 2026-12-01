import { Routes, Route } from "react-router-dom"
import AdminLayout from "../components/AdminLayout"
import ProtectedRoute from "../components/ProtectedRoute"
import Home from "../Pages/Homepage"
import AdminDashboard from "../Pages/FeaturesPages/AdminDashboard"
import SponsorPortal from "../Pages/FeaturesPages/SponsorPortal"
import Login from "../Pages/Login"
import CaseWorkerPortal from "../Pages/FeaturesPages/CaseWorkerPortal"
import ClientPortal from "../Pages/FeaturesPages/ClientPortal"
import PricingPage from "../Pages/PricingPage"
import SolutionsPage from "../Pages/SolutionsPage"
import BookDemoPage from "../Pages/BookDemo"
import BookingEnquiry from "../Pages/BookingEnquiry"
import Footerpage from "../Pages/Footerpage"


const Approute = () => {
  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route path="/home" element={<Home />} />
          <Route path="/adminpage" element={<AdminDashboard />} />
          <Route path="/organizations-Portal" element={<SponsorPortal />} />
          <Route path="/caseworker" element={<CaseWorkerPortal />} />
          <Route path="/individual-Portal" element={<ClientPortal />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/demo" element={<BookDemoPage />} />
          <Route path="/booking-enquiry" element={<BookingEnquiry />} />
          <Route path="/footer" element={<Footerpage />} />
        </Route>
    </Routes>
  )
}

export default Approute