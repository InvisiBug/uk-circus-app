import type { ApiWorkshop, EventWorkshop } from "@/lib/types";
import { jsonRequest, request } from "./client";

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
