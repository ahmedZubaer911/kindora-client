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

export interface CommunityStats {
  totalEvents: number;
  totalParticipants: number;
  upcomingEvents: number;
  completedEvents: number;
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
    throw new Error(error?.message || "Please log in to create an event.");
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

// GET: Fetch events created by the logged-in user
export async function getMyEvents(): Promise<Event[]> {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please log in to view your events.");
  }

  const response = await fetch(`${API_URL}/api/events/mine`, {
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
    cache: "no-store",
  });

  const result: EventsResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error("Failed to fetch your events.");
  }

  return result.events;
}

// PUT: Update an existing event
export async function updateEvent(id: string, eventData: NewEvent) {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please log in to update an event.");
  }

  const response = await fetch(`${API_URL}/api/events/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
    },
    body: JSON.stringify(eventData),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update event.");
  }

  return result;
}

// DELETE: Delete an existing event
export async function deleteEvent(id: string) {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please log in to delete an event.");
  }

  const response = await fetch(`${API_URL}/api/events/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete event.");
  }

  return result;
}

// Fetch a single event by ID
export async function getEventById(id: string): Promise<Event> {
  if (!API_URL) throw new Error("Backend API URL is not configured.");

  const response = await fetch(`${API_URL}/api/events/${id}`, {
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch event.");
  }

  return result.event;
}

// Join an event
export async function joinEvent(id: string) {
  if (!API_URL) throw new Error("Backend API URL is not configured.");

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please log in to join this event.");
  }

  const response = await fetch(`${API_URL}/api/events/${id}/join`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to join event.");
  }

  return result;
}

// Fetch events joined by the logged-in user
export async function getJoinedEvents(): Promise<Event[]> {
  if (!API_URL) throw new Error("Backend API URL is not configured.");

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please log in to view joined events.");
  }

  const response = await fetch(`${API_URL}/api/events/joined`, {
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch joined events.");
  }

  return result.events;
}

// GET: Fetch the latest 6 upcoming events
export async function getLatestEvents(): Promise<Event[]> {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const response = await fetch(`${API_URL}/api/events/latest`, {
    cache: "no-store",
  });

  const result: EventsResponse = await response.json();

  console.log("Latest events API response:", result);
  console.log("Latest events count:", result.events?.length);

  if (!response.ok || !result.success) {
    throw new Error("Failed to fetch latest events.");
  }

  return result.events;
}

// GET: Fetch community impact statistics
export async function getCommunityStats(): Promise<CommunityStats> {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const response = await fetch(`${API_URL}/api/events/stats`, {
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error("Failed to fetch community statistics.");
  }

  return result.stats;
}
