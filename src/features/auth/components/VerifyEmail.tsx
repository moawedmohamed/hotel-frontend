import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useVerifyEmail } from "../hooks/useVerifyEmail";

export const VerifyEmailPage = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const {
    mutate: verifyEmail,
    isPending,
    isSuccess,
    isError,
  } = useVerifyEmail();

  useEffect(() => {
    if (!token) {
      return;
    }

    verifyEmail(token);
  }, [token, verifyEmail]);

  if (!token) return <p>Invalid or expired token.</p>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f2ef] p-6">
      <div className="w-full max-w-lg rounded border border-[#d8d3cb] bg-white p-8 shadow-[0_20px_60px_rgba(20,26,37,0.12)]">
        {isPending && (
          <p className="text-lg text-[#122741]">Verifying your email...</p>
        )}
        {isSuccess && (
          <div className="space-y-4">
            <p className="text-lg font-semibold text-green-700">
              Email verified successfully.
            </p>
            <Link
              className="text-sm font-semibold text-[#062648] underline"
              to="/auth"
            >
              Continue to login
            </Link>
          </div>
        )}
        {isError && (
          <div className="space-y-4">
            <p className="text-lg font-semibold text-red-700">
              Invalid or expired token.
            </p>
            <Link
              className="text-sm font-semibold text-[#062648] underline"
              to="/auth"
            >
              Back to auth page
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
