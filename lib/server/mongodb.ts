import { MongoClient, type Db } from "mongodb"

/**
 * Server-only MongoDB connection.
 * Uses MONGODB_URI, falling back to the existing BETTER_AUTH_DB_URL so the
 * menu lives in the same `pizzahub` database as the auth collections.
 * Never import this from a client component.
 */

const uri = process.env.MONGODB_URI || process.env.BETTER_AUTH_DB_URL
const dbName = process.env.MONGODB_DB || "pizzahub"
const menuCollectionName = process.env.MENU_COLLECTION || "menu"

type MongoGlobals = {
  __pizzaHubMongoClientPromise?: Promise<MongoClient>
}

const globalForMongo = globalThis as typeof globalThis & MongoGlobals

function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error(
      "MongoDB is not configured: set MONGODB_URI (or BETTER_AUTH_DB_URL) in .env"
    )
  }

  globalForMongo.__pizzaHubMongoClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  }).connect()

  return globalForMongo.__pizzaHubMongoClientPromise
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise()
  return client.db(dbName)
}

export async function getMenuCollection() {
  const db = await getDb()
  return db.collection(menuCollectionName)
}
