import type { Event } from "@/lib/types";

export const eventOptions: Event[] = [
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
