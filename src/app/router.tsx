import { createBrowserRouter } from "react-router-dom";
import { AuthPage } from "../pages/auth";
import { HomePage } from "../pages/home";
import { ContactPage } from "../pages/contact";
import { AboutPage } from "../pages/about";
import { RouteErrorPage } from "../pages/error";
import { NotFoundPage } from "../pages/not-found";
import { VerifyEmailPage } from "../features/auth/components/VerifyEmail";
import { AdminRoute, ProtectedRoute, PublicRoute } from "./routeGuards";
import Layout from "../pages/home/components/Layout";
import SuitePage from "../pages/suite/SuitePage";
import RoomDetailsPage from "../pages/suite/RoomDetailsPage";
import { ProfilePage } from "../pages/profile";
import {
  PaymentCancelPage,
  PaymentFailedPage,
  PaymentSuccessPage,
} from "../pages/payment";
import { AdminDashboardPage } from "../pages/admin/dashboard";
import { AdminReservationsPage } from "../pages/admin/reservations";
import { AdminRoomsPage } from "../pages/admin/rooms";
import { AdminReportsPage } from "../pages/admin/reports";
import { AdminGuestsPage } from "../pages/admin/guests";
import { AdminPaymentsPage } from "../pages/admin/payments";
import { AdminUsersPage } from "../pages/admin/users";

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
          <PublicRoute>
            <HomePage />
          </PublicRoute>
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
        path: "about",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <AboutPage />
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
          <PublicRoute>
            <ProfilePage />
          </PublicRoute>
        ),
      },
      {
        path: "payments/success",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <PaymentSuccessPage />
          </PublicRoute>
        ),
      },
      {
        path: "payments/cancel",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <PaymentCancelPage />
          </PublicRoute>
        ),
      },
      {
        path: "payments/success",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <PaymentSuccessPage />
          </PublicRoute>
        ),
      },
      {
        path: "payments/cancel",
        errorElement: <RouteErrorPage />,
        element: (
          <PublicRoute>
            <PaymentCancelPage />
          </PublicRoute>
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
        path: "admin/dashboard",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/reservations",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminReservationsPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/rooms",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminRoomsPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/reports",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminReportsPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/guests",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminGuestsPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/users",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminUsersPage />
            </AdminRoute>
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/payments",
        errorElement: <RouteErrorPage />,
        element: (
          <ProtectedRoute>
            <AdminRoute>
              <AdminPaymentsPage />
            </AdminRoute>
          </ProtectedRoute>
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
