"use client"

import { useCallback, useEffect, useState } from "react"

import { normalizeMenuItems, type MenuCategory, type MenuItem } from "@/lib/menu"

/**
 * Fetches menu items from the backend — MongoDB access happens entirely on
 * the server, the frontend only renders what it receives.
 *
 * - If NEXT_PUBLIC_API_URL is set (external backend, e.g. http://localhost:8000)
 *   items are fetched from `${NEXT_PUBLIC_API_URL}/menu`.
 * - Otherwise items are fetched from this app's own backend at `/api/menu`,
 *   which reads from MongoDB (see app/api/menu/route.ts).
 *
 * Both backends return `{ success, data, message }`.
 */
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "")
const MENU_ENDPOINT = API_URL ? `${API_URL}/menu` : "/api/menu"

export type UseMenuCategory = MenuCategory | "all" | (string & {})

export function useMenu(category: UseMenuCategory = "all") {
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => {
    setReloadKey((key) => key + 1)
  }, [])

  useEffect(() => {
    let active = true

    async function loadMenu() {
      setLoading(true)
      setError("")

      try {
        const query =
          category && category !== "all"
            ? `?category=${encodeURIComponent(category)}`
            : ""

        const res = await fetch(`${MENU_ENDPOINT}${query}`)
        const result: {
          success?: boolean
          message?: string
          data?: unknown
          items?: unknown
        } = await res.json().catch(() => ({}))

        if (!res.ok || result.success === false) {
          throw new Error(result.message || "Failed to load menu")
        }

        // Reference backends use `data`; tolerate the legacy `items` key too.
        const rawItems = result.data ?? result.items ?? []

        if (active) {
          setItems(normalizeMenuItems(rawItems))
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load menu")
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadMenu()

    return () => {
      active = false
    }
  }, [category, reloadKey])

  return { items, loading, error, reload }
}
