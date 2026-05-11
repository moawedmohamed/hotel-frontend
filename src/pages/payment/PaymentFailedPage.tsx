import { useNavigate } from "react-router-dom";

export const PaymentFailedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f4ee] px-6 py-12 text-[#2b241c]">
      <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center rounded-3xl border border-[#e6d6c3] bg-[#fbf6ef] p-8 text-center shadow-[0_20px_60px_-45px_rgba(120,84,44,0.55)]">
        <div className="w-full max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c9a46a]">
            Payment failed
          </p>
          <h1 className="mt-3 text-4xl font-semibold">
            We could not confirm payment
          </h1>
          <p className="mt-4 text-base text-[#6b5d4f]">
            Something went wrong while processing your payment. Please try again
            or return to your reservation.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="h-11 min-w-44 rounded-full bg-[#122741] px-6 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-[#1b3c66]"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => navigate("/rooms")}
              className="h-11 min-w-44 rounded-full border border-[#c9a46a] bg-white px-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#7a5a2e] transition hover:bg-[#fff7ec]"
            >
              Browse rooms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
