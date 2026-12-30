import type { Metadata } from "next"

import type { SearchParams } from "@/lib/search-params"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { PlacedOrders } from "@/components/orders/placed-orders"

export const metadata: Metadata = { title: "My orders" }

const path = "/dashboard/vendor/my-orders"

type VendorPlacedOrdersPageProps = { searchParams: SearchParams }

export default async function VendorPlacedOrdersPage({
  searchParams,
}: VendorPlacedOrdersPageProps) {
  await requireRole("vendor", path)

  return (
    <DashboardPage
      title="My orders"
      description="Orders you placed with other vendors."
    >
      <PlacedOrders path={path} searchParams={searchParams} />
    </DashboardPage>
  )
}
