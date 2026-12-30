import type { Metadata } from "next"

import { requireRole } from "@/lib/session"
import { PaymentConfirmation } from "@/components/vendor/payment-confirmation"

export const metadata: Metadata = { title: "Payment" }

export default async function PaymentSuccessPage() {
  await requireRole("vendor", "/payment/success")
  return <PaymentConfirmation />
}
