import type { AdminReservation } from "../types/dashboard.types";
import {
  reservationStatusLabels,
  reservationStatusStyles,
} from "../constants/dashboard.constants";
import { formatCurrency, formatDate } from "../utils/formatters";

interface ReservationsTableProps {
  data: AdminReservation[];
  isLoading: boolean;
  isError: boolean;
}

export const ReservationsTable = ({
  data,
  isLoading,
  isError,
}: ReservationsTableProps) => {
  return (
    <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
            Reservations Ledger
          </p>
          <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
            Latest bookings
          </p>
        </div>
        <button className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b28a5b]">
          Export ledger
        </button>
      </div>

      {isLoading ? (
        <p className="mt-6 text-sm text-[#6c6358]">Loading reservations...</p>
      ) : isError ? (
        <p className="mt-6 text-sm text-[#9b4a3b]">
          Unable to load reservations.
        </p>
      ) : data.length === 0 ? (
        <p className="mt-6 text-sm text-[#6c6358]">No reservations found.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#3f3b36]">
            <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
              <tr className="border-b border-[#eadfd2]">
                <th className="py-3 pr-4">Reservation</th>
                <th className="py-3 pr-4">Guest</th>
                <th className="py-3 pr-4">Room</th>
                <th className="py-3 pr-4">Stay dates</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.map((reservation) => (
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
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                        reservationStatusStyles[reservation.status] ||
                        "bg-[#f4e6cf] text-[#7a5a18] border-[#e4d2b6]"
                      }`}
                    >
                      {reservationStatusLabels[reservation.status] ||
                        reservation.status}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-semibold text-[#1d2b3a]">
                    {formatCurrency(reservation.totalPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
