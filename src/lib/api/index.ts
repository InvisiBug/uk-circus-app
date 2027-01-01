import type { AdminMessage, ApiWorkshop, Event, EventWorkshop, User } from "@/lib/types";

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

function jsonRequest(method: "POST" | "PUT" | "PATCH", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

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

export const workshopsApi = {
  getWorkshops: async (eventId: string) => (await request(`/api/events/${eventId}/workshops`)).json() as Promise<ApiWorkshop[]>,

  saveWorkshop: async (eventId: string, workshopId: string | undefined, workshop: EventWorkshop) => {
    const path = `/api/events/${eventId}/workshops${workshopId ? `/${workshopId}` : ""}`;
    const response = await request(path, jsonRequest(workshopId ? "PUT" : "POST", workshop));
    return (await response.json()) as ApiWorkshop;
  },

  submitWorkshop: async (eventId: string, workshop: EventWorkshop) => {
    const response = await request(`/api/events/${eventId}/workshop-submissions`, jsonRequest("POST", workshop));
    return (await response.json()) as ApiWorkshop;
  },

  deleteWorkshop: async (eventId: string, workshopId: string) => {
    await request(`/api/events/${eventId}/workshops/${workshopId}`, { method: "DELETE" });
  },
};

export const usersApi = {
  createUser: async (username: string) => {
    const response = await request("/api/users", jsonRequest("POST", { username }));
    return { user: (await response.json()) as User, created: response.status === 201 };
  },

  getUsers: async () => (await request("/api/users")).json() as Promise<User[]>,

  getUserByUsername: async (username: string) => (await request(`/api/users/by-username/${encodeURIComponent(username)}`)).json() as Promise<User>,

  setAdminStatus: async (_id: string, isAdmin: boolean) => {
    const response = await request(`/api/users/${encodeURIComponent(_id)}`, jsonRequest("PATCH", { isAdmin }));
    return (await response.json()) as User;
  },
  deleteUser: async (_id: string) => {
    await request(`/api/users/${_id}`, { method: "DELETE" });
  },
};

export const adminMessagesApi = {
  getMessages: async (eventId: string) => (await request(`/api/events/${eventId}/messages`)).json() as Promise<AdminMessage[]>,

  createMessage: async (eventId: string, message: string) => {
    const response = await request(`/api/events/${eventId}/messages`, jsonRequest("POST", { message }));
    return (await response.json()) as AdminMessage;
  },

  deleteMessage: async (eventId: string, messageId: string) => {
    await request(`/api/events/${eventId}/messages/${messageId}`, { method: "DELETE" });
  },
};
