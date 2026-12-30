import type { Metadata } from "next"

import type { SearchParams } from "@/lib/search-params"
import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"
import { PlacedOrders } from "@/components/orders/placed-orders"

export const metadata: Metadata = { title: "My orders" }

const path = "/dashboard/vendor/my-orders"

type VendorPlacedOrdersPageProps = { searchParams: SearchParams }

export default async function VendorPlacedOrdersPage({
  searchParams,
}: VendorPlacedOrdersPageProps) {
  await requireRole("vendor", path)

  return (
    <DashboardShell
      role="vendor"
      label="Vendor dashboard"
      title="My orders"
      description="Orders you placed with other vendors."
    >
      <PlacedOrders path={path} searchParams={searchParams} />
    </DashboardShell>
  )
}
