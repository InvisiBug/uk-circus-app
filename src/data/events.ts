import { eventWorkshops as bjcWorkshops } from "./bjc";
import { eventWorkshops as slackfestWorkshops } from "./slackfest";
import { eventWorkshops as sampleWorkshops } from "./workshops";
import type { Event } from "@/lib/types";

export const eventOptions: Event[] = [
  {
    id: "BJC 2026",
    name: "BJC 2026",
    description: "Six days of workshops, shows and circus activities.",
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
    workshops: bjcWorkshops,
  },
  {
    id: "Slackfest",
    name: "Slackfest",
    description: "Explore the Slackfest workshop timetable and activities.",
    workshops: slackfestWorkshops,
  },
  {
    id: "Workshop Demo",
    name: "Workshop Demo",
    description: "A sample programme to preview the workshop board.",
    workshops: sampleWorkshops,
  },
];
