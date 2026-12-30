import { createHash } from "node:crypto";
import { ObjectId, type Document } from "mongodb";

import { eventWorkshops as bjcWorkshops } from "../src/data/bjc.ts";
import { eventWorkshops as slackfestWorkshops } from "../src/data/slackfest.ts";
import { eventWorkshops as demoWorkshops } from "../src/data/workshops.ts";

import type { EventWorkshop } from "../src/lib/types.ts";
import { withDatabases } from "./lib/mongo.js";

type EventKey = Document & { _id: ObjectId };

const workshopSets: Array<{ eventId: string; items: EventWorkshop[] }> = [
  { eventId: "BJC 2026", items: bjcWorkshops },
  { eventId: "Slackfest", items: slackfestWorkshops },
  { eventId: "Workshop Demo", items: demoWorkshops },
];

await withDatabases(async (database, workshopsDatabase) => {
  const events = database.collection<EventKey>("events");
  const now = new Date();
  let loadedCount = 0;

  for (const { eventId, items } of workshopSets) {
    const event = await events.findOne({ sourceId: eventId }, { projection: { _id: 0, name: 1 } });
    if (!event) {
      throw new Error(`Cannot load workshops: event '${eventId}' does not exist. Run db:load:events first.`);
    }
    const workshops = workshopsDatabase.collection(event.name);

    const operations = items.map((workshop, index) => {
      const sourceId = stableWorkshopKey(eventId, workshop, index);
      const {
        _id: _ignoredMongoId,
        id: _ignoredPublicId,
        eventId: _ignoredEventId,
        sourceId: _ignoredSourceId,
        createdAt: _ignoredCreatedAt,
        updatedAt: _ignoredUpdatedAt,
        ...fields
      } = workshop as EventWorkshop & {
        _id?: unknown;
        id?: unknown;
        eventId?: unknown;
        sourceId?: unknown;
        createdAt?: Date;
        updatedAt?: Date;
      };
      return {
        updateOne: {
          filter: { sourceId },
          update: {
            $set: { ...fields, updatedAt: now },
            $setOnInsert: { sourceId, createdAt: now },
          },
          upsert: true,
        },
      };
    });

    if (operations.length > 0) {
      await workshops.bulkWrite(operations);
      loadedCount += operations.length;
    }
  }

  console.log(`Loaded or updated ${loadedCount} workshops across ${workshopSets.length} events.`);
});

function stableWorkshopKey(eventId: string, workshop: EventWorkshop, index: number) {
  return createHash("sha256").update(eventId).update("\0").update(JSON.stringify(workshop)).update(`\0${index}`).digest("hex").slice(0, 32);
}
