import type { Metadata } from "next"

import type { Page } from "@/lib/dashboard"
import type { ReceivedOrder } from "@/lib/orders"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { OrdersTable } from "@/components/orders/orders-table"

export const metadata: Metadata = { title: "Customer orders" }

const path = "/dashboard/vendor/orders"

type CustomerOrdersPageProps = { searchParams: SearchParams }

export default async function CustomerOrdersPage({
  searchParams,
}: CustomerOrdersPageProps) {
  await requireRole("vendor", path)

  const params = await searchParams
  const status = single(params.status)
  const data = await serverApi<Page<ReceivedOrder>>(
    `/api/orders/received${toQuery({ status, page: single(params.page) })}`
  )

  return (
    <DashboardPage
      title="Customer orders"
      description="Accept or reject each pending order. You can only answer an order once."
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
    </DashboardPage>
  )
}
