"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { deleteEvent, getMyEvents, type Event } from "@/lib/events";
import Image from "next/image";

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/login?callbackUrl=/manage-events");
      return;
    }

    const loadEvents = async () => {
      try {
        const data = await getMyEvents();

        console.log("MY EVENTS RESPONSE:", data);
        setEvents(data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load your events.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, [isPending, session, router]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteEvent(id);

      setEvents((previous) => previous.filter((event) => event._id !== id));

      toast.success("Event deleted successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete event.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (isPending || !session || isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading your events...</p>
      </div>
    );
  }

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6F9471]">
              Your Contributions
            </p>

            <h1 className="font-serif text-4xl font-bold text-[#315C43] dark:text-[#A7C5A9]">
              Manage Events
            </h1>

            <p className="mt-3 text-muted-foreground">
              View and manage the events you have created.
            </p>
          </div>

          <Link
            href="/events/create"
            className="rounded-lg bg-[#315C43] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#244632]"
          >
            Create New Event
          </Link>
        </div>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-semibold">No events yet</h2>

            <p className="mt-3 text-muted-foreground">
              You haven&apos;t created any events. Start something meaningful!
            </p>

            <Link
              href="/events/create"
              className="mt-6 inline-block rounded-lg bg-[#315C43] px-6 py-3 font-semibold text-white hover:bg-[#244632]"
            >
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <Image
                  src={event.thumbnail}
                  alt={event.title}
                  width={500}
                  height={300}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />

                <div className="space-y-3 p-5">
                  <span className="inline-block rounded-full bg-[#6F9471]/15 px-3 py-1 text-xs font-semibold text-[#315C43] dark:text-[#A7C5A9]">
                    {event.eventType}
                  </span>

                  <h2 className="font-serif text-xl font-semibold">
                    {event.title}
                  </h2>

                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>

                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>Location: {event.location}</p>
                    <p>Date: {new Date(event.eventDate).toLocaleString()}</p>
                  </div>

                  <div className="flex gap-3 pt-3">
                    <Link
                      href={`/events/edit/${event._id}`}
                      className="flex-1 rounded-lg border border-[#315C43] px-4 py-2 text-center text-sm font-semibold text-[#315C43] transition hover:bg-[#315C43] hover:text-white dark:border-[#A7C5A9] dark:text-[#A7C5A9]"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(event._id)}
                      disabled={deletingId === event._id}
                      className="flex-1 rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                    >
                      {deletingId === event._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
