
import Image from "next/image";
import Link from "next/link";
import { getUpcomingEvents, type Event } from "@/lib/events";

export const instant = false;

export default async function EventsPage() {
  let events: Event[] = [];
  let hasError = false;

  try {
    events = await getUpcomingEvents();
  } catch (error) {
    console.error("Events page error:", error);
    hasError = true;
  }

  return (
    <section className="min-h-screen bg-[#faf9f6] px-5 py-16 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6f9471]">
            Find Your Purpose
          </span>

          <h1 className="mt-3 font-(family-name:--font-playfair) text-4xl font-bold text-[#24352b] md:text-5xl dark:text-[#edf3ed]">
            Upcoming Events
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#68766c] dark:text-[#a6b8a8]">
            Discover meaningful opportunities, meet wonderful people,
            and make a positive difference in your community.
          </p>
        </div>

        {hasError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="text-red-700 dark:text-red-300">
              Unable to load events. Please try again later.
            </p>
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-[#e5e9e2] bg-white px-6 py-16 text-center dark:border-[#34483a] dark:bg-[#223328]">
            <h2 className="text-xl font-semibold text-[#24352b] dark:text-[#e8eee8]">
              No Upcoming Events Yet
            </h2>
            <p className="mt-3 text-[#68766c] dark:text-[#a6b8a8]">
              Check back soon for new opportunities to get involved.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#34483a] dark:bg-[#223328]"
              >
                <div className="relative h-56">
                  <Image
                    src={event.thumbnail}
                    alt={event.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <span className="inline-block rounded-full bg-[#e9eee7] px-3 py-1 text-xs font-semibold text-[#315c43] dark:bg-[#26392d] dark:text-[#b7d2b8]">
                    {event.eventType}
                  </span>

                  <h2 className="mt-4 text-xl font-semibold text-[#24352b] dark:text-[#e8eee8]">
                    {event.title}
                  </h2>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#68766c] dark:text-[#a6b8a8]">
                    {event.description}
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-[#68766c] dark:text-[#a6b8a8]">
                    <p>
                      📅{" "}
                      {new Date(event.eventDate).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </p>
                    <p>📍 {event.location}</p>
                  </div>

                  <Link
                    href={`/events/${event._id}`}
                    className="mt-6 flex justify-center rounded-lg border border-[#315c43] px-5 py-2.5 text-sm font-semibold text-[#315c43] transition hover:bg-[#e9eee7] dark:border-[#8eae91] dark:text-[#b7d2b8] dark:hover:bg-[#26392d]"
                  >
                    View Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
