
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardCustomer from "./pages/customer/DashboardCustomer";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import DashboardBadmin from "./pages/badmin/DashboardBadmin";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomerLayout from "./pages/customer/CustomerLayout";
import LandingPage from "./pages/LandingPage";
import AuthLayout from "./components/AuthLayout";

// This small component defines the layout for all logged-in dashboard pages
const DashboardLayout = () => (
  <>
    <Navbar />
    <div className="container my-4">
      <Outlet />
    </div>
  </>
);

export default function App() {
  return (
    
    <Routes>
      {/* Group 1: Landing Page (has its own design) */}
      <Route path="/" element={<LandingPage />} />

      {/* Group 2: Login/Register pages (use the special full-screen layout) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Group 3: All dashboard pages now use the standard DashboardLayout */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/customer/*"
          element={
            <ProtectedRoute roles={["CUSTOMER"]}>
              <CustomerLayout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/badmin/*"
          element={
            <ProtectedRoute roles={["BADMIN"]}>
              <DashboardBadmin />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Fallback for unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}