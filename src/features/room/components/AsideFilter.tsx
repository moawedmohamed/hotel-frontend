import type { RoomFilters } from "../../../interfaces";

interface AsideFilterProps {
  filters: RoomFilters;

  setFilters: React.Dispatch<React.SetStateAction<RoomFilters>>;

  onApplyFilters: () => void;
}

const AsideFilter = ({
  filters,
  setFilters,
  onApplyFilters,
}: AsideFilterProps) => {
  const handleCategoryChange = (categories: string) => {
    setFilters((prev) => {
      const exist = prev.categories?.includes(categories);
      return {
        ...prev,
        categories: exist
          ? prev.categories?.filter((c) => c !== categories)
          : [...(prev.categories ?? []), categories],
      };
    });
  };
  const handleAmenityChange = (amenities: string) => {
    setFilters((prev) => {
      const exist = prev.amenities?.includes(amenities);
      return {
        ...prev,
        amenities: exist
          ? prev.amenities?.filter((a) => a !== amenities)
          : [...(prev.amenities ?? []), amenities],
      };
    });
  };
  return (
    <aside className="self-start rounded-3xl bg-[#f2e9de] p-6 text-[#2d2a26] shadow-sm">
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#9a7f63]">
            Refine your stay
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[#241f1a]">
            Tailor the available suites to your preference.
          </h2>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7f63]">
            Dates
          </p>
          <div className="mt-3 grid gap-3">
            <label className="rounded-2xl border border-[#e0d4c6] bg-white px-4 py-3 text-xs text-[#6a5b4b]">
              Check In
              <input
                type="date"
                value={filters.checkIn}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    checkIn: e.target.value,
                  })
                }
              />
            </label>
            <label className="rounded-2xl border border-[#e0d4c6] bg-white px-4 py-3 text-xs text-[#6a5b4b]">
              Check Out
              <input
                type="date"
                value={filters.checkOut}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    checkOut: e.target.value,
                  })
                }
              />
            </label>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7f63]">
            Price Range
          </p>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#6a5b4b]">
              <span>${filters.minPrice}</span>
              <span>${filters.maxPrice}+</span>
            </div>
            <input
              type="range"
              min="50"
              max="2500"
              value={filters.minPrice}
              onChange={(e) => {
                const value = Number(e.currentTarget.value);
                setFilters((prev) => ({
                  ...prev,
                  minPrice: Math.min(value, filters.maxPrice ?? value),
                }));
              }}
              className="w-full accent-[#1f1f1f]"
            />
          </div>
          <div className="mt-4 space-y-3">
            <input
              type="range"
              min="50"
              max="2500"
              value={filters.maxPrice}
              onChange={(e) => {
                const value = Number(e.currentTarget.value);
                setFilters((prev) => ({
                  ...prev,
                  maxPrice: Math.max(value, filters.minPrice ?? value),
                }));
              }}
              className="w-full accent-[#1f1f1f]"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7f63]">
            Room Category
          </p>
          <div className="mt-3 space-y-2 text-sm text-[#2d2a26]">
            {["Suite", "Single", "double"].map((label) => (
              <label
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-1 hover:border-[#e0d4c6]"
              >
                <input
                  type="checkbox"
                  className="accent-[#1f1f1f]"
                  checked={filters.categories?.includes(label)}
                  onChange={() => handleCategoryChange(label)}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7f63]">
            Amenities
          </p>
          <div className="mt-3 space-y-2 text-sm text-[#2d2a26]">
            {[
              "High-speed WiFi",
              "Air conditioning",
              "Luxury spa",
              "Private pool",
              "Concierge",
              "Daily housekeeping",
            ].map((label) => (
              <label
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-1 hover:border-[#e0d4c6]"
              >
                <input
                  type="checkbox"
                  className="accent-[#1f1f1f]"
                  checked={filters.amenities?.includes(label)}
                  onChange={() => handleAmenityChange(label)}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={onApplyFilters}
          className="w-full cursor-pointer rounded-full bg-[#1f1f1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#2f2f2f]"
        >
          Apply Filters
        </button>
      </div>
    </aside>
  );
};

export default AsideFilter;
