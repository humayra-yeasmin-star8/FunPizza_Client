import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { formatDate } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { orderStatuses, type OrderStatus, type PlacedOrder } from "@/lib/orders"
import { serverApi } from "@/lib/server-api"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { DetailList } from "@/components/dashboard/detail-list"
import { RecordMissing } from "@/components/dashboard/record-missing"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { OrderTimeline } from "@/components/orders/order-timeline"
import { OrderActions } from "@/components/orders/order-actions"
import { ProductImage } from "@/components/product-image"

const statusNotes: Record<OrderStatus, string> = {
  pending: "Waiting for the vendor to answer. You can still cancel it.",
  accepted: "The vendor accepted your order, so it can't be cancelled.",
  rejected: "The vendor couldn't take this order.",
  cancelled: "You cancelled this order.",
}

type PlacedOrderDetailsProps = {
  id: string
  /** The list of orders to go back to. */
  listPath: string
}

/** One order the signed-in user placed. */
export async function PlacedOrderDetails({
  id,
  listPath,
}: PlacedOrderDetailsProps) {
  const order = await serverApi<PlacedOrder>(
    `/api/orders/${encodeURIComponent(id)}`
  )
  if (!order) {
    return (
      <RecordMissing
        title="We couldn't open this order"
        backTo={{ label: "My orders", href: listPath }}
      />
    )
  }

  return (
    <>
      <Link
        href={listPath}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        My orders
      </Link>
      <DashboardPage
        title={order.itemName}
        description={statusNotes[order.status]}
        action={<OrderActions order={order} viewer="customer" />}
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <ProductImage
            product={{
              name: order.itemName,
              image: order.image,
              category: order.category,
            }}
            className="aspect-[4/3] w-full rounded-[1.75rem] text-8xl"
          />
          <div className="space-y-5">
            <StatusBadge {...orderStatuses[order.status]} />
            <OrderTimeline order={order} />
            <DetailList
              details={[
                { label: "Price", value: formatPrice(order.price) },
                {
                  label: "Vendor",
                  value: order.vendor?.name ?? "Deleted account",
                },
                { label: "Vendor email", value: order.vendor?.email ?? null },
                {
                  label: "Delivery date",
                  value: formatDate(order.deliveryDate),
                },
                { label: "Delivery address", value: order.deliveryAddress },
                { label: "Message", value: order.message || "None" },
                { label: "Ordered", value: formatDate(order.createdAt) },
              ]}
            />
          </div>
        </div>
      </DashboardPage>
    </>
  )
}
