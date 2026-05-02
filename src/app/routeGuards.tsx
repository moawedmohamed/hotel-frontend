import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/store/authStore";

interface RouteGuardProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: RouteGuardProps) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  console.log(isAuthenticated)
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};

export const PublicRoute = ({ children }: RouteGuardProps) => {
  return <>{children}</>;
};
