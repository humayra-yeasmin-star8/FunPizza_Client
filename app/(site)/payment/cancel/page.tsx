import type { Metadata } from "next"
import Link from "next/link"
import { X } from "lucide-react"

import { requireRole } from "@/lib/session"
import { Button } from "@/components/ui/button"
import { PaymentResult } from "@/components/vendor/payment-result"

export const metadata: Metadata = { title: "Payment cancelled" }

export default async function PaymentCancelPage() {
  await requireRole("vendor", "/payment/cancel")

  return (
    <PaymentResult
      icon={<X className="size-7" strokeWidth={2.5} />}
      title="Payment cancelled"
      actions={
        <Button
          className="h-11 rounded-full px-6"
          nativeButton={false}
          render={<Link href="/dashboard/vendor/plan" />}
        >
          Back to your plan
        </Button>
      }
    >
      You weren&apos;t charged. You can upgrade to Premium whenever you like.
    </PaymentResult>
  )
}
