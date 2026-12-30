"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { apiFetch } from "@/lib/api"

/** Sends a change to the server, shows the result, and refreshes the page. */
export function useAdminAction() {
  const router = useRouter()
  const [sending, setSending] = React.useState(false)
  const [refreshing, startTransition] = React.useTransition()

  async function run(path: string, method: "PATCH" | "DELETE", body?: object) {
    setSending(true)
    try {
      const result = await apiFetch<{ message: string }>(path, {
        method,
        body: body ? JSON.stringify(body) : undefined,
      })
      toast.success(result.message)
      return true
    } catch (error) {
      toast.error(
        error instanceof Error && error.name === "ApiError"
          ? error.message
          : "We couldn't reach the server. Please try again."
      )
      return false
    } finally {
      setSending(false)
      // Also after an error: someone else may have changed the item first.
      startTransition(() => router.refresh())
    }
  }

  return { run, pending: sending || refreshing }
}
