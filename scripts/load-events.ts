import { eventOptions } from "../src/data/events.ts";
import type { Event } from "../src/lib/types.ts";
import { ObjectId } from "mongodb";
import { withDatabase } from "./lib/mongo.js";

await withDatabase(async (database) => {
  const collection = database.collection("events");
  const now = new Date();

  for (const event of eventOptions satisfies Event[]) {
    const { _id: _ignoredId, createdAt: _ignoredCreatedAt, updatedAt: _ignoredUpdatedAt, ...fields } = event;
    const name = event.name.trim();

    if (!name) throw new Error("Every event needs a name.");

    // Static events without an assigned Mongo ID need a unique natural key while
    // bootstrapping. Name alone is not unique (for example, BJC runs each year).
    const existing = event._id
      ? undefined
      : await collection.findOne(
          { name, "dates.start": event.dates.start },
          { projection: { _id: 1 } },
        );

    const eventId = event._id ? ObjectId.createFromHexString(event._id) : ((existing?._id as ObjectId | undefined) ?? new ObjectId());

    const savedEvent = await collection.findOneAndUpdate(
      { _id: eventId },
      {
        $set: { ...fields, name, updatedAt: now },
        $setOnInsert: { createdAt: now },
        $unset: { sourceId: "" },
      },
      { upsert: true, returnDocument: "after" },
    );

    if (!savedEvent) throw new Error(`MongoDB did not return the saved event '${event.name}'.`);
    console.log(`${event.name}: ${savedEvent._id}`);
  }

  console.log(`Loaded or updated ${eventOptions.length} events.`);
});
