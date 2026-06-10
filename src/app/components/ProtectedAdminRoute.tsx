import { Navigate, Outlet } from "react-router";
import { isAdminLoggedIn } from "../hooks/useAdminAuth";

export function ProtectedAdminRoute() {
  if (!isAdminLoggedIn()) return <Navigate to="/admin/login" replace />;
  return <Outlet />;
}
