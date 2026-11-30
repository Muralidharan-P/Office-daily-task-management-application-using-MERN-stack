import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Authentication Pages
import Login from "../pages/auth/Login.jsx";

// Dashboard Pages
import SuperAdminDashboard from "../pages/super-admin/Dashboard.jsx";
import TeamAdminDashboard from "../pages/team-admin/Dashboard.jsx";
import MemberDashboard from "../pages/member/Dashboard.jsx";

// Common Pages
import DesignSystem from "../pages/DesignSystem.jsx";
import NotFound from "../pages/NotFound.jsx";

function AppRoutes() {
  return (
    <Routes>

      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Authentication */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Super Admin */}
      <Route
        path="/super-admin/dashboard"
        element={<SuperAdminDashboard />}
      />

      {/* Team Admin */}
      <Route
        path="/team-admin/dashboard"
        element={<TeamAdminDashboard />}
      />

      {/* Team Member */}
      <Route
        path="/member/dashboard"
        element={<MemberDashboard />}
      />

      {/* Design System */}
      <Route
        path="/design-system"
        element={<DesignSystem />}
      />

      {/* Page Not Found */}
      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;