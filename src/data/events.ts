import type { Event } from "@/lib/types";

export const eventOptions: Event[] = [
  {
    name: "BJC 2027",
    createdAt: new Date("2026-12-30T23:05:56.188Z"),
    dates: {
      start: new Date("2027-03-26T00:00:00.000Z"),
      finish: new Date("2027-04-01T00:00:00.000Z"),
    },
    description:
      "The British Juggling Convention is one of the biggest, and longest running, juggling and circus conventions in the world. There is a 24-hour juggling hall, multiple high-ceiling workshop spaces, an on-site professional theatre, Kidbrooke Mansion, forest walks, a stream and lots more beautiful outdoor spaces all set on a 100-acre site.",
    updatedAt: new Date("2026-12-30T23:05:56.188Z"),
    vendors: [],
    location: "Michael Hall School, Forest Row, East Sussex",
    locationLink: "https://maps.app.goo.gl/7qWQWFE81o3KBmn47",
  },
  {
    name: "Meersbrook Fire Jam",
    createdAt: new Date("2026-12-30T23:05:56.188Z"),
    dates: {
      start: new Date("2026-12-31T00:00:00.000Z"),
      finish: new Date("2027-01-01T23:00:00.000Z"),
    },
    description: "The newyears meersbrook park jam",
    updatedAt: new Date("2026-12-30T23:05:56.188Z"),
    vendors: [],
  },
  {
    name: "BJC 2026",
    description: "Six days of workshops, shows and circus activities.",
    dates: { start: new Date("2026-04-04T00:00:00.000Z"), finish: new Date("2026-04-09T00:00:00.000Z") },
    vendors: [
      {
        name: "Oddballs",
        description: "The oddballs crew will be bringing their stall again",
        offerings: ["Props", "Games", "Magic"],
        availableOnSite: true,
      },
      {
        name: "Burger Van",
        description: "On site burger van",
        offerings: ["Hot & cold drinks", "Hot & cold food"],
        availableOnSite: true,
      },
    ],
  },
  {
    name: "Slackfest",
    description: "Explore the Slackfest workshop timetable and activities.",
    dates: { start: new Date("2025-01-24T00:00:00.000Z"), finish: new Date("2025-01-26T00:00:00.000Z") },
  },
  {
    name: "Workshop Demo",
    description: "A sample programme to preview the workshop board.",
    dates: { start: new Date("2026-08-14T00:00:00.000Z"), finish: new Date("2026-08-16T00:00:00.000Z") },
  },
];
