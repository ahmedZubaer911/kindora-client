"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  getMyEvents,
  updateEvent,
  type Event,
  type NewEvent,
} from "@/lib/events";

const emptyForm: NewEvent = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  eventDate: "",
};

const EVENT_TYPES = [
  "Community Service",
  "Environment",
  "Education",
  "Health",
  "Fundraising",
];

function toLocalDateTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);

  return localDate.toISOString().slice(0, 16);
}

export default function EditEventPage() {
  const params = useParams<{ id: string }>();
  const eventId = params.id;

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [formData, setFormData] = useState<NewEvent>(emptyForm);
  const [originalData, setOriginalData] = useState<NewEvent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isCustomEventType, setIsCustomEventType] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/login");
      return;
    }

    const loadEvent = async () => {
      try {
        const events: Event[] = await getMyEvents();
        const event = events.find((item) => item._id === eventId);

        if (!event) {
          toast.error("Event not found or you don't own this event.");
          router.replace("/manage-events");
          return;
        }

        const eventData: NewEvent = {
          title: event.title,
          description: event.description,
          eventType: event.eventType,
          thumbnail: event.thumbnail,
          location: event.location,
          eventDate: toLocalDateTime(event.eventDate),
        };

        setFormData(eventData);
        setIsCustomEventType(!EVENT_TYPES.includes(event.eventType));
        setOriginalData(eventData);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load event.",
        );
        router.replace("/manage-events");
      } finally {
        setIsLoading(false);
      }
    };

    loadEvent();
  }, [isPending, session, eventId, router]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (originalData) {
      const hasChanges = Object.keys(originalData).some(
        (key) =>
          formData[key as keyof NewEvent] !==
          originalData[key as keyof NewEvent],
      );

      if (!hasChanges) {
        toast.info("No changes were made to this event.");
        return;
      }
    }

    if (new Date(formData.eventDate) <= new Date()) {
      toast.error("Please select a future event date.");
      return;
    }

    try {
      setIsSubmitting(true);

      const updatedEventData = {
        ...formData,
        eventDate: new Date(formData.eventDate).toISOString(),
      };

      await updateEvent(eventId, updatedEventData);

      toast.success("Event updated successfully!");
      router.push("/manage-events");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update event.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPending || !session || isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading event...</p>
      </div>
    );
  }

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#6F9471]">
            Update Your Contribution
          </p>

          <h1 className="font-serif text-4xl font-bold text-[#315C43] dark:text-[#A7C5A9]">
            Edit Event
          </h1>

          <p className="mt-3 text-muted-foreground">
            Make changes to your event information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-medium">
              Event Title
            </label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
              className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            />
          </div>

          <div>
            <label
              htmlFor="eventType"
              className="mb-2 block text-sm font-medium"
            >
              Event Type
            </label>

            <select
              id="eventType"
              value={isCustomEventType ? "Custom" : formData.eventType}
              onChange={(e) => {
                const value = e.target.value;

                if (value === "Custom") {
                  setIsCustomEventType(true);
                  setFormData((previous) => ({
                    ...previous,
                    eventType: "",
                  }));
                } else {
                  setIsCustomEventType(false);
                  setFormData((previous) => ({
                    ...previous,
                    eventType: value,
                  }));
                }
              }}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            >
              <option value="">Select an event type</option>
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
              <option value="Custom">Custom Type</option>
            </select>

            {isCustomEventType && (
              <input
                type="text"
                value={formData.eventType}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    eventType: e.target.value,
                  }))
                }
                placeholder="Enter your custom event type"
                required
                className="mt-3 w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
              />
            )}
          </div>

          <div>
            <label
              htmlFor="thumbnail"
              className="mb-2 block text-sm font-medium"
            >
              Thumbnail Image URL
            </label>
            <input
              id="thumbnail"
              name="thumbnail"
              type="url"
              value={formData.thumbnail}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            />
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-medium"
            >
              Event Location
            </label>
            <input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            />
          </div>

          <div>
            <label
              htmlFor="eventDate"
              className="mb-2 block text-sm font-medium"
            >
              Event Date and Time
            </label>
            <input
              id="eventDate"
              name="eventDate"
              type="datetime-local"
              value={formData.eventDate}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-lg bg-[#315C43] px-6 py-3 font-semibold text-white transition hover:bg-[#244632] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Saving Changes..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/manage-events")}
              className="rounded-lg border border-border px-6 py-3 font-semibold transition hover:bg-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
