"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getJoinedEvents, type Event } from "@/lib/events";

export default function JoinedEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login?callbackUrl=/joined-events");
      return;
    }

    if (!isPending && session) {
      getJoinedEvents()
        .then(setEvents)
        .catch((error) => {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to load joined events.",
          );
        })
        .finally(() => setLoading(false));
    }
  }, [isPending, session, router]);

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading your joined events...</p>
      </div>
    );
  }

  if (!session) return null;

  return (
    <section className="min-h-[60vh] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Your participation
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Joined Events</h1>
          <p className="mt-3 text-muted-foreground">
            Keep track of the events you&apos;re participating in.
          </p>
        </div>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
            <h2 className="text-xl font-semibold">
              You haven&apos;t joined any events yet.
            </h2>
            <p className="mt-2 text-muted-foreground">
              Discover upcoming events and find something meaningful to join.
            </p>
            <Link
              href="/events"
              className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <div className="relative h-48">
                  <Image
                    src={event.thumbnail}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                    {event.eventType}
                  </span>

                  <h2 className="text-xl font-semibold">{event.title}</h2>

                  <p className="text-sm text-muted-foreground">
                    {new Date(event.eventDate).toLocaleString()}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {event.location}
                  </p>

                  <Link
                    href={`/events/${event._id}`}
                    className="pt-2 flex justify-center rounded-lg border border-[#315c43] px-5 py-2.5 text-sm font-semibold text-[#315c43] transition hover:bg-[#e9eee7] dark:border-[#8eae91] dark:text-[#b7d2b8] dark:hover:bg-[#26392d]"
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
