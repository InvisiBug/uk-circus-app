import type { AdminMessage } from "@/lib/types";
import { jsonRequest, request } from "./client";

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
