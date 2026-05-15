import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useGetProfile } from "../../../features/auth/hooks/useGetProfile";
import { useLogout } from "../../../features/auth/hooks/useLogout";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: user } = useGetProfile();
  const navigate = useNavigate();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const displayName = fullName || user?.username || user?.email;
  const initials =
    displayName
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "RR";
  const linkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "relative transition text-[#2f2b26] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-100 after:bg-[#b28a5b]"
      : "relative transition hover:text-[#2f2b26] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#b28a5b] after:transition-transform hover:after:scale-x-100";
  };

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/"),
    });
  };

  const handleNavigate = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="absolute left-0 right-0 top-0 z-20 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-lg font-semibold tracking-[0.2em] text-[#2f2b26] md:mr-4">
          LUXARIA
        </div>
        <div className="hidden items-center gap-8 text-sm uppercase tracking-[0.2em] text-[#5a5248] md:flex">
          <NavLink className={linkClass} to="/" aria-current="page">
            Home
          </NavLink>
          <NavLink className={linkClass} to="/rooms">
            Suites
          </NavLink>
          <NavLink className={linkClass} to="/experience">
            Experience
          </NavLink>
          <NavLink className={linkClass} to="/about">
            About
          </NavLink>
          <NavLink className={linkClass} to="/contact">
            Contact
          </NavLink>
          {user?.userType === "admin" ? (
            <NavLink className={linkClass} to="/admin/dashboard">
              Admin
            </NavLink>
          ) : null}
          {user ? (
            <NavLink className={linkClass} to="/profile">
              Profile
            </NavLink>
          ) : null}
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9cfc2] bg-white/70 text-[#3f3b36] transition hover:border-[#c8b8a4] hover:bg-white md:hidden"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
        {user ? (
          <div className="hidden items-center gap-4 md:flex">
            {user.userType === "admin" ? (
              <NavLink
                to="/admin/dashboard"
                className="rounded-full border border-[#d9cfc2] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm"
              >
                Admin
              </NavLink>
            ) : null}
            <NavLink
              to="/profile"
              className="flex items-center gap-3 rounded-full border border-[#d9cfc2] bg-white/70 px-3 py-2 text-[#3f3b36] transition hover:border-[#c8b8a4] hover:bg-white"
              aria-label="Open profile"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#122741] text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {initials}
              </div>
              <div className="hidden text-xs font-semibold uppercase tracking-[0.3em] md:block">
                {displayName}
              </div>
            </NavLink>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="rounded-full border border-[#d9cfc2] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out" : "Logout"}
            </button>
          </div>
        ) : (
          <NavLink
            to="/auth"
            className="rounded-full border border-[#d9cfc2] bg-white/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm"
          >
            Login
          </NavLink>
        )}
      </div>
      {isMenuOpen && (
        <div className="border-t border-[#eadfd2] bg-white/95 px-4 pb-6 pt-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.2em] text-[#5a5248]">
            <NavLink className={linkClass} to="/" onClick={handleNavigate}>
              Home
            </NavLink>
            <NavLink className={linkClass} to="/rooms" onClick={handleNavigate}>
              Suites
            </NavLink>
            <NavLink
              className={linkClass}
              to="/experience"
              onClick={handleNavigate}
            >
              Experience
            </NavLink>
            <NavLink className={linkClass} to="/about" onClick={handleNavigate}>
              About
            </NavLink>
            <NavLink
              className={linkClass}
              to="/contact"
              onClick={handleNavigate}
            >
              Contact
            </NavLink>
            {user?.userType === "admin" ? (
              <NavLink
                className={linkClass}
                to="/admin/dashboard"
                onClick={handleNavigate}
              >
                Admin
              </NavLink>
            ) : null}
            {user ? (
              <NavLink
                className={linkClass}
                to="/profile"
                onClick={handleNavigate}
              >
                Profile
              </NavLink>
            ) : null}
            {user ? (
              <button
                type="button"
                onClick={() => {
                  handleLogout();
                  handleNavigate();
                }}
                disabled={isLoggingOut}
                className="w-full rounded-full border border-[#d9cfc2] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoggingOut ? "Logging out" : "Logout"}
              </button>
            ) : (
              <NavLink
                to="/auth"
                onClick={handleNavigate}
                className="rounded-full border border-[#d9cfc2] bg-white/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
