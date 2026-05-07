const SkeletonBlock = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded-2xl bg-[#efe5d6] ${className}`} />
);

const SuiteSkeleton = () => (
  <div className="space-y-6">
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#f3e9dc]">
        <SkeletonBlock className="h-full w-full" />
      </div>
      <div className="flex h-full flex-col justify-between rounded-3xl border border-[#e6d6c3] bg-gradient-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] p-5">
        <div className="space-y-4">
          <SkeletonBlock className="h-3 w-36" />
          <SkeletonBlock className="h-6 w-3/4" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-5/6" />
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="space-y-3">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-6 w-32" />
          </div>
          <SkeletonBlock className="h-10 w-32 rounded-full" />
        </div>
      </div>
    </div>

    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={`suite-skeleton-${index}`}
          className="overflow-hidden rounded-3xl border border-[#e6d6c3] bg-gradient-to-b from-[#fffaf4] via-[#fbf2e7] to-[#f3e6d6] p-4"
        >
          <div className="relative aspect-10/9 overflow-hidden rounded-2xl bg-[#f3e9dc]">
            <SkeletonBlock className="h-full w-full" />
          </div>
          <div className="mt-4 space-y-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-5 w-3/4" />
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-4 w-24" />
              <SkeletonBlock className="h-4 w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default SuiteSkeleton;
