import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation();
  const token = localStorage.getItem("accessToken");

  if (!token) <Navigate to={`/auth/${location.pathname}`} />;

  return children;
}
