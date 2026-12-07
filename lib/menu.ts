export type MenuCategory = "pizzas" | "drinks" | "sides"

export type MenuItem = {
  id: string
  name: string
  category: MenuCategory
  price: number
  /** Short subtitle shown on the card, e.g. "Double pepperoni, mozzarella, oregano". */
  description: string
  ingredients: string[]
  /** `null` when the backend has no image — cards then show the 3D-style emoji fallback. */
  image: string | null
  bestSeller?: boolean
  spicy?: boolean
  veg?: boolean
  createdAt?: string
}

export const menuCategoryOrder: MenuCategory[] = ["pizzas", "drinks", "sides"]

export const menuCategoryMeta: Record<
  MenuCategory,
  { label: string; slug: string; blurb: string }
> = {
  pizzas: {
    label: "Pizzas",
    slug: "all-pizzas",
    blurb: "Stone baked, 48-hour dough",
  },
  drinks: {
    label: "Drinks",
    slug: "drinks",
    blurb: "Ice-cold cans & fresh juice",
  },
  sides: {
    label: "Sides",
    slug: "sides",
    blurb: "Garlic bread, wings & more",
  },
}

/** Map any backend category spelling ("Pizza", "DRINKS", "beverage", …) to our categories. */
export function normalizeCategory(value: unknown): MenuCategory {
  const category = typeof value === "string" ? value.trim().toLowerCase() : ""

  if (
    category.includes("drink") ||
    category.includes("beverage") ||
    category.includes("soda") ||
    category.includes("juice")
  ) {
    return "drinks"
  }
  if (
    category.includes("side") ||
    category.includes("snack") ||
    category.includes("bread") ||
    category.includes("fries") ||
    category.includes("wing")
  ) {
    return "sides"
  }

  return "pizzas"
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

function firstString(
  record: Record<string, unknown>,
  keys: string[]
): string | undefined {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === "string" && value.trim()) return value.trim()
  }
  return undefined
}

function firstBoolean(
  record: Record<string, unknown>,
  keys: string[]
): boolean | undefined {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === "boolean") return value
    if (typeof value === "string") {
      if (value.trim().toLowerCase() === "true") return true
      if (value.trim().toLowerCase() === "false") return false
    }
  }
  return undefined
}

function toStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((entry): entry is string => typeof entry === "string")
      .map((entry) => entry.trim())
      .filter(Boolean)
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean)
  }
  return []
}

function imageValue(value: unknown): string | null {
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  // Only usable image URLs reach the card; anything else triggers the emoji fallback.
  return /^(https?:\/\/|\/)/i.test(trimmed) ? trimmed : null
}

function idValue(value: unknown): string | undefined {
  if (typeof value === "string" && value) return value
  if (typeof value === "number") return String(value)
  const record = asRecord(value)
  const oid = record?.["$oid"]
  return typeof oid === "string" && oid ? oid : undefined
}

/**
 * Normalize a raw document coming from MongoDB (or an external backend) into
 * the shape the UI consumes. Returns `null` for documents with no usable name.
 */
export function normalizeMenuItem(raw: unknown): MenuItem | null {
  const record = asRecord(raw)
  if (!record) return null

  const name = firstString(record, ["name", "title", "itemName", "label"])
  if (!name) return null

  const ingredients = toStringList(
    record["ingredients"] ?? record["toppings"] ?? record["tags"]
  )
  const description =
    firstString(record, ["description", "desc", "subtitle", "tagline"]) ??
    ingredients.join(", ")

  const priceValue = Number(record["price"] ?? record["cost"] ?? 0)
  const price = Number.isFinite(priceValue) && priceValue > 0 ? priceValue : 0

  const image =
    imageValue(record["image"]) ??
    imageValue(record["imageUrl"]) ??
    imageValue(record["image_url"]) ??
    imageValue(record["photo"]) ??
    imageValue(record["thumbnail"])

  const bestSeller =
    firstBoolean(record, ["bestSeller", "isBestSeller", "bestseller", "best_seller"]) ??
    firstBoolean(record, ["isPopular", "popular"])

  const explicitSpicy = firstBoolean(record, [
    "spicy",
    "isSpicy",
    "is_spicy",
  ])
  const spicy =
    explicitSpicy ??
    /spicy|diavola|chilli|chile|jalape/i.test(`${name} ${description}`)

  const veg =
    firstBoolean(record, ["veg", "isVeg", "vegetarian", "isVegetarian"]) ??
    firstBoolean(record, ["is_veg"])

  const createdAtValue = record["createdAt"] ?? record["created_at"]
  const createdAt =
    createdAtValue instanceof Date
      ? createdAtValue.toISOString()
      : typeof createdAtValue === "string"
        ? createdAtValue
        : undefined

  return {
    id: idValue(record["_id"]) ?? idValue(record["id"]) ?? name,
    name,
    category: normalizeCategory(record["category"]),
    price,
    description,
    ingredients,
    image,
    bestSeller: bestSeller || undefined,
    spicy: spicy || undefined,
    veg: veg || undefined,
    createdAt,
  }
}

export function normalizeMenuItems(raw: unknown): MenuItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .map((entry) => normalizeMenuItem(entry))
    .filter((item): item is MenuItem => item !== null)
}
