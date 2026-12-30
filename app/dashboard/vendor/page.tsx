import type { Metadata } from "next"

import type { Page } from "@/lib/dashboard"
import type { ReceivedOrder } from "@/lib/orders"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"
import { OrdersTable } from "@/components/orders/orders-table"

export const metadata: Metadata = { title: "Vendor dashboard" }

const path = "/dashboard/vendor"

type VendorDashboardPageProps = { searchParams: SearchParams }

export default async function VendorDashboardPage({
  searchParams,
}: VendorDashboardPageProps) {
  const user = await requireRole("vendor", path)

  const params = await searchParams
  const status = single(params.status)
  const data = await serverApi<Page<ReceivedOrder>>(
    `/api/orders/received${toQuery({ status, page: single(params.page) })}`
  )

  return (
    <DashboardShell
      role="vendor"
      label="Vendor dashboard"
      title={`Welcome, ${user.name}`}
      description="Orders from customers. Accept or reject each pending one."
    >
      <OrdersTable
        data={data}
        viewer="vendor"
        path={path}
        status={status}
        emptyMessage="No orders yet. They'll appear here when customers order your items."
        person={({ customer }) =>
          customer ? (
            <>
              <p className="font-semibold">{customer.name}</p>
              <p className="text-xs text-muted-foreground">{customer.email}</p>
            </>
          ) : (
            "Deleted account"
          )
        }
      />
    </DashboardShell>
  )
}
