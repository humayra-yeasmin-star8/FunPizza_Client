import type { Metadata } from "next"

import { requireRole } from "@/lib/session"
import { PlacedOrderDetails } from "@/components/orders/placed-order-details"

export const metadata: Metadata = { title: "Order details" }

const listPath = "/dashboard/customer/orders"

type CustomerOrderPageProps = { params: Promise<{ id: string }> }

export default async function CustomerOrderPage({
  params,
}: CustomerOrderPageProps) {
  const { id } = await params
  await requireRole("customer", `${listPath}/${id}`)
  return <PlacedOrderDetails id={id} listPath={listPath} />
}
