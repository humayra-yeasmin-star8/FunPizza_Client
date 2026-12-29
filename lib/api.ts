import { authClient } from "@/lib/auth-client"

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "")

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message)
    this.name = "ApiError"
  }
}

/**
 * Calls the PizzaHub server as the signed-in user, for use in client
 * components: `await apiFetch<Me>("/api/me")`.
 *
 * Better Auth swaps the session cookie for a short-lived token, which the
 * server checks on every request.
 */
export async function apiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const { data, error } = await authClient.token()
  if (error) {
    throw new ApiError(
      error.status === 401
        ? "Please sign in to continue"
        : "We couldn't check your account. Please try again.",
      error.status
    )
  }

  const headers = new Headers(init.headers)
  headers.set("Authorization", `Bearer ${data.token}`)
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  const response = await fetch(`${API_URL}${path}`, { ...init, headers })
  const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(body?.message ?? "Something went wrong", response.status)
  }
  return body as T
}
