import type { Metadata } from "next"

import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"

export const metadata: Metadata = { title: "Admin dashboard" }

export default async function AdminDashboardPage() {
  const user = await requireRole("admin", "/dashboard/admin")

  return (
    <DashboardShell
      role="admin"
      label="Admin dashboard"
      title={`Welcome, ${user.name}`}
      description="Your tools for managing users and orders will appear here."
    />
  )
}
