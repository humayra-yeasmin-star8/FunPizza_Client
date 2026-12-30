import * as React from "react"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardShell } from "@/components/dashboard-shell"

const links = [
  { label: "Orders", href: "/dashboard/vendor" },
  { label: "My orders", href: "/dashboard/vendor/my-orders" },
  { label: "Plan", href: "/dashboard/vendor/plan" },
]

type VendorPageProps = {
  title: string
  description: string
  children: React.ReactNode
}

/** The frame around every vendor page. Each page still checks the role itself. */
export function VendorPage({ title, description, children }: VendorPageProps) {
  return (
    <DashboardShell
      role="vendor"
      label="Vendor dashboard"
      title={title}
      description={description}
    >
      <DashboardNav label="Vendor dashboard" links={links} />
      <div className="mt-6">{children}</div>
    </DashboardShell>
  )
}
