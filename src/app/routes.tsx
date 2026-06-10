import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { UMKMDetail } from "./components/UMKMDetail";
import { ProtectedAdminRoute } from "./components/ProtectedAdminRoute";
import { AdminLayout } from "./layouts/AdminLayout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminUMKM } from "./pages/admin/AdminUMKM";
import { AdminMenu } from "./pages/admin/AdminMenu";
import { AdminMaster } from "./pages/admin/AdminMaster";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
    ],
  },
  {
    path: "/umkm/:id",
    Component: UMKMDetail,
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: ProtectedAdminRoute,
    children: [
      {
        Component: AdminLayout,
        children: [
          { index: true, element: <Navigate to="/admin/dashboard" replace /> },
          { path: "dashboard", Component: AdminDashboard },
          { path: "umkm", Component: AdminUMKM },
          { path: "menu", Component: AdminMenu },
          { path: "master", Component: AdminMaster },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
