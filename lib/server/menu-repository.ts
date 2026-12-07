import { normalizeCategory, normalizeMenuItems, type MenuCategory } from "@/lib/menu"
import { getMenuCollection } from "@/lib/server/mongodb"

/**
 * Backend data access for the menu.
 * All MongoDB access lives here (server-only) — the frontend only ever
 * fetches `/api/menu` (or an external backend) and renders the result.
 */

export type GetMenuItemsOptions = {
  /** "all" (or omitted) returns every category. */
  category?: string
  bestSellerOnly?: boolean
}

export async function getMenuItems({ category, bestSellerOnly }: GetMenuItemsOptions = {}) {
  const collection = await getMenuCollection()
  const documents = await collection.find({}).toArray()

  let items = normalizeMenuItems(documents)

  const normalizedCategory = category ? normalizeCategory(category) : null
  if (category && category !== "all" && normalizedCategory) {
    const wanted = normalizedCategory satisfies MenuCategory
    items = items.filter((item) => item.category === wanted)
  }

  if (bestSellerOnly) {
    items = items.filter((item) => item.bestSeller)
  }

  return items
}
