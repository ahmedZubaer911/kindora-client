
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
