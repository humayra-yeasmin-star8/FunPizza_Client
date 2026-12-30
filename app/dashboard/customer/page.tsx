import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { SearchParams } from "@/lib/search-params"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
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
    <DashboardPage
      title={`Welcome, ${user.name}`}
      description="Your orders. You can cancel one while it's still pending."
      action={
        <Button
          className="h-11 gap-2 rounded-full px-5"
          nativeButton={false}
          render={<Link href="/shop" />}
        >
          Order pizza
          <ArrowRight className="size-4" />
        </Button>
      }
    >
      <PlacedOrders path={path} searchParams={searchParams} />
    </DashboardPage>
  )
}
