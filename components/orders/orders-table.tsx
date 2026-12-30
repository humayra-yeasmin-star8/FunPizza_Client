import * as React from "react"
import Link from "next/link"

import { formatDate, type Page } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { orderStatuses, orderStatusOptions, type Order } from "@/lib/orders"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { OrderActions } from "@/components/orders/order-actions"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"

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
              <div className="flex items-center gap-3">
                <ProductImage
                  product={{
                    name: order.itemName,
                    image: order.image,
                    category: order.category,
                  }}
                  className="size-12 rounded-xl text-2xl"
                />
                <div>
                  <p className="font-semibold">
                    {viewer === "customer" ? (
                      <Link
                        href={`${path}/${order.id}`}
                        className="hover:underline"
                      >
                        {order.itemName}
                      </Link>
                    ) : (
                      order.itemName
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {formatPrice(order.price)}
                  </p>
                </div>
              </div>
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
              <div className="flex justify-end gap-2">
                {viewer === "customer" ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full px-3"
                    nativeButton={false}
                    render={<Link href={`${path}/${order.id}`} />}
                    aria-label={`View order for ${order.itemName}`}
                  >
                    View
                  </Button>
                ) : null}
                <OrderActions order={order} viewer={viewer} />
              </div>
            </td>
          </tr>
        )}
      </DataTable>
    </>
  )
}
