import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck2,
  BedDouble,
  Users,
  CreditCard,
  UserRound,
  BarChart3,
  // Settings,
  LogOut,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Reservations", to: "/admin/reservations", icon: CalendarCheck2 },
  { label: "Rooms", to: "/admin/rooms", icon: BedDouble },
  { label: "Guests", to: "/admin/guests", icon: Users },
  { label: "Users", to: "/admin/users", icon: UserRound },
  { label: "Payments", to: "/admin/payments", icon: CreditCard },
  { label: "Reports", to: "/admin/reports", icon: BarChart3 },
  // { label: "Settings", to: "/admin/settings", icon: Settings },
];

export const AdminSidebar = () => {
  const location = useLocation();

  return (
    <aside className="mt-20 flex h-full w-full flex-col bg-[#0b1b2b] text-[#f4eee3]">
      <div className="px-6 pb-4 pt-6">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bfa06a]">
          Royal Reserve
        </p>
        <h2 className="mt-2 text-lg font-semibold">Admin Console</h2>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                isActive
                  ? "bg-[#13283f] text-white"
                  : "text-[#c9c2b6] hover:bg-[#102237] hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-white/10 px-5 py-5">
        <button className="w-full rounded-xl bg-[#b8925c] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#0b1b2b] transition hover:bg-[#d2ae73]">
          New Reservation
        </button>
        <button className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-[#c9c2b6] transition hover:text-white">
          Sign out
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
