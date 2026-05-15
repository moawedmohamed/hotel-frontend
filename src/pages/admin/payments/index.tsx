import { useState } from "react";
import { CreditCard } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { Pagination } from "../../../features/admin/components/Pagination";
import { useAdminPayments } from "../../../features/admin/hooks/useAdminPayments";
import { useDeletePayment } from "../../../features/admin/hooks/useDeletePayment";
import {
  formatCurrency,
  formatDate,
} from "../../../features/dashboard/utils/formatters";

export const AdminPaymentsPage = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const { data, isLoading, isError } = useAdminPayments(page, limit);
  const { mutateAsync: deletePayment, isPending: isDeleting } =
    useDeletePayment();

  const payments = data?.data ?? [];
  const totalPages = data?.totalPages ?? 1;

  const handleDeletePayment = async (paymentId: number) => {
    const confirmed = window.confirm(
      "Delete this payment record? This action cannot be undone.",
    );
    if (!confirmed) return;
    await deletePayment(paymentId);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Payments"
          title="Payments Ledger"
          subtitle="Track payments, statuses, and settlement activity."
          actions={
            <div className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
              <CreditCard className="h-4 w-4 text-[#b28a5b]" />
              {data?.total ?? 0} total payments
            </div>
          }
        />

        <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
          {isLoading ? (
            <p className="text-sm text-[#6c6358]">Loading payments...</p>
          ) : isError ? (
            <p className="text-sm text-[#9b4a3b]">Unable to load payments.</p>
          ) : payments.length === 0 ? (
            <p className="text-sm text-[#6c6358]">No payments found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#3f3b36]">
                <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
                  <tr className="border-b border-[#eadfd2]">
                    <th className="py-3 pr-4">Payment</th>
                    <th className="py-3 pr-4">Reservation</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Paid</th>
                    <th className="py-3 pr-4">Created</th>
                    <th className="py-3 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-b border-[#f0e8dc] last:border-b-0"
                    >
                      <td className="py-4 pr-4 font-medium">
                        PM-{payment.id.toString().padStart(4, "0")}
                      </td>
                      <td className="py-4 pr-4">
                        {payment.reservationId ?? "-"}
                      </td>
                      <td className="py-4 pr-4 font-semibold text-[#1d2b3a]">
                        {formatCurrency(payment.amount)}
                      </td>
                      <td className="py-4 pr-4 text-xs uppercase tracking-[0.2em] text-[#7b6c5c]">
                        {payment.status}
                      </td>
                      <td className="py-4 pr-4 text-xs text-[#7b6c5c]">
                        {formatDate(payment.paidAt ?? undefined)}
                      </td>
                      <td className="py-4 pr-4 text-xs text-[#7b6c5c]">
                        {formatDate(payment.createdAt)}
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          type="button"
                          onClick={() => handleDeletePayment(payment.id)}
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
