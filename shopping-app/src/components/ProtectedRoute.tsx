// components/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const loc = useLocation();

  if (loading) return <div className="px-6 py-16">Loading…</div>;
  if (!user) return <Navigate to={`/account?redirect=${encodeURIComponent(loc.pathname + loc.search)}`} replace />;

  return <Outlet />;
}
