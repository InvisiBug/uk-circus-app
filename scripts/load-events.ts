import { eventOptions } from "../src/data/events.ts";
import type { Event } from "../src/lib/types.ts";
import { withDatabase } from "./lib/mongo.js";

await withDatabase(async (database) => {
  const collection = database.collection("events");
  const now = new Date();

  for (const event of eventOptions satisfies Event[]) {
    const { _id: _ignoredMongoId, createdAt: _ignoredCreatedAt, updatedAt: _ignoredUpdatedAt, ...fields } = event;
    const sourceId = event.name.trim();

    if (!sourceId) throw new Error("Every event needs an id or name to use as its source key.");

    // Reuse a previous record created before sourceId was introduced, if present.
    const existing = (await collection.findOne({ sourceId }, { projection: { _id: 1 } })) ?? (await collection.findOne({ name: event.name, sourceId: { $exists: false } }, { projection: { _id: 1 } }));

    const savedEvent = await collection.findOneAndUpdate(
      existing ? { _id: existing._id } : { sourceId },
      {
        $set: { ...fields, sourceId, updatedAt: now, ...(existing ? {} : { createdAt: now }) },
      },
      { upsert: true, returnDocument: "after" },
    );

    if (!savedEvent) throw new Error(`MongoDB did not return the saved event '${event.name}'.`);
    console.log(`${event.name}: ${savedEvent._id}`);
  }

  console.log(`Loaded or updated ${eventOptions.length} events.`);
});
