import type { Metadata } from "next"

import type { SearchParams } from "@/lib/search-params"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { PlacedOrders } from "@/components/orders/placed-orders"

export const metadata: Metadata = { title: "My orders" }

const path = "/dashboard/customer/orders"

type CustomerOrdersPageProps = { searchParams: SearchParams }

export default async function CustomerOrdersPage({
  searchParams,
}: CustomerOrdersPageProps) {
  await requireRole("customer", path)

  return (
    <DashboardPage
      title="My orders"
      description="Open an order to see its details. You can cancel one while it's still pending."
    >
      <PlacedOrders path={path} searchParams={searchParams} />
    </DashboardPage>
  )
}
