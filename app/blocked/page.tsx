import type { Metadata } from "next"

import { DashboardShell } from "@/components/dashboard-shell"

export const metadata: Metadata = { title: "Account blocked" }

export default function BlockedPage() {
  return (
    <DashboardShell
      label="Account"
      title="Your account is blocked"
      description="You can't use this part of PizzaHub right now. If you think this is a mistake, please email hello@pizzahub.com."
    />
  )
}
