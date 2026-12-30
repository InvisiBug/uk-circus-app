import { eventWorkshops as bjcWorkshops } from "./bjc";
import { eventWorkshops as slackfestWorkshops } from "./slackfest";
import { eventWorkshops as sampleWorkshops } from "./workshops";

export const eventOptions = [
  {
    id: "BJC 2026",
    name: "BJC 2026",
    description: "Six days of workshops, shows and circus activities.",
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
] as const;
