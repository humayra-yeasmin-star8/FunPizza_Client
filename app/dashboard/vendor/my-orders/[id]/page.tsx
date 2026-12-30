import type { Metadata } from "next"

import { requireRole } from "@/lib/session"
import { PlacedOrderDetails } from "@/components/orders/placed-order-details"

export const metadata: Metadata = { title: "Order details" }

const listPath = "/dashboard/vendor/my-orders"

type VendorPlacedOrderPageProps = { params: Promise<{ id: string }> }

export default async function VendorPlacedOrderPage({
  params,
}: VendorPlacedOrderPageProps) {
  const { id } = await params
  await requireRole("vendor", `${listPath}/${id}`)
  return <PlacedOrderDetails id={id} listPath={listPath} />
}
