export type Theme = "light" | "dark";

export interface LightboxImage {
  src: string;
  alt: string;
  index: number;
  id: string;
}

export type Workshop = {
  id: string;
  date: Date;
  start: string;
  end: string;
  title: string;
  host: string;
  category: string;
  icon?: string;
  description?: string;
  location: string;
  cancelled?: boolean;
  cancelledNotes?: string;
};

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
  updatedAt?: Date;
  description: string;
  dates: {
    start: Date | null;
    finish: Date | null;
  };
  vendors?: EventVendor[];
};
