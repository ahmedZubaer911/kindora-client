"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getLatestEvents, type Event } from "@/lib/events";

export default function LatestEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLatestEvents()
      .then((data) => {
        console.log("Events received by component:", data);
        setEvents(data);
      })
      .catch((error) => console.error("Failed to load latest events:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white px-5 py-20 lg:px-8 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6f9471] dark:text-[#edf3ed]">
            Make an Impact
          </span>

          <h2 className="mt-3 font-(family-name:--font-playfair) text-4xl font-bold text-[#24352b] md:text-5xl dark:text-green-200">
            Upcoming Events
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#68766c] dark:text-[#a6b8a8]">
            Find meaningful opportunities to connect, contribute, and make your
            community a better place.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-[#e8ece5] dark:bg-[#223328]"
              />
            ))}
          </div>
        ) : events.length === 0 ? (
          <p className="py-12 text-center text-[#68766c] dark:text-[#a6b8a8]">
            No upcoming events available right now.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-[#e8ece5] bg-[#faf9f6] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#34483a] dark:bg-[#223328]"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={event.thumbnail}
                    alt={event.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#315c43] dark:bg-[#26392d] dark:text-[#b7d2b8]">
                    {event.eventType}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-(family-name:--font-playfair) text-xl font-bold text-[#24352b] dark:text-[#e8eee8]">
                    {event.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm text-[#68766c] dark:text-[#a6b8a8]">
                    <p>📅 {new Date(event.eventDate).toLocaleDateString()}</p>
                    <p>📍 {event.location}</p>
                  </div>

                  <div className="mt-5 flex justify-center">
                    <Link
                      href={`/events/${event._id}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#315c43] bg-[#315c43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244832] dark:border-[#8eae91] dark:hover:bg-[#26392d]"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-[#315c43] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244832]"
          >
            Explore All Events <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
