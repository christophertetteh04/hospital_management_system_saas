import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../lib/store/auth.store";
import type { Role } from "../types/medical";

const dashboardByRole: Record<Role, string> = {
  PATIENT: "/patient",
  DOCTOR: "/doctor",
  ADMIN: "/admin",
};

export default function ProtectedRoute({
  role,
  children,
}: {
  role: Role;
  children: JSX.Element;
}) {
  const location = useLocation();
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!user || user.role !== role) {
    return <Navigate to={user?.role ? dashboardByRole[user.role] : "/"} replace />;
  }

  return children;
}
