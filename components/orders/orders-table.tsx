import * as React from "react"

import { formatDate, type Page } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { orderStatuses, orderStatusOptions, type Order } from "@/lib/orders"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { OrderActions } from "@/components/orders/order-actions"

type OrdersTableProps<T extends Order> = {
  data: Page<T> | null
  viewer: "vendor" | "customer"
  /** The page's address and chosen status. */
  path: string
  status: string
  emptyMessage: string
  /** The vendor or customer on the other side of the order. */
  person: (order: T) => React.ReactNode
}

/** A list of orders with a status filter, for customers and vendors. */
export function OrdersTable<T extends Order>({
  data,
  viewer,
  path,
  status,
  emptyMessage,
  person,
}: OrdersTableProps<T>) {
  return (
    <>
      <FilterBar
        action={path}
        selects={[
          {
            name: "status",
            label: "Status",
            value: status,
            options: orderStatusOptions,
          },
        ]}
      />
      <DataTable
        data={data}
        columns={[
          "Item",
          viewer === "vendor" ? "Customer" : "Vendor",
          "Delivery",
          "Status",
          "Ordered",
          "",
        ]}
        emptyMessage={status ? "No orders with this status." : emptyMessage}
        path={path}
        filters={{ status }}
      >
        {(order) => (
          <tr key={order.id}>
            <td>
              <p className="font-semibold">{order.itemName}</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {formatPrice(order.price)}
              </p>
            </td>
            <td>{person(order)}</td>
            <td className="min-w-56">
              <p className="font-semibold">{formatDate(order.deliveryDate)}</p>
              <p className="text-xs break-words whitespace-pre-line text-muted-foreground">
                {order.deliveryAddress}
              </p>
              {order.message ? (
                <p className="mt-1 text-xs break-words whitespace-pre-line">
                  “{order.message}”
                </p>
              ) : null}
            </td>
            <td>
              <StatusBadge {...orderStatuses[order.status]} />
            </td>
            <td className="whitespace-nowrap">{formatDate(order.createdAt)}</td>
            <td>
              <OrderActions order={order} viewer={viewer} />
            </td>
          </tr>
        )}
      </DataTable>
    </>
  )
}
