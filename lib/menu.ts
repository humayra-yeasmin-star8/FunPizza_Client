import { cache } from "react"

import { API_URL } from "@/lib/api-url"
import type { Product, ProductDetails } from "@/lib/menu-data"

export type MenuFilters = {
  category?: string
  location?: string
  sort?: string
  search?: string
  minPrice?: string
  maxPrice?: string
}

export type Menu = {
  items: Product[]
  /** Every location on the menu, whatever filters are used. */
  locations: string[]
}

/**
 * Loads the menu from the server. Returns null if it can't be reached, so
 * pages can show a message instead of crashing.
 */
export async function getMenu(filters: MenuFilters = {}): Promise<Menu | null> {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.set(key, value)
  }

  try {
    const response = await fetch(`${API_URL}/api/menu?${query}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
    return response.ok ? await response.json() : null
  } catch {
    return null
  }
}

/**
 * Loads one menu item. Returns "not-found" if it isn't on the menu, or null if
 * the server can't be reached.
 */
export const getMenuItem = cache(
  async (id: string): Promise<ProductDetails | "not-found" | null> => {
    try {
      const response = await fetch(
        `${API_URL}/api/menu/${encodeURIComponent(id)}`,
        { cache: "no-store", signal: AbortSignal.timeout(10_000) }
      )
      if (response.status === 404) return "not-found"
      return response.ok ? await response.json() : null
    } catch {
      return null
    }
  }
)
