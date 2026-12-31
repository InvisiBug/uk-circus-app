import type { Event, EventWorkshop } from "@/lib/types";

function resolveApiBaseUrl() {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";
  const url = new URL(configuredUrl);
  const isLocalhostApi = url.hostname === "localhost" || url.hostname === "127.0.0.1";

  // On a phone/tablet, localhost points to that device, not the dev machine.
  // Use the host serving the client so LAN previews can reach the API too.
  if (typeof window !== "undefined" && isLocalhostApi && !["localhost", "127.0.0.1"].includes(window.location.hostname)) {
    url.hostname = window.location.hostname;
  }

  return url.href.replace(/\/+$/, "");
}

export const apiBaseUrl = resolveApiBaseUrl();

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  if (!response.ok) throw new Error(await readError(response));
  return response;
}

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? `Request failed (${response.status}).`;
  } catch {
    return `Request failed (${response.status}).`;
  }
}

function jsonRequest(method: "POST" | "PUT", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export const eventsApi = {
  getEvents: async () => (await request("/api/events")).json() as Promise<Event[]>,

  saveEvent: async (event: Event) => {
    const response = await request(event._id ? `/api/events/${event._id}` : "/api/events", jsonRequest(event._id ? "PUT" : "POST", event));
    return { event: (await response.json()) as Event, status: response.status };
  },

  deleteEvent: async (eventId: string) => {
    await request(`/api/events/${eventId}`, { method: "DELETE" });
  },
};

export const workshopsApi = {
  getWorkshops: async (eventId: string) => (await request(`/api/events/${eventId}/workshops`)).json() as Promise<Array<EventWorkshop & { id: string; eventId: string }>>,

  saveWorkshop: async (eventId: string, workshopId: string | undefined, workshop: EventWorkshop) => {
    const path = `/api/events/${eventId}/workshops${workshopId ? `/${workshopId}` : ""}`;
    const response = await request(path, jsonRequest(workshopId ? "PUT" : "POST", workshop));
    return (await response.json()) as EventWorkshop & { id: string; eventId: string };
  },

  deleteWorkshop: async (eventId: string, workshopId: string) => {
    await request(`/api/events/${eventId}/workshops/${workshopId}`, { method: "DELETE" });
  },
};
