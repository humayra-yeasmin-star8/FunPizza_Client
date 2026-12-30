"use client"

import { useLinkStatus } from "next/link"
import { Loader2 } from "lucide-react"

/** Goes inside a `<Link>`. Spins while the linked page is loading. */
export function LinkSpinner() {
  const { pending } = useLinkStatus()
  return pending ? (
    <Loader2 className="size-3.5 animate-spin" aria-label="Loading" />
  ) : null
}
