import { useState, type FormEvent } from "react";
import {
  getReviewErrorMessage,
  useCreateReview,
} from "../../features/reviews/hooks/useCreateReview";
import { useReviews } from "../../features/reviews/hooks/useReviews";
import { useBookingStore } from "../../features/guest/store/bookingStore";

export const AboutPage = () => {
  const { data: reviews, isLoading: isLoadingReviews } = useReviews();
  const [visibleReviews, setVisibleReviews] = useState(6);
  const {
    mutate: createReview,
    isPending,
    isSuccess,
    error,
  } = useCreateReview();
  const reviewErrorMessage = error ? getReviewErrorMessage(error) : null;
  const { id: reservationId } = useBookingStore();
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const hotelId = 1;

  const canSubmit =
    rating.trim() !== "" &&
    Boolean(reservationId) &&
    Number(rating) >= 1 &&
    Number(rating) <= 5;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!reservationId) {
      return;
    }

    createReview(
      {
        rating: Number(rating),
        comment: comment.trim() || undefined,
        hotelId,
        reservationId: Number(reservationId),
      },
      {
        onSuccess: () => {
          setComment("");
          setRating("5");
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-[#fbf7f1] text-[#1f1f1f]">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
              About Luxaria
            </p>
            <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Heritage hospitality, modern indulgence.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-[#6c6358] sm:text-base">
              Luxaria is a curated collection of refined stays designed for
              travelers who value calm, detail, and meaningful service. Every
              suite, experience, and culinary moment is crafted around your pace
              and preferences.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#eadfd2] bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#b28a5b]">
                  Signature
                </p>
                <h2 className="mt-2 text-lg font-semibold">Private Retreats</h2>
                <p className="mt-2 text-sm text-[#6c6358]">
                  Spacious suites with panoramic views, curated art, and bespoke
                  concierge access.
                </p>
              </div>
              <div className="rounded-3xl border border-[#eadfd2] bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#b28a5b]">
                  Culinary
                </p>
                <h2 className="mt-2 text-lg font-semibold">
                  Chef&apos;s Table
                </h2>
                <p className="mt-2 text-sm text-[#6c6358]">
                  Seasonal menus inspired by the coastline and elevated by
                  world-class sommeliers.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#eadfd2] bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-[#6c6358]">
              Leave a Comment
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#122741]">
              Share your stay
            </h2>
            <p className="mt-2 text-sm text-[#6c6358]">
              Tell us about your experience and help us elevate every detail.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {!reservationId ? (
                <div className="rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] p-4 text-sm text-[#6c6358]">
                  Please complete a reservation before leaving a review.
                </div>
              ) : null}
              <input
                className="w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                placeholder="Rating (1-5)"
                type="number"
                min={1}
                max={5}
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                required
              />
              <textarea
                className="min-h-[140px] w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                placeholder="Leave a comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />

              {isSuccess ? (
                <div className="rounded-2xl border border-[#dfe7d9] bg-[#f2f7ef] px-4 py-3 text-xs uppercase tracking-[0.2em] text-[#4f6a49]">
                  Review submitted successfully.
                </div>
              ) : null}

              {reviewErrorMessage ? (
                <div className="rounded-2xl border border-[#f1d0c7] bg-[#fdebe6] px-4 py-3 text-xs uppercase tracking-[0.2em] text-[#8a3b2f]">
                  {reviewErrorMessage}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={!canSubmit || isPending}
                className="w-full rounded-full bg-[#1b1c1f] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#2b2d32] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Sending..." : "Submit Comment"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
                Guest Feedback
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#1f1f1f]">
                Recent Reviews
              </h2>
              <p className="mt-2 text-sm text-[#6c6358]">
                Explore what guests share after their stay.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {isLoadingReviews ? (
              <div className="rounded-3xl border border-[#eadfd2] bg-white/80 p-5 text-sm text-[#6c6358]">
                Loading reviews...
              </div>
            ) : reviews && reviews.length > 0 ? (
              reviews.slice(0, visibleReviews).map((review) => (
                <div
                  key={review.id}
                  className="rounded-3xl border border-[#eadfd2] bg-white/80 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#b28a5b]">
                      Rating {review.rating}/5
                    </p>
                    <span className="text-xs text-[#6c6358]">
                      Hotel {review.hotel?.name || `#${review.hotelId}`}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#3f3b36]">
                    {review.comment || "No comment provided."}
                  </p>
                  <div className="mt-4 text-xs text-[#6c6358]">
                    Reservation #{review.reservationId}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-[#eadfd2] bg-white/80 p-5 text-sm text-[#6c6358]">
                No reviews yet. Be the first to share your stay.
              </div>
            )}
          </div>

          {reviews && reviews.length > visibleReviews ? (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleReviews((count) => count + 6)}
                className="rounded-full border border-[#d9cfc2] bg-white/70 px-6 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:-translate-y-0.5 hover:border-[#c8b8a4] hover:bg-white hover:text-[#122741] hover:shadow-sm"
              >
                Load more
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
