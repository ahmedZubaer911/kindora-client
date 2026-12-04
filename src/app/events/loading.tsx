
export default function EventsLoading() {
  return (
    <section className="min-h-screen bg-[#faf9f6] px-5 py-16 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl">
        {/* Heading skeleton */}
        <div className="mb-12 flex flex-col items-center">
          <div className="h-4 w-36 animate-pulse rounded bg-[#e5e9e2] dark:bg-[#34483a]" />

          <div className="mt-5 h-10 w-64 animate-pulse rounded-lg bg-[#e5e9e2] dark:bg-[#34483a]" />

          <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-[#e5e9e2] dark:bg-[#34483a]" />
        </div>

        {/* Event card skeletons */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white dark:border-[#34483a] dark:bg-[#223328]"
            >
              <div className="h-56 animate-pulse bg-[#e5e9e2] dark:bg-[#34483a]" />

              <div className="p-6">
                <div className="h-5 w-24 animate-pulse rounded-full bg-[#e5e9e2] dark:bg-[#34483a]" />

                <div className="mt-5 h-6 w-3/4 animate-pulse rounded bg-[#e5e9e2] dark:bg-[#34483a]" />

                <div className="mt-4 h-4 w-full animate-pulse rounded bg-[#e5e9e2] dark:bg-[#34483a]" />

                <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-[#e5e9e2] dark:bg-[#34483a]" />

                <div className="mt-6 h-10 w-full animate-pulse rounded-lg bg-[#e5e9e2] dark:bg-[#34483a]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
