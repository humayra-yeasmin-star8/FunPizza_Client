import * as React from "react"

import { AdminNav } from "@/components/admin/admin-nav"
import { DashboardShell } from "@/components/dashboard-shell"

type AdminPageProps = {
  title: string
  description: string
  children: React.ReactNode
}

/** The frame around every admin page. Each page still checks the role itself. */
export function AdminPage({ title, description, children }: AdminPageProps) {
  return (
    <DashboardShell
      role="admin"
      label="Admin dashboard"
      title={title}
      description={description}
    >
      <AdminNav />
      <div className="mt-6">{children}</div>
    </DashboardShell>
  )
}
