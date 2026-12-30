import type { Metadata } from "next"

import { requireUser } from "@/lib/session"
import { Checkout } from "@/components/checkout"

export const metadata: Metadata = { title: "Checkout" }

export default async function CheckoutPage() {
  await requireUser("/checkout")
  return <Checkout />
}
