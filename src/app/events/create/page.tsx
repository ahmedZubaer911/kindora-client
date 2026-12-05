"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { createEvent, type NewEvent } from "@/lib/events";

const initialForm: NewEvent = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  eventDate: "",
};

export default function CreateEventPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [formData, setFormData] = useState<NewEvent>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customEventType, setCustomEventType] = useState("");

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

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

    if (new Date(formData.eventDate) <= new Date()) {
      toast.error("Please select a future event date.");
      return;
    }

    try {
      setIsSubmitting(true);

      const eventData = {
        ...formData,
        eventDate: new Date(formData.eventDate).toISOString(),
      };

      await createEvent(eventData);

      toast.success("Your event has been created successfully!");
      setFormData(initialForm);
      router.push("/events");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create event.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPending || !session) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#6F9471]">
            Make a Difference
          </p>

          <h1 className="font-serif text-4xl font-bold text-[#315C43] dark:text-[#A7C5A9]">
            Create an Event
          </h1>

          <p className="mt-3 text-muted-foreground">
            Bring people together and make something meaningful happen.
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
              placeholder="e.g. Community Tree Plantation"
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
              placeholder="Tell people what your event is about..."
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
              name="eventType"
              value={
                [
                  "Community Service",
                  "Environment",
                  "Education",
                  "Health",
                  "Fundraising",
                ].includes(formData.eventType)
                  ? formData.eventType
                  : formData.eventType && formData.eventType !== "Other"
                    ? "Custom"
                    : formData.eventType
              }
              onChange={(e) => {
                const value = e.target.value;

                if (value === "Custom") {
                  setFormData((previous) => ({
                    ...previous,
                    eventType: customEventType,
                  }));
                } else {
                  setFormData((previous) => ({
                    ...previous,
                    eventType: value,
                  }));
                  setCustomEventType("");
                }
              }}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
            >
              <option value="">Select an event type</option>
              <option value="Community Service">Community Service</option>
              <option value="Environment">Environment</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
              <option value="Fundraising">Fundraising</option>
              <option value="Custom">Custom Type</option>
            </select>

            {formData.eventType === "Custom" ||
            ![
              "",
              "Community Service",
              "Environment",
              "Education",
              "Health",
              "Fundraising",
            ].includes(formData.eventType) ? (
              <input
                type="text"
                value={customEventType}
                onChange={(e) => {
                  setCustomEventType(e.target.value);
                  setFormData((previous) => ({
                    ...previous,
                    eventType: e.target.value,
                  }));
                }}
                placeholder="Enter your custom event type"
                required
                className="mt-3 w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-[#6F9471]"
              />
            ) : null}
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
              placeholder="https://example.com/image.jpg"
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
              placeholder="e.g. Rangpur, Bangladesh"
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#315C43] px-6 py-3 font-semibold text-white transition hover:bg-[#244632] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating Event..." : "Create Event"}
          </button>
        </form>
      </div>
    </section>
  );
}
