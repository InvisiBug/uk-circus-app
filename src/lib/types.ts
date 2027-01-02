export type Theme = "light" | "dark";

export type User = {
  _id: string;
  username: string;
  isAdmin: boolean;
  favouriteWorkshopIds: Record<string, string[]>;
};

export type AdminMessage = {
  id: string;
  eventId: string;
  message: string;
  createdAt: string;
};

export interface LightboxImage {
  src: string;
  alt: string;
  index: number;
  id: string;
}

export type EventWorkshop = {
  day?: string;
  name: string;
  prop: string;
  instructor: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  level: string;
  location: string;
  description: string;
  cancelled?: boolean;
  cancelledNotes?: string;
};

/** Workshop response as serialized over HTTP (Date values arrive as ISO strings). */
export type ApiWorkshop = Omit<EventWorkshop, "date" | "startTime" | "endTime"> & {
  id: string;
  eventId: string;
  date: string;
  startTime: string;
  endTime: string;
};

export type EventVendor = {
  id?: string;
  number?: number;
  name: string;
  description?: string;
  offerings?: string[];
  availableOnSite: boolean;
};

export type Event = {
  /** Public API identity. */
  id?: string;
  /** Legacy/local identity used by static event data and admin forms. */
  _id?: string;
  name: string;
  createdAt?: Date;
  location?: string;
  updatedAt?: Date;
  description: string;
  dates: {
    start: Date | null;
    finish: Date | null;
  };
  vendors?: EventVendor[];
  locationLink?: string;
};

export type Timeslot = {
  start: string;
  end: string;
};

export type EventGroup = "Past" | "Current" | "Upcoming";
