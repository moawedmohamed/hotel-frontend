import { useEffect, useState } from "react";
import {
  addYears,
  format,
  isBefore,
  isValid,
  parseISO,
  startOfDay,
} from "date-fns";
import { useForm } from "react-hook-form";
import { AlertCircle, Loader2, X } from "lucide-react";
import type { AxiosError } from "axios";
import { useCreateGuest } from "../hooks/useCreateGuest";
import { useBookingStore } from "../store/bookingStore";
import type { CreateGuestPayload } from "../types/guest.types";
import { useCreateReservation } from "../../reservation/hooks/useCreateReservation";
import { useAuthStore } from "../../auth/store/authStore";
import { useCreateCheckoutSession } from "../../payment/hooks/useCreateCheckoutSession";

interface ApiError {
  message?: string;
}

const resolveError = (error: unknown, fallback: string): string => {
  const axiosError = error as AxiosError<ApiError>;
  return axiosError.response?.data?.message || axiosError.message || fallback;
};

const truncateMessage = (message: string, maxLength = 140) =>
  message.length > maxLength
    ? `${message.slice(0, maxLength - 3)}...`
    : message;

const formatPrice = (value: number) =>
  Number.isFinite(value) ? new Intl.NumberFormat("en-US").format(value) : "0";

interface GuestSlideOverProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuestSlideOver = ({ isOpen, onClose }: GuestSlideOverProps) => {
  const { mutateAsync, isPending, error, isSuccess, reset } = useCreateGuest();
  const {
    mutateAsync: createReservation,
    isPending: isPendingReservation,
    error: errorReservation,
    isSuccess: isSuccessReservation,
    reset: resetReservation,
  } = useCreateReservation();
  const {
    mutateAsync: createCheckoutSession,
    isPending: isPendingCheckout,
    error: errorCheckout,
    reset: resetCheckout,
  } = useCreateCheckoutSession();
  const { checkIn, checkOut, totalPrice, roomId, setBooking } =
    useBookingStore();
  const user = useAuthStore((state) => state.user);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    reset: resetForm,
  } = useForm<CreateGuestPayload>();
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !user) return;

    const current = getValues();
    const derivedName = [user.username].filter(Boolean).join(" ").trim();
    const fallbackName = user.username?.trim();
    const resolvedName = derivedName || fallbackName;

    if (!current.username && resolvedName) {
      setValue("username", resolvedName);
    }

    if (!current.email && user.email) {
      setValue("email", user.email);
    }
  }, [getValues, isOpen, setValue, user]);

  const onSubmit = async (data: CreateGuestPayload) => {
    try {
      setFormError(null);
      if (!roomId || !checkIn || !checkOut) {
        setFormError("Select room, check-in, and check-out to continue.");
        return;
      }

      const guest = await mutateAsync(data);
      if (guest?.id && roomId && checkIn && checkOut) {
        const reservation = await createReservation({
          guestId: Number(guest.id),
          roomId,
          checkIn: new Date(checkIn),
          checkOut: new Date(checkOut),
        });
        setBooking({
          id: reservation.id,
          guestId: reservation.guestId,
          totalPrice: Number(reservation.totalPrice),
          status: reservation.status,
        });
        if (!reservation?.id) {
          setFormError("Reservation could not be created. Please try again.");
          return;
        }
        const session = await createCheckoutSession(Number(reservation.id));
        const checkoutUrl = session?.url;
        if (checkoutUrl) {
          window.location.assign(checkoutUrl);
          return;
        }
        setFormError("We could not start payment. Please try again.");
      }
      resetForm();
    } catch {
      // Error is handled by mutation state
    }
  };

  const guestErrorMessage = error
    ? truncateMessage(
        resolveError(error, "Guest details were not saved. Please try again."),
      )
    : null;
  const reservationErrorMessage = errorReservation
    ? truncateMessage(
        resolveError(errorReservation, "Reservation failed. Please try again."),
      )
    : null;
  const checkoutErrorMessage = errorCheckout
    ? truncateMessage(
        resolveError(
          errorCheckout,
          "Payment session failed. Please try again.",
        ),
      )
    : null;
  const isSubmitting = isPending || isPendingReservation || isPendingCheckout;
  const basePassportDate = checkIn ? parseISO(checkIn) : new Date();
  const passportMinDate = startOfDay(
    addYears(isValid(basePassportDate) ? basePassportDate : new Date(),1),
  );
  const passportMinDateLabel = checkIn
    ? "Passport expiry must be at least 1 year from check-in"
    : "Passport expiry must be at least 1 year from today";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        onClick={() => {
          reset();
          resetReservation();
          resetCheckout();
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
              resetReservation();
              resetCheckout();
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
              <span>${formatPrice(Number(totalPrice))}</span>
            </div>
          </div>

          {formError && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                      Booking details required
                    </p>
                    <p className="mt-1">{formError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormError(null)}
                  className="rounded-full border border-amber-200 bg-white p-1 text-amber-700 transition hover:border-amber-300"
                  aria-label="Dismiss booking warning"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {guestErrorMessage && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
                      Guest details failed
                    </p>
                    <p className="mt-1">{guestErrorMessage}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-full border border-red-200 bg-white p-1 text-red-600 transition hover:border-red-300"
                  aria-label="Dismiss guest error"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {reservationErrorMessage && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
                      Reservation failed
                    </p>
                    <p className="mt-1">{reservationErrorMessage}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetReservation}
                  className="rounded-full border border-rose-200 bg-white p-1 text-rose-600 transition hover:border-rose-300"
                  aria-label="Dismiss reservation error"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {checkoutErrorMessage && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
                      Payment session failed
                    </p>
                    <p className="mt-1">{checkoutErrorMessage}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetCheckout}
                  className="rounded-full border border-rose-200 bg-white p-1 text-rose-600 transition hover:border-rose-300"
                  aria-label="Dismiss payment error"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {isSuccessReservation && (
            <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Reservation created. Redirecting to payment...</span>
              </div>
            </div>
          )}

          {isSuccess && !isSuccessReservation && (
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
                  {...register("username", {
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
                {errors.username && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.username.message}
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
                  min={format(passportMinDate, "yyyy-MM-dd")}
                  type="date"
                  className="mt-2 w-full rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm text-[#2b241c] outline-none transition focus:border-[#c9a46a]"
                  {...register("passportExpiry", {
                    validate: (value) => {
                      if (!value) {
                        return "Passport expiry is required";
                      }
                      const selected = parseISO(value);
                      if (!isValid(selected)) {
                        return "Invalid expiry date";
                      }
                      return (
                        !isBefore(selected, passportMinDate) ||
                        passportMinDateLabel
                      );
                    },
                  })}
                />
                {errors.passportExpiry && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.passportExpiry.message}
                  </p>
                )}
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
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  Redirecting
                </span>
              ) : (
                "Continue to payment"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
