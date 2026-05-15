import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetProfile } from "../features/auth/hooks/useGetProfile";
import { useAuthStore } from "../features/auth/store/authStore";

interface RouteGuardProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: RouteGuardProps) => {
  const token = useAuthStore((state) => state.token);
  const clearSession = useAuthStore((state) => state.clearSession);
  const { isLoading, isError } = useGetProfile();

  useEffect(() => {
    if (isError) {
      clearSession();
    }
  }, [isError, clearSession]);

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  if (isError) {
    return <Navigate to="/auth" replace />;
  }

  if (isLoading) {
    return null;
  }

  return <>{children}</>;
};

export const VerifiedRoute = ({ children }: RouteGuardProps) => {
  const token = useAuthStore((state) => state.token);
  const isAccountVerified = useAuthStore((state) => state.isAccountVerified);
  const clearSession = useAuthStore((state) => state.clearSession);
  const { isLoading, isError } = useGetProfile();

  useEffect(() => {
    if (isError) {
      clearSession();
    }
  }, [isError, clearSession]);

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  if (isError) {
    return <Navigate to="/auth" replace />;
  }

  if (isLoading) {
    return null;
  }

  if (!isAccountVerified) {
    return (
      <Navigate
        to="/auth"
        replace
        state={{
          notice: "Please verify your email using the link we sent you.",
        }}
      />
    );
  }

  return <>{children}</>;
};

export const PublicRoute = ({ children }: RouteGuardProps) => {
  return <>{children}</>;
};

export const AdminRoute = ({ children }: RouteGuardProps) => {
  const user = useAuthStore((state) => state.user);
  console.log(user);
  if (!user || user.userType !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
