import { headers } from "next/headers"

import { API_URL } from "@/lib/api-url"
import { auth } from "@/lib/auth"

/**
 * Loads data from the PizzaHub server as the signed-in user, for use in server
 * components. Returns null if it fails, so pages can show a message.
 */
export async function serverApi<T>(path: string): Promise<T | null> {
  const requestHeaders = await headers()

  try {
    const { token } = await auth.api.getToken({ headers: requestHeaders })
    const response = await fetch(`${API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
    return response.ok ? await response.json() : null
  } catch (error) {
    console.error(`Couldn't load ${path}`, error)
    return null
  }
}
