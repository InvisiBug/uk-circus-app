import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import { MongoClient, type Db, type MongoClientOptions } from "mongodb";
const environment = dotenv.config();
dotenvExpand.expand(environment);

const mongoUrl = process.env.MONGO ?? process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/";

const options: MongoClientOptions = {
  directConnection: true,
  connectTimeoutMS: 1000,
  socketTimeoutMS: 1000,
  waitQueueTimeoutMS: 1000,
  heartbeatFrequencyMS: 1000,
  serverSelectionTimeoutMS: 1000,
};

export default class Mongo {
  client: MongoClient = new MongoClient(mongoUrl, options);

  constructor() {
    this.connect();
  }

  async connect() {
    try {
      await this.client.connect();
      console.log("Connected to MongoDB.");
    } catch (error) {
      console.error("MongoDB connection failed.", error);
      process.exit();
      throw error;
    }
  }

  newCollection(database: string, collection: string) {
    const db = this.client.db(database);
    return db.collection(collection);
  }
}
