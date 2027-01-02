import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import { MongoClient, type Db, type MongoClientOptions } from "mongodb";

const environment = dotenv.config();
dotenvExpand.expand(environment);

const mongoUrl = process.env.MONGO ?? process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/";
const configDatabaseName = process.env.MONGO_DB ?? process.env.MONGODB_DB ?? "app_config";
const workshopsDatabaseName = process.env.MONGO_WORKSHOPS_DB ?? "workshops";

const options: MongoClientOptions = {
  directConnection: true,
  connectTimeoutMS: 1000,
  socketTimeoutMS: 1000,
  waitQueueTimeoutMS: 1000,
  heartbeatFrequencyMS: 1000,
  serverSelectionTimeoutMS: 1000,
};

export default class Mongo {
  readonly client = new MongoClient(mongoUrl, options);

  async connect() {
    try {
      await this.client.connect();
      console.log("Connected to MongoDB.");
    } catch (error) {
      console.error("MongoDB connection failed.", error);
      throw error;
    }
  }

  newCollection(database: string, collection: string) {
    return this.client.db(database).collection(collection);
  }

  getDatabase(name: string): Db {
    return this.client.db(name);
  }

  getConfigDatabase(): Db {
    return this.getDatabase(configDatabaseName);
  }

  getWorkshopsDatabase(): Db {
    return this.getDatabase(workshopsDatabaseName);
  }

  close() {
    return this.client.close();
  }
}

export async function withDatabase<T>(operation: (database: Db) => Promise<T>) {
  return withDatabases((database) => operation(database));
}

export async function withDatabases<T>(operation: (database: Db, workshopsDatabase: Db) => Promise<T>) {
  const mongo = new Mongo();
  try {
    await mongo.connect();
    return await operation(mongo.getConfigDatabase(), mongo.getWorkshopsDatabase());
  } finally {
    await mongo.close();
  }
}
