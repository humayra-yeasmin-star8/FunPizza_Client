import type { Metadata } from "next"

import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"

export const metadata: Metadata = { title: "Vendor dashboard" }

export default async function VendorDashboardPage() {
  const user = await requireRole("vendor", "/dashboard/vendor")

  return (
    <DashboardShell
      role="vendor"
      label="Vendor dashboard"
      title={`Welcome, ${user.name}`}
      description="Your menu and incoming orders will appear here."
    />
  )
}
