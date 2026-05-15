import type { ReactNode } from "react";
import { AdminSidebar } from "../../../features/dashboard/components/AdminSidebar";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <div className="min-h-screen bg-[#f8f3ec]">
      <div className="mx-auto flex min-h-screen max-w-[1400px] gap-6 px-4 py-6 lg:px-8">
        <div className="hidden h-[calc(100vh-48px)] w-64 flex-shrink-0 overflow-hidden rounded-3xl shadow-2xl lg:block">
          <AdminSidebar />
        </div>
        <main className="flex-1 rounded-3xl bg-[#f8f3ec]">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
