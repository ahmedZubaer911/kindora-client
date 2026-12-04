
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  getEventById,
  getJoinedEvents,
  joinEvent,
  type Event,
} from "@/lib/events";

export default function EventDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const eventId = params.id;

  const { data: session, isPending } = authClient.useSession();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setLoading(true);

        const eventData = await getEventById(eventId);
        setEvent(eventData);

        if (session?.user) {
          const joinedEvents = await getJoinedEvents();
          setHasJoined(
            joinedEvents.some((item) => item._id === eventId),
          );
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load event.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (!isPending && eventId) {
      loadEvent();
    }
  }, [eventId, session, isPending]);

  const handleJoin = async () => {
    if (!session) {
      toast.error("Please log in to join this event.");
      router.push("/login");
      return;
    }

    try {
      setJoining(true);
      await joinEvent(eventId);
      setHasJoined(true);
      toast.success("You have successfully joined this event!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to join event.",
      );
    } finally {
      setJoining(false);
    }
  };

  if (loading || isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading event...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-2xl font-semibold">Event not found</h2>
        <Link href="/events" className="text-primary underline">
          Back to events
        </Link>
      </div>
    );
  }

  return (
    <section className="px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/events"
          className="mb-6 inline-block text-sm text-primary hover:underline"
        >
          ← Back to Upcoming Events
        </Link>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div
            className="h-64 w-full bg-cover bg-center sm:h-96"
            style={{ backgroundImage: `url("${event.thumbnail}")` }}
            role="img"
            aria-label={event.title}
          />

          <div className="space-y-6 p-6 sm:p-10">
            <div>
              <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-foreground">
                {event.eventType}
              </span>

              <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
                {event.title}
              </h1>
            </div>

            <div className="grid gap-4 rounded-xl bg-secondary/50 p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Date and time</p>
                <p className="mt-1 font-medium">
                  {new Date(event.eventDate).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="mt-1 font-medium">{event.location}</p>
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-xl font-semibold">About this event</h2>
              <p className="whitespace-pre-line leading-8 text-muted-foreground">
                {event.description}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              {hasJoined ? (
                <button
                  disabled
                  className="rounded-lg bg-secondary px-7 py-3 font-semibold text-foreground"
                >
                  Already Joined
                </button>
              ) : (
                <button
                  onClick={handleJoin}
                  disabled={joining || new Date(event.eventDate) <= new Date()}
                  className="rounded-lg bg-primary px-7 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {joining ? "Joining..." : "Join This Event"}
                </button>
              )}

              {!session && (
                <p className="mt-3 text-sm text-muted-foreground">
                  You need to log in before joining this event.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
