import { createBrowserRouter, Navigate } from "react-router-dom";
import { AuthPage } from "../pages/auth";
import { HomePage } from "../pages/home";
import { ContactPage } from "../pages/contact";
import { RouteErrorPage } from "../pages/error";
import { VerifyEmailPage } from "../features/auth/components/VerifyEmail";
import { ProtectedRoute, PublicRoute } from "./routeGuards";
import Layout from "../pages/home/components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        path: "/",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/auth",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        ),
      },
      {
        path: "/auth/verify-email",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <VerifyEmailPage />
          </PublicRoute>
        ),
      },
      {
        path: "/contact",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <ContactPage />
          </PublicRoute>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/auth" replace />,
      },
    ],
  },
]);
