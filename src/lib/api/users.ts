import type { User } from "@/lib/types";
import { jsonRequest, request } from "./client";

export const usersApi = {
  createUser: async (username: string) => {
    const response = await request("/api/users", jsonRequest("POST", { username }));
    return { user: (await response.json()) as User, created: response.status === 201 };
  },

  getUsers: async () => (await request("/api/users")).json() as Promise<User[]>,

  getUserByUsername: async (username: string) => (await request(`/api/users/by-username/${encodeURIComponent(username)}`)).json() as Promise<User>,

  setWorkshopFavourite: async (username: string, eventId: string, workshopId: string, isFavourite: boolean) => {
    const response = await request(`/api/users/by-username/${encodeURIComponent(username)}/favourites`, jsonRequest("PATCH", { eventId, workshopId, isFavourite }));
    return (await response.json()) as User;
  },

  setAdminStatus: async (_id: string, isAdmin: boolean) => {
    const response = await request(`/api/users/${encodeURIComponent(_id)}`, jsonRequest("PATCH", { isAdmin }));
    return (await response.json()) as User;
  },

  deleteUser: async (_id: string) => {
    await request(`/api/users/${_id}`, { method: "DELETE" });
  },
};
