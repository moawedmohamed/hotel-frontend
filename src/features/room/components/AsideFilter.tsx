
const AsideFilter = () => {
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
                className="mt-2 w-full text-sm text-[#2d2a26]"
              />
            </label>
            <label className="rounded-2xl border border-[#e0d4c6] bg-white px-4 py-3 text-xs text-[#6a5b4b]">
              Check Out
              <input
                type="date"
                className="mt-2 w-full text-sm text-[#2d2a26]"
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
              <span>$450</span>
              <span>$2,500+</span>
            </div>
            <input
              type="range"
              min="450"
              max="2500"
              defaultValue="1800"
              className="w-full accent-[#1f1f1f]"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9a7f63]">
            Room Category
          </p>
          <div className="mt-3 space-y-2 text-sm text-[#2d2a26]">
            {[
              "Royal Penthouse",
              "Executive Suites",
              "Terrace Garden Rooms",
              "Heritage Wings",
            ].map((label) => (
              <label
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-1 hover:border-[#e0d4c6]"
              >
                <input type="checkbox" className="accent-[#1f1f1f]" />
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
              "Private Infinity Pool",
              "In-room Spa Services",
              "Butler Service 24/7",
            ].map((label) => (
              <label
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-1 hover:border-[#e0d4c6]"
              >
                <input type="checkbox" className="accent-[#1f1f1f]" />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button className="w-full rounded-full bg-[#1f1f1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#2f2f2f]">
          Apply Filters
        </button>
      </div>
    </aside>
  );
};

export default AsideFilter;
