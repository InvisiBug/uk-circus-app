export type Theme = "light" | "dark";

export interface LightboxImage {
  src: string;
  alt: string;
  index: number;
  id: string;
}

export type CalendarEvent = {
  id: string;
  date: string;
  start: string;
  end: string;
  title: string;
  host: string;
  category: string;
  icon?: string;
  description?: string;
  location?: string;
};
