import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Your account" }

export default async function CustomerDashboardPage() {
  const user = await requireRole("customer", "/dashboard/customer")

  return (
    <DashboardShell
      role="customer"
      label="Your account"
      title={`Welcome, ${user.name}`}
      description="Your orders will appear here."
    >
      <Button
        size="lg"
        className="h-12 gap-2 rounded-full px-6 text-base"
        nativeButton={false}
        render={<Link href="/shop" />}
      >
        Order pizza
        <ArrowRight className="size-4" />
      </Button>
    </DashboardShell>
  )
}
