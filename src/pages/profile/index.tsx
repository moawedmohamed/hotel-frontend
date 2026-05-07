import { useNavigate } from "react-router-dom";
import { useGetProfile } from "../../features/auth/hooks/useGetProfile";
import { useLogout } from "../../features/auth/hooks/useLogout";

export const ProfilePage = () => {
  const { data: user, isLoading, isError } = useGetProfile();
  const navigate = useNavigate();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const displayName =
    user?.username ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.email ||
    "Guest";
  const initials =
    displayName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "RR";

  const joinedLabel = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "-";

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/"),
    });
  };

  return (
    <div className="min-h-screen bg-[#fbf7f1] text-[#1f1f1f]">
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#eadfd2] bg-white/80 p-6 shadow-sm md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
                Profile
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-[#122741] sm:text-4xl">
                {displayName}
              </h1>
              <p className="mt-2 text-sm text-[#6c6358]">
                Manage your Royal Reserve membership details.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#122741] text-lg font-semibold uppercase tracking-[0.2em] text-white">
                {initials}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="rounded-full border border-[#d9cfc2] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoggingOut ? "Logging out" : "Logout"}
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
                Account Overview
              </h2>

              {isLoading ? (
                <p className="mt-4 text-sm text-[#6c6358]">
                  Loading profile...
                </p>
              ) : isError ? (
                <p className="mt-4 text-sm text-[#9b4a3b]">
                  Unable to load profile details.
                </p>
              ) : !user ? (
                <p className="mt-4 text-sm text-[#6c6358]">
                  No profile data available.
                </p>
              ) : (
                <div className="mt-4 space-y-4 text-sm text-[#3f3b36]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">Email</span>
                    <span className="font-medium">{user.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">Username</span>
                    <span className="font-medium">{user.username || "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">First name</span>
                    <span className="font-medium">{user.firstName || "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">Last name</span>
                    <span className="font-medium">{user.lastName || "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">Verified</span>
                    <span className="font-medium">
                      {user.isVerified ? "Yes" : "No"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6358]">Member since</span>
                    <span className="font-medium">{joinedLabel}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#eadfd2] bg-white p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
                Membership Status
              </h2>
              <div className="mt-4 space-y-4 text-sm text-[#6c6358]">
                <div className="rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#b28a5b]">
                    Royal Reserve
                  </p>
                  <p className="mt-2 text-base font-semibold text-[#122741]">
                    Premier Member
                  </p>
                  <p className="mt-2 text-sm text-[#6c6358]">
                    Enjoy priority concierge service and bespoke experiences.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#b28a5b]">
                    Loyalty Points
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-[#122741]">
                    12,480
                  </p>
                  <p className="mt-1 text-xs text-[#6c6358]">
                    Updated after each completed stay.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
