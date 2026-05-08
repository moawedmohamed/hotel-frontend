import { useForm } from "react-hook-form";
import { AlertCircle, X } from "lucide-react";
import type { AxiosError } from "axios";
import { useCreateGuest } from "../hooks/useCreateGuest";
import { useBookingStore } from "../store/bookingStore";
import type { CreateGuestPayload } from "../types/guest.types";

interface ApiError {
  message?: string;
}

const resolveError = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return (
    axiosError.response?.data?.message ||
    axiosError.message ||
    "Unable to submit guest details. Please try again."
  );
};

const formatPrice = (value: number) =>
  Number.isFinite(value) ? new Intl.NumberFormat("en-US").format(value) : "0";

interface GuestSlideOverProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuestSlideOver = ({ isOpen, onClose }: GuestSlideOverProps) => {
  const { mutateAsync, isPending, error, isSuccess, reset } = useCreateGuest();
  const { checkIn, checkOut, totalPrice, roomId } = useBookingStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm,
  } = useForm<CreateGuestPayload>();

  const onSubmit = async (data: CreateGuestPayload) => {
    try {
      await mutateAsync(data);
      resetForm();
    } catch {
      // Error is handled by mutation state
    }
  };

  const errorMessage = error ? resolveError(error) : null;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        onClick={() => {
          reset();
          onClose();
        }}
        className="absolute inset-0 bg-[#1e1a14]/60 backdrop-blur-sm"
        aria-label="Close guest details"
      />

      <div className="relative ml-auto h-full w-full max-w-xl overflow-y-auto bg-[#fdf8f1] shadow-[0_20px_60px_rgba(20,16,10,0.35)]">
        <div className="flex items-center justify-between border-b border-[#eadcc7] px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#c9a46a]">
              Guest details
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#2b241c]">
              Reserve your stay
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              onClose();
            }}
            className="rounded-full border border-[#eadcc7] bg-white p-2 text-[#7a5a2e] transition hover:border-[#c9a46a] hover:text-[#2b241c]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div className="rounded-2xl border border-[#eadcc7] bg-white/80 p-4 text-sm text-[#5a4b3a]">
            <div className="flex items-center justify-between">
              <span>Room</span>
              <span className="font-semibold">{roomId ?? "-"}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span>Check in</span>
              <span className="font-semibold">{checkIn || "-"}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span>Check out</span>
              <span className="font-semibold">{checkOut || "-"}</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-base font-semibold text-[#2b241c]">
              <span>Total</span>
              <span>${formatPrice(totalPrice)}</span>
            </div>
          </div>

          {errorMessage && (
            <div
              className="flex items-center gap-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600"
              onClick={reset}
            >
              <AlertCircle className="h-4 w-4" />
              <span>{errorMessage}</span>
            </div>
          )}

          {isSuccess && (
            <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Guest profile saved. We will contact you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Full name
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  placeholder="Isabella Sterling"
                  {...register("fullName", {
                    required: "Full name is required",
                    minLength: {
                      value: 2,
                      message: "Full name is too short",
                    },
                    maxLength: {
                      value: 100,
                      message: "Full name is too long",
                    },
                  })}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.fullName.message}
                  </p>
                )}
              </label>
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Email
                <input
                  type="email"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  placeholder="guest@royalreserve.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Phone number
                <input
                  type="tel"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  placeholder="+15551234567"
                  {...register("phoneNumber", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^\+?[0-9]{7,15}$/,
                      message: "Invalid phone number format",
                    },
                  })}
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </label>
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Nationality
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  placeholder="Italian"
                  {...register("nationality", {
                    minLength: {
                      value: 2,
                      message: "Nationality is too short",
                    },
                    maxLength: {
                      value: 50,
                      message: "Nationality is too long",
                    },
                  })}
                />
                {errors.nationality && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.nationality.message}
                  </p>
                )}
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Passport number
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  placeholder="A12345678"
                  {...register("passportNumber", {
                    validate: (value) => {
                      if (!value) return true;
                      if (value.length < 5)
                        return "Passport number is too short";
                      if (value.length > 50)
                        return "Passport number is too long";
                      return true;
                    },
                  })}
                />
                {errors.passportNumber && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.passportNumber.message}
                  </p>
                )}
              </label>
              <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                Passport expiry
                <input
                  type="date"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  {...register("passportExpiry")}
                />
              </label>
            </div>

            <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
              Address
              <textarea
                rows={3}
                className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                placeholder="123 Riviera Drive, Cannes"
                {...register("address", {
                  validate: (value) => {
                    if (!value) return true;
                    if (value.length < 5) return "Address is too short";
                    if (value.length > 255) return "Address is too long";
                    return true;
                  },
                })}
              />
              {errors.address && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.address.message}
                </p>
              )}
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-[#c9a46a] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#2b241c] transition hover:bg-[#d7b783] disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Confirm Reservation"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
