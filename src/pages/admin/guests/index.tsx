import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { useAdminGuests } from "../../../features/admin/hooks/useAdminGuests";
import { useDeleteGuest } from "../../../features/admin/hooks/useDeleteGuest";
import { formatDate } from "../../../features/dashboard/utils/formatters";

export const AdminGuestsPage = () => {
  const [search, setSearch] = useState("");
  const { data, isLoading, isError } = useAdminGuests();
  const { mutateAsync: deleteGuest, isPending: isDeleting } = useDeleteGuest();

  const filteredGuests = useMemo(() => {
    if (!data) return [];
    const normalized = search.toLowerCase();
    return data.filter((guest) => {
      return (
        guest.username?.toLowerCase().includes(normalized) ||
        guest.email?.toLowerCase().includes(normalized) ||
        guest.phoneNumber?.toLowerCase().includes(normalized) ||
        guest.nationality?.toLowerCase().includes(normalized)
      );
    });
  }, [data, search]);

  const handleDeleteGuest = async (guestId?: number | string) => {
    if (!guestId) return;
    const confirmed = window.confirm(
      "Delete this guest? This will remove related reservations.",
    );
    if (!confirmed) return;
    await deleteGuest(Number(guestId));
  };

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Guests"
          title="Guest Directory"
          subtitle="Review guest profiles and contact details."
          actions={
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b28a5b]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search guests"
                className="w-64 rounded-full border border-[#eadfd2] bg-white px-9 py-2 text-xs text-[#5a4a3b] placeholder:text-[#a28d76]"
              />
            </div>
          }
        />

        <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4e6cf] text-[#b28a5b]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                Total guests
              </p>
              <p className="mt-1 text-lg font-semibold text-[#1d2b3a]">
                {data?.length ?? 0} profiles
              </p>
            </div>
          </div>

          {isLoading ? (
            <p className="mt-6 text-sm text-[#6c6358]">Loading guests...</p>
          ) : isError ? (
            <p className="mt-6 text-sm text-[#9b4a3b]">
              Unable to load guests.
            </p>
          ) : filteredGuests.length === 0 ? (
            <p className="mt-6 text-sm text-[#6c6358]">No guests found.</p>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#3f3b36]">
                <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
                  <tr className="border-b border-[#eadfd2]">
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 pr-4">Phone</th>
                    <th className="py-3 pr-4">Nationality</th>
                    <th className="py-3 pr-4">Created</th>
                    <th className="py-3 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGuests.map((guest) => (
                    <tr
                      key={guest.id}
                      className="border-b border-[#f0e8dc] last:border-b-0"
                    >
                      <td className="py-4 pr-4 font-medium">
                        {guest.username}
                      </td>
                      <td className="py-4 pr-4">{guest.email}</td>
                      <td className="py-4 pr-4">{guest.phoneNumber || "-"}</td>
                      <td className="py-4 pr-4">{guest.nationality || "-"}</td>
                      <td className="py-4 pr-4 text-xs text-[#7b6c5c]">
                        {formatDate(guest.createdAt)}
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          type="button"
                          onClick={() => handleDeleteGuest(guest.id)}
                          disabled={isDeleting}
                          className="rounded-full border border-[#efc1c1] bg-[#f7d7d7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b3d3d] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
