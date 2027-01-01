import type { Event } from "@/lib/types";
import { jsonRequest, request } from "./client";

export const eventsApi = {
  getEvents: async () => (await request("/api/events")).json() as Promise<Event[]>,

  getEvent: async (eventId: string) => (await request(`/api/events/${eventId}`)).json() as Promise<Event>,

  saveEvent: async (event: Event) => {
    const response = await request(`/api/events/`, jsonRequest(event._id ? "PUT" : "POST", event));
    return { event: (await response.json()) as Event, status: response.status };
  },

  deleteEvent: async (eventId: string) => {
    await request(`/api/events/${eventId}`, { method: "DELETE" });
  },
};
