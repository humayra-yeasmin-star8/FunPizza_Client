import * as React from "react"

import { requireRole } from "@/lib/session"

/** Turns other visitors away before the loading screen shows. */
export default async function VendorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireRole("vendor", "/dashboard/vendor")
  return children
}
