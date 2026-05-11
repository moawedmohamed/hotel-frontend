import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Clock, Loader2 } from "lucide-react";
import { useGetStatus } from "../../features/payment/hooks/useGetStatus";

const resolveStatusLabel = (status: unknown) => {
  if (typeof status === "string" && status.trim()) return status;
  return "Processing";
};

export const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id") || "";
  const { data, isLoading, isError } = useGetStatus(sessionId);

  const statusLabel = useMemo(() => {
    if (!data) return "";
    return resolveStatusLabel(
      (data as { status?: string; paymentStatus?: string })?.status ||
        (data as { status?: string; paymentStatus?: string })?.paymentStatus,
    );
  }, [data]);

  return (
    <div className="min-h-screen bg-[#f8f4ee] px-6 py-12 text-[#2b241c]">
      <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center rounded-3xl border border-[#e6d6c3] bg-[#fbf6ef] p-8 text-center shadow-[0_20px_60px_-45px_rgba(120,84,44,0.55)]">
        <div className="w-full max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c9a46a]">
            Payment success
          </p>
          <h1 className="mt-3 text-4xl font-semibold">Reservation confirmed</h1>
          <p className="mt-4 text-base text-[#6b5d4f]">
            Thank you for completing your reservation. A confirmation email is
            on its way.
          </p>

          <div className="mt-6 rounded-2xl border border-[#eadcc7] bg-white/80 px-5 py-4 text-sm text-[#5a4b3a]">
            {!sessionId && (
              <p>We could not verify this payment without a session id.</p>
            )}
            {sessionId && isLoading && (
              <div className="flex items-center justify-center gap-2 text-[#7a5a2e]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Checking payment status</span>
              </div>
            )}
            {sessionId && isError && (
              <p>We could not load the payment status. Please refresh.</p>
            )}
            {sessionId && !isLoading && !isError && statusLabel && (
              <div className="flex items-center justify-center gap-2">
                {statusLabel.toLowerCase().includes("pending") ||
                statusLabel.toLowerCase().includes("processing") ? (
                  <Clock
                    className="h-4 w-4 text-[#7a5a2e]"
                    aria-hidden="true"
                  />
                ) : null}
                <p>Payment status: {statusLabel}</p>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/rooms")}
              className="h-11 min-w-44 rounded-full bg-[#122741] px-6 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-[#1b3c66]"
            >
              Explore rooms
            </button>
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="h-11 min-w-44 rounded-full border border-[#c9a46a] bg-white px-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#7a5a2e] transition hover:bg-[#fff7ec]"
            >
              View profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
