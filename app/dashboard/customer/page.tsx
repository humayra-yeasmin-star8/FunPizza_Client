import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { SearchParams } from "@/lib/search-params"
import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"
import { PlacedOrders } from "@/components/orders/placed-orders"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Your account" }

const path = "/dashboard/customer"

type CustomerDashboardPageProps = { searchParams: SearchParams }

export default async function CustomerDashboardPage({
  searchParams,
}: CustomerDashboardPageProps) {
  const user = await requireRole("customer", path)

  return (
    <DashboardShell
      role="customer"
      label="Your account"
      title={`Welcome, ${user.name}`}
      description="Your orders. You can cancel one while it's still pending."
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
      <div className="mt-8">
        <PlacedOrders path={path} searchParams={searchParams} />
      </div>
    </DashboardShell>
  )
}
