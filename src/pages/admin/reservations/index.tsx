import { useMemo, useState } from "react";
import { CalendarRange, RefreshCw } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { Pagination } from "../../../features/admin/components/Pagination";
import { StatusBadge } from "../../../features/admin/components/StatusBadge";
import { useAdminReservationsPage } from "../../../features/admin/hooks/useAdminReservationsPage";
import { useUpdateReservationStatus } from "../../../features/admin/hooks/useUpdateReservationStatus";
import { useDeleteReservation } from "../../../features/admin/hooks/useDeleteReservation";
import { reservationStatusOptions } from "../../../features/dashboard/constants/dashboard.constants";
import {
  formatCurrency,
  formatDate,
} from "../../../features/dashboard/utils/formatters";

export const AdminReservationsPage = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [statusDrafts, setStatusDrafts] = useState<Record<number, string>>({});

  const {
    data: reservationsResponse,
    isLoading,
    isError,
  } = useAdminReservationsPage(page, limit);
  const { mutateAsync, isPending } = useUpdateReservationStatus();
  const { mutateAsync: deleteReservation, isPending: isDeleting } =
    useDeleteReservation();

  const reservations = reservationsResponse?.data ?? [];
  const totalPages = reservationsResponse?.totalPages ?? 1;

  const statusForReservation = useMemo(() => {
    return reservations.reduce<Record<number, string>>((acc, reservation) => {
      acc[reservation.id] = statusDrafts[reservation.id] ?? reservation.status;
      return acc;
    }, {});
  }, [reservations, statusDrafts]);

  const handleStatusChange = (reservationId: number, status: string) => {
    setStatusDrafts((prev) => ({ ...prev, [reservationId]: status }));
  };

  const handleStatusSave = async (reservationId: number) => {
    const status = statusForReservation[reservationId];
    await mutateAsync({ reservationId, status });
  };

  const handleDeleteReservation = async (reservationId: number) => {
    const confirmed = window.confirm(
      "Delete this reservation? This action cannot be undone.",
    );
    if (!confirmed) return;
    await deleteReservation(reservationId);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Reservations"
          title="Reservations Ledger"
          subtitle="Monitor arrivals, update status, and keep the front desk aligned."
          actions={
            <div className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
              <CalendarRange className="h-4 w-4 text-[#b28a5b]" />
              Last 30 days
            </div>
          }
        />

        <div className="mt-10 rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                Active reservations
              </p>
              <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
                {reservationsResponse?.total ?? 0} total bookings
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPage(1)}
              className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="mt-6 text-sm text-[#6c6358]">
              Loading reservations...
            </p>
          ) : isError ? (
            <p className="mt-6 text-sm text-[#9b4a3b]">
              Unable to load reservations.
            </p>
          ) : reservations.length === 0 ? (
            <p className="mt-6 text-sm text-[#6c6358]">
              No reservations found.
            </p>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#3f3b36]">
                <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
                  <tr className="border-b border-[#eadfd2]">
                    <th className="py-3 pr-4">Reservation</th>
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Room</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr
                      key={reservation.id}
                      className="border-b border-[#f0e8dc] last:border-b-0"
                    >
                      <td className="py-4 pr-4 font-medium">
                        RR-{reservation.id.toString().padStart(4, "0")}
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex flex-col">
                          <span className="font-medium">
                            {reservation.guest?.username || "Guest"}
                          </span>
                          <span className="text-xs text-[#7b6c5c]">
                            {reservation.guest?.email || "-"}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex flex-col">
                          <span className="font-medium">
                            {reservation.room?.title || "Room"}
                          </span>
                          <span className="text-xs text-[#7b6c5c]">
                            #{reservation.room?.roomNumber || "-"}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        <div className="text-xs text-[#7b6c5c]">
                          {formatDate(reservation.checkIn)} -{" "}
                          {formatDate(reservation.checkOut)}
                        </div>
                        <div className="text-xs text-[#7b6c5c]">
                          {reservation.numberOfNights} nights
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        <StatusBadge status={reservation.status} />
                      </td>
                      <td className="py-4 pr-4 font-semibold text-[#1d2b3a]">
                        {formatCurrency(reservation.totalPrice)}
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2">
                          <select
                            value={statusForReservation[reservation.id]}
                            onChange={(event) =>
                              handleStatusChange(
                                reservation.id,
                                event.target.value,
                              )
                            }
                            className="rounded-full border border-[#eadfd2] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5a4a3b]"
                          >
                            {reservationStatusOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => handleStatusSave(reservation.id)}
                            disabled={
                              isPending ||
                              statusForReservation[reservation.id] ===
                                reservation.status
                            }
                            className="flex items-center gap-1 rounded-full bg-[#1d2b3a] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <RefreshCw className="h-3 w-3" />
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteReservation(reservation.id)
                            }
                            disabled={isDeleting}
                            className="rounded-full border border-[#efc1c1] bg-[#f7d7d7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b3d3d] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
