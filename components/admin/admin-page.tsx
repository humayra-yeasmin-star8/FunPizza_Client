import * as React from "react"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardShell } from "@/components/dashboard-shell"

const links = [
  { label: "Overview", href: "/dashboard/admin" },
  { label: "Manage users", href: "/dashboard/admin/users" },
  { label: "Manage menu items", href: "/dashboard/admin/menu" },
  { label: "Transactions", href: "/dashboard/admin/transactions" },
]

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
      <DashboardNav label="Admin dashboard" links={links} />
      <div className="mt-6">{children}</div>
    </DashboardShell>
  )
}
