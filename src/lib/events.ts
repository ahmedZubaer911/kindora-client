
import { authClient } from "@/lib/auth-client";

export interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
  creatorEmail: string;
}

interface EventsResponse {
  success: boolean;
  count: number;
  events: Event[];
}

export interface NewEvent {
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}


const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getUpcomingEvents(): Promise<Event[]> {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const response = await fetch(`${API_URL}/api/events`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming events.");
  }

  const data: EventsResponse = await response.json();

  if (!data.success) {
    throw new Error("Could not load upcoming events.");
  }

  return data.events;
}

export async function createEvent(eventData: NewEvent) {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error(
      error?.message || "Please log in to create an event."
    );
  }

  const response = await fetch(`${API_URL}/api/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
    },
    body: JSON.stringify(eventData),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create event.");
  }

  return result;
}