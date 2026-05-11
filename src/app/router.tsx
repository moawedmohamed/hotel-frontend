import { createBrowserRouter } from "react-router-dom";
import { AuthPage } from "../pages/auth";
import { HomePage } from "../pages/home";
import { ContactPage } from "../pages/contact";
import { RouteErrorPage } from "../pages/error";
import { NotFoundPage } from "../pages/not-found";
import { VerifyEmailPage } from "../features/auth/components/VerifyEmail";
import { ProtectedRoute, PublicRoute } from "./routeGuards";
import Layout from "../pages/home/components/Layout";
import SuitePage from "../pages/suite/SuitePage";
import RoomDetailsPage from "../pages/suite/RoomDetailsPage";
import { ProfilePage } from "../pages/profile";
import {
  PaymentCancelPage,
  PaymentFailedPage,
  PaymentSuccessPage,
} from "../pages/payment";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "auth",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        ),
      },
      {
        path: "auth/verify-email",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <VerifyEmailPage />
          </PublicRoute>
        ),
      },
      {
        path: "contact",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <ContactPage />
          </PublicRoute>
        ),
      },
      {
        path: "rooms",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <SuitePage />
          </PublicRoute>
        ),
      },
      {
        path: "profile",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "payments/failed",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <PaymentFailedPage />
          </PublicRoute>
        ),
      },
      {
        path: "room/:roomId",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <RoomDetailsPage />
          </PublicRoute>
        ),
      },
      {
        path: "experience",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <ContactPage />
          </PublicRoute>
        ),
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
