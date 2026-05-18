import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle,
  Shield,
  Sparkles,
  Star,
  Users,
  Wifi,
  Wind,
} from "lucide-react";
import { GetRoomById } from "../../features/room/hooks/useGetRoomById";
import { GuestSlideOver } from "../../features/guest/components/GuestSlideOver";
import { useBookingStore } from "../../features/guest/store/bookingStore";
import type { RoomDetails } from "../../types";

const fallbackImage = "/src/img/Gemini_Generated_Image_h92zbih92zbih92z.png";

const formatPrice = (value: number | string | undefined) => {
  const numeric = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numeric)
    ? new Intl.NumberFormat("en-US").format(numeric)
    : "—";
};

const calcNights = (checkIn: string, checkOut: string) => {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn).setHours(0, 0, 0, 0);
  const end = new Date(checkOut).setHours(0, 0, 0, 0);
  const diff = Math.max(0, end - start);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const RoomDetailsPage = () => {
  const { roomId } = useParams();
  const { data, isLoading, isError } = GetRoomById(Number(roomId));
  const room = data as RoomDetails | undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [isGuestOpen, setIsGuestOpen] = useState(false);
  const { checkIn, checkOut, setBooking } = useBookingStore();

  const clearReservation = useCallback(
    () => setBooking({ id: undefined, guestId: undefined, totalPrice: 0, status: "" }),
    [setBooking],
  );

  const handleCheckInChange = useCallback(
    (value: string) => {
      clearReservation();
      setBooking({ checkIn: value });
    },
    [clearReservation, setBooking],
  );

  const handleCheckOutChange = useCallback(
    (value: string) => {
      clearReservation();
      setBooking({ checkOut: value });
    },
    [clearReservation, setBooking],
  );

  const nights = useMemo(
    () => calcNights(checkIn, checkOut),
    [checkIn, checkOut],
  );

  const totalPrice = useMemo(
    () => (room?.price ?? 0) * nights,
    [room?.price, nights],
  );

  useEffect(() => {
    if (room?.id) {
      clearReservation();
      setBooking({ roomId: room.id });
    }
  }, [room?.id, clearReservation, setBooking]);

 



  const images = room?.images?.length ? room.images : [fallbackImage];
  const availabilityLabel = room?.isAvailable ? "Available" : "Maintenance";
  const amenities = room?.amenities ?? [];
  const amenityIconMap: Record<string, typeof Wifi> = {
    "High-speed WiFi": Wifi,
    "Air conditioning": Wind,
    "Luxury spa": Sparkles,
    "Private pool": Shield,
    Concierge: Star,
    "Daily housekeeping": CheckCircle,
  };

  const reviews = [
    {
      name: "Isabella M.",
      rating: 5,
      text: "Impeccable service and the ocean view was breathtaking. Truly a five-star stay.",
    },
    {
      name: "Elliot R.",
      rating: 5,
      text: "Elegant interiors, quiet nights, and outstanding hospitality.",
    },
    {
      name: "Sophie L.",
      rating: 4,
      text: "Beautiful suite and perfect for a romantic escape.",
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f8f4ee] px-6 py-12 text-[#2b241c]">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#e6d6c3] bg-[#fbf6ef] p-8 text-center">
          Loading room details...
        </div>
      </div>
    );
  }

  if (isError || !room) {
    return (
      <div className="min-h-screen bg-[#f8f4ee] px-6 py-12 text-[#2b241c]">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#e6d6c3] bg-[#fbf6ef] p-8 text-center">
          We could not load this room right now. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 min-h-screen bg-[#f8f4ee] text-[#2b241c]">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#f3e9dc]">
              <img
                src={images[activeImage]}
                alt={room.title}
                className="h-[360px] w-full object-cover transition duration-500 hover:scale-[1.02] sm:h-[420px]"
              />
              <div className="absolute left-6 top-6 rounded-full border border-[#f0e2cf] bg-[#f8eedf]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#7a5a2e] backdrop-blur">
                {room.type}
              </div>
              <div className="absolute bottom-6 left-6 rounded-2xl bg-[#101820]/80 px-4 py-3 text-white">
                <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                  Room {room.roomNumber}
                </p>
                <h1 className="text-2xl font-semibold">{room.title}</h1>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {images.map((image, index) => (
                <button
                  key={`${room.id}-thumb-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`group overflow-hidden rounded-2xl border transition ${
                    index === activeImage
                      ? "border-[#c9a46a]"
                      : "border-[#e6d6c3] hover:border-[#c9a46a]"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${room.title} ${index + 1}`}
                    className="h-24 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-[#e6d6c3] bg-gradient-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] p-6 shadow-[0_24px_60px_-45px_rgba(120,84,44,0.6)] ring-1 ring-[#e7d6bf]/70">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[#c9a46a]">
                    {availabilityLabel}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">{room.title}</h2>
                  <p className="mt-3 text-sm text-[#6b5d4f]">
                    {room.description}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#f0e2cf] bg-[#f8eedf]/80 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#7a5a2e]">
                    From
                  </p>
                  <p className="text-2xl font-semibold">
                    ${formatPrice(room.price)}
                  </p>
                  <p className="text-xs text-[#6b5d4f]">per night</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-[#eadcc7] bg-white/70 px-4 py-3">
                  <Users className="h-5 w-5 text-[#c9a46a]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#c9a46a]">
                      Capacity
                    </p>
                    <p className="text-sm font-semibold">
                      {room.capacity} Guests
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[#eadcc7] bg-white/70 px-4 py-3">
                  <Sparkles className="h-5 w-5 text-[#c9a46a]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#c9a46a]">
                      Type
                    </p>
                    <p className="text-sm font-semibold">{room.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[#eadcc7] bg-white/70 px-4 py-3">
                  <CheckCircle className="h-5 w-5 text-[#c9a46a]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#c9a46a]">
                      Status
                    </p>
                    <p className="text-sm font-semibold">{availabilityLabel}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e6d6c3] bg-white/70 p-6 shadow-[0_20px_40px_-35px_rgba(120,84,44,0.4)]">
              <h3 className="text-lg font-semibold">Amenities</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {amenities.length === 0 ? (
                  <div className="rounded-2xl border border-[#eadcc7] bg-[#fffaf4] px-4 py-3 text-sm text-[#6b5d4f]">
                    No amenities available.
                  </div>
                ) : (
                  amenities.map((amenity) => {
                    const AmenityIcon = amenityIconMap[amenity] ?? CheckCircle;
                    return (
                      <div
                        key={amenity}
                        className="flex items-center gap-3 rounded-2xl border border-[#eadcc7] bg-[#fffaf4] px-4 py-3 text-sm"
                      >
                        <AmenityIcon className="h-4 w-4 text-[#c9a46a]" />
                        {amenity}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#e6d6c3] bg-gradient-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] p-6">
              <h3 className="text-lg font-semibold">Guest Reviews</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {reviews.map((review) => (
                  <div
                    key={review.name}
                    className="rounded-2xl border border-[#eadcc7] bg-white/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{review.name}</p>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: review.rating }).map(
                          (_, index) => (
                            <Star
                              key={index}
                              className="h-3.5 w-3.5 text-[#c9a46a]"
                            />
                          ),
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[#6b5d4f]">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[#e6d6c3] bg-white/80 p-6 shadow-[0_20px_45px_-35px_rgba(120,84,44,0.5)]">
              <h3 className="text-lg font-semibold">Book your stay</h3>
              <div className="mt-4 space-y-4">
                <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                  Check in
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-[#c9a46a]" />
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(event) =>
                        handleCheckInChange(event.target.value)
                      }
                      className="w-full bg-transparent text-sm text-[#2b241c] outline-none"
                    />
                  </div>
                </label>
                <label className="block text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                  Check out
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-[#eadcc7] bg-white px-4 py-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-[#c9a46a]" />
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(event) =>
                        handleCheckOutChange(event.target.value)
                      }
                      className="w-full bg-transparent text-sm text-[#2b241c] outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="mt-6 rounded-2xl border border-[#eadcc7] bg-[#fffaf4] p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span>Nightly rate</span>
                  <span>${formatPrice(room.price)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>Nights</span>
                  <span>{nights > 0 ? nights : "-"}</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>${formatPrice(totalPrice || 0)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBooking({ roomId: room.id, totalPrice });
                  setIsGuestOpen(true);
                }}
                className="mt-6 w-full rounded-full bg-[#c9a46a] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#2b241c] transition hover:bg-[#d7b783]"
              >
                Reserve Now
              </button>
              <p className="mt-3 text-xs text-[#6b5d4f]">
                {room.isAvailable
                  ? "Instant confirmation · Free cancellation within 24 hours"
                  : "Currently under maintenance. Please check other dates."}
              </p>
            </div>
          </aside>
        </section>
      </div>
      <GuestSlideOver
        isOpen={isGuestOpen}
        onClose={() => setIsGuestOpen(false)}
      />
    </div>
  );
};

export default RoomDetailsPage;
