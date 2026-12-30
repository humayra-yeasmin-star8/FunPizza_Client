import type { Page } from "@/lib/dashboard"
import type { PlacedOrder } from "@/lib/orders"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { OrdersTable } from "@/components/orders/orders-table"

type PlacedOrdersProps = { path: string; searchParams: SearchParams }

/** The orders the signed-in user placed. */
export async function PlacedOrders({ path, searchParams }: PlacedOrdersProps) {
  const params = await searchParams
  const status = single(params.status)
  const data = await serverApi<Page<PlacedOrder>>(
    `/api/orders${toQuery({ status, page: single(params.page) })}`
  )

  return (
    <OrdersTable
      data={data}
      viewer="customer"
      path={path}
      status={status}
      emptyMessage="You haven't ordered anything yet."
      person={(order) => order.vendor?.name ?? "Deleted account"}
    />
  )
}
