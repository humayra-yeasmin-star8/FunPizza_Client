"use client"

import * as React from "react"

import type { MenuItem } from "@/lib/menu"

export function useMenuItems() {
  const [items, setItems] = React.useState<MenuItem[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)

  const reload = React.useCallback(() => {
    setLoading(true)
    setError(null)
    setReloadKey((key) => key + 1)
  }, [])

  React.useEffect(() => {
    let active = true

    // look api - demo menu items are served by app/api/menu/route.ts
    fetch("/api/menu")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load the demo menu.")
        }
        return response.json() as Promise<{ items?: MenuItem[] }>
      })
      .then((data) => {
        if (!active) return
        setItems(Array.isArray(data.items) ? data.items : [])
      })
      .catch((caught: unknown) => {
        if (!active) return
        setError(
          caught instanceof Error
            ? caught.message
            : "Could not load the demo menu."
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  return { items, loading, error, reload }
}
