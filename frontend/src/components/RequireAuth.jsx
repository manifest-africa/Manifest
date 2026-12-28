import { Navigate, Outlet } from "react-router";
import { useMe } from "../hooks/useMe.js";

export default function RequireAuth() {
  const { data: user, isPending } = useMe();

  if (isPending) return <p className="p-8 text-text-secondary">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}