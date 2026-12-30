import type { Event } from "@/lib/types";

export const eventOptions: Event[] = [
  {
    name: "BJC 2026",
    description: "Six days of workshops, shows and circus activities.",
    dates: { start: "2026-04-04", finish: "2026-04-09" },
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
    dates: { start: "2025-01-24", finish: "2025-01-26" },
  },
  {
    name: "Workshop Demo",
    description: "A sample programme to preview the workshop board.",
    dates: { start: "2026-08-14", finish: "2026-08-16" },
  },
];
