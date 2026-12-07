/**
 * Seeds the MongoDB `menu` collection the backend reads from.
 *
 * Usage:  npm run seed:menu
 *
 * Reads MONGODB_URI (falling back to BETTER_AUTH_DB_URL) and MONGODB_DB /
 * MENU_COLLECTION from .env. Documents are upserted by `name`, so re-running
 * the script is safe.
 *
 * The first four items are the homepage "Hot picks" — they intentionally
 * have no `image` so the cards show the centered 3D-style emoji fallback
 * (🍕 pizza slice, 🥤 soda cup, 🍟 red snack box) exactly like the designs.
 * Add an `image` URL to any document and the card will use it instead.
 */

import { readFileSync } from "node:fs"
import { MongoClient } from "mongodb"

function loadEnvFile() {
  try {
    const content = readFileSync(new URL("../.env", import.meta.url), "utf8")
    for (const line of content.split(/\r?\n/)) {
      const separator = line.indexOf("=")
      if (separator <= 0 || line.trim().startsWith("#")) continue
      const key = line.slice(0, separator).trim()
      if (!process.env[key]) {
        process.env[key] = line.slice(separator + 1).trim()
      }
    }
  } catch {
    // No .env file — rely on real environment variables.
  }
}

loadEnvFile()

const uri = process.env.MONGODB_URI || process.env.BETTER_AUTH_DB_URL
const dbName = process.env.MONGODB_DB || "pizzahub"
const collectionName = process.env.MENU_COLLECTION || "menu"

if (!uri) {
  console.error(
    "Missing MongoDB connection: set MONGODB_URI (or BETTER_AUTH_DB_URL) in .env"
  )
  process.exit(1)
}

const now = new Date().toISOString()

const menuItems = [
  // ——— Hot picks (best sellers, 3D emoji fallback) ———
  {
    name: "Pepperoni Feast",
    category: "pizzas",
    price: 15.9,
    description: "Double pepperoni, mozzarella, oregano",
    ingredients: ["Double pepperoni", "Mozzarella", "Oregano"],
    image: "",
    bestSeller: true,
  },
  {
    name: "Spicy Diavola",
    category: "pizzas",
    price: 15.5,
    description: "Spicy salami, chilli flakes, mozzarella",
    ingredients: ["Spicy salami", "Chilli flakes", "Mozzarella"],
    image: "",
    bestSeller: true,
    spicy: true,
  },
  {
    name: "Classic Cola",
    category: "drinks",
    price: 2.5,
    description: "Ice-cold 500ml bottle",
    ingredients: ["Carbonated water", "Cola syrup", "Ice"],
    image: "",
    bestSeller: true,
  },
  {
    name: "Garlic Bread",
    category: "sides",
    price: 4.9,
    description: "Baked fresh with garlic butter and parsley",
    ingredients: ["Garlic butter", "Parsley", "Stone-baked dough"],
    image: "",
    bestSeller: true,
    veg: true,
  },

]

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 })

try {
  await client.connect()
  const collection = client.db(dbName).collection(collectionName)

  for (const item of menuItems) {
    await collection.updateOne(
      { name: item.name },
      { $set: { ...item, createdAt: now, updatedAt: now } },
      { upsert: true }
    )
  }

  const count = await collection.countDocuments()
  console.log(
    `Seeded ${menuItems.length} menu items into "${dbName}.${collectionName}" (${count} total).`
  )
} catch (error) {
  console.error("Seeding failed:", error)
  process.exitCode = 1
} finally {
  await client.close()
}
