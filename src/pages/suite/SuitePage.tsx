import { useNavigate } from "react-router-dom";
import AsideFilter from "../../features/room/components/AsideFilter";
import SuiteSkeleton from "../../features/room/components/SuiteSkeleton";
import { useGetRooms } from "../../features/room/hooks/useGetRooms";
import { useState } from "react";
import type { RoomFilters } from "../../interfaces";
const fallbackImage = "/src/img/Gemini_Generated_Image_h92zbih92zbih92z.png";

const formatPrice = (value: number | string | undefined) => {
  const numeric = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numeric)
    ? new Intl.NumberFormat("en-US").format(numeric)
    : "—";
};

const SuitePage = () => {
  const [filters, setFilters] = useState<RoomFilters>({
    minPrice: 50,
    maxPrice: 2500,
    categories: [] as string[],
    amenities: [] as string[],
    checkIn: "",
    checkOut: "",
  });
  const [appliedFilters, setAppliedFilters] = useState<RoomFilters>(filters);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const limit = 5;
  const { data, isLoading, isError, error } = useGetRooms(
    page,
    limit,
    appliedFilters,
  );
  console.log(error);
  const rawData = data;
  const rooms = rawData?.data.flatMap((group) => group.rooms) ?? [];
  const featuredRoom = rooms[0];
  const featuredUnavailable = featuredRoom?.isAvailable === false;
  const gridRooms = rooms.slice(1);
  const hasPrevPage = page > 1;
  const hasNextPage = rooms.length >= limit;
  console.log(filters.minPrice);
  const suitesCountLabel = `${rooms.length} Suites available for your dates`;

  return (
    <div className="min-h-screen bg-[#f8f4ee] text-[#1f1f1f]">
      <div className="mx-auto max-w-[1680px] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
          <AsideFilter
            filters={filters}
            setFilters={setFilters}
            onApplyFilters={() => {
              setAppliedFilters({
                ...filters,
                categories: [...(filters.categories ?? [])],
                amenities: [...(filters.amenities ?? [])],
              });
              setPage(1);
            }}
          />
          <main>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#1f1f1f]">
                  Refine Your Stay
                </h1>
                <p className="mt-2 text-sm text-[#6c6358]">
                  {suitesCountLabel}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#6c6358]">
                Sort By
                <select className="rounded-full border border-[#e2d6c8] bg-white px-3 py-2 text-xs font-semibold text-[#2d2a26]">
                  <option>Exclusivity (High to Low)</option>
                  <option>Price (Low to High)</option>
                  <option>Price (High to Low)</option>
                </select>
              </div>
            </div>

            <div className="mt-8">
              {isLoading && <SuiteSkeleton />}

              {isError && (
                <div className="rounded-3xl border border-dashed border-[#e1d6c8] bg-white px-6 py-10 text-center text-sm text-[#6c6358]">
                  We could not load the suites right now. Please try again.
                </div>
              )}

              {!isLoading && !isError && rooms.length === 0 && (
                <div className="rounded-3xl border border-dashed border-[#e1d6c8] bg-white px-6 py-10 text-center text-sm text-[#6c6358]">
                  No suites match your selection yet.
                </div>
              )}

              {!isLoading && !isError && featuredRoom && (
                <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1">
                    <img
                      src={featuredRoom.images?.[0] || fallbackImage}
                      alt={featuredRoom.title}
                      className={`h-full w-full object-cover ${
                        featuredUnavailable ? "opacity-60 grayscale" : ""
                      } transition duration-500 group-hover:scale-[1.03]`}
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-[#1f1f1f]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white">
                      {featuredUnavailable ? "Maintenance" : "Available"}
                    </div>
                  </div>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#e6d6c3] bg-gradient-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] p-5 text-[#2b241c] shadow-[0_24px_60px_-45px_rgba(120,84,44,0.6)] ring-1 ring-[#e7d6bf]/70">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#c9a46a]">
                      Floor {featuredRoom.roomNumber} · {featuredRoom.type}
                    </p>
                    <h2 className="mt-3 text-xl font-semibold text-[#2b241c]">
                      {featuredRoom.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#6b5d4f]">
                      {featuredRoom.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                          From
                        </p>
                        <p className="text-xl font-semibold text-[#2b241c]">
                          ${formatPrice(featuredRoom.price)} / night
                        </p>
                      </div>
                      <button className="rounded-full bg-[#c9a46a] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#2b241c] transition hover:bg-[#d7b783]">
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {!isLoading && !isError && gridRooms.length > 0 && (
                <div
                  className="mt-5 grid gap-4   
                            grid-cols-1 
                          sm:grid-cols-2 
                          md:grid-cols-3 
                          lg:grid-cols-3"
                >
                  {gridRooms.map((room) => {
                    const isUnavailable = room.isAvailable === false;
                    return (
                      <div
                        key={room.id ?? room.title}
                        className="group min-h-100 min-w-50 overflow-hidden rounded-3xl border border-[#e6d6c3] bg-linear-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] text-[#2b241c] shadow-[0_20px_45px_-35px_rgba(120,84,44,0.45)] ring-1 ring-[#e7d6bf]/60 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_55px_-35px_rgba(120,84,44,0.55)]"
                      >
                        <div className="relative aspect-10/9 overflow-hidden">
                          <img
                            src={room.images?.[0] || fallbackImage}
                            alt={room.title}
                            className={`h-full w-full object-cover ${
                              isUnavailable ? "opacity-60 grayscale" : ""
                            } transition duration-500 group-hover:scale-[1.03]`}
                          />
                          <span className="absolute left-4 top-4 rounded-full border border-[#f0e2cf] bg-[#f8eedf]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7a5a2e] backdrop-blur">
                            {isUnavailable ? "Maintenance" : room.type}
                          </span>
                        </div>
                        <div className="p-4">
                          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                            Floor {room.roomNumber}
                          </p>
                          <h3 className="mt-2 text-base font-semibold text-[#2b241c]">
                            {room.title}
                          </h3>
                          <div className="mt-4 flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#2b241c]">
                              ${formatPrice(room.price)} / night
                            </span>
                            <button
                              onClick={() => {
                                console.log(room);
                                console.log("rooms");
                                navigate(`/room/${room.id}`);
                                console.log("first");
                              }}
                              className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a46a] transition hover:text-[#2b241c]"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {!isLoading && !isError && rooms.length >= 0 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#eadcc7] bg-[#fffaf4] px-5 py-4 text-sm text-[#6b5d4f]">
                  <div className="text-xs uppercase tracking-[0.3em] text-[#c9a46a]">
                    Page {page}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                      disabled={!hasPrevPage}
                      className="rounded-full border border-[#e6d6c3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#2b241c] transition hover:border-[#c9a46a] hover:text-[#1f1f1f] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => setPage((prev) => prev + 1)}
                      disabled={!hasNextPage}
                      className="rounded-full bg-[#c9a46a] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#2b241c] transition hover:bg-[#d7b783] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SuitePage;
