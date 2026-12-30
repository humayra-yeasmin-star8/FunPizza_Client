"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Clock, Loader2 } from "lucide-react"

import { apiFetch } from "@/lib/api"
import { formatDate } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import type { VendorPlan } from "@/lib/subscription"
import { Button } from "@/components/ui/button"
import { PaymentResult } from "@/components/vendor/payment-result"

const CHECK_EVERY_MS = 2000
const MAX_CHECKS = 15

/**
 * Being on this page proves nothing, so it waits until the server has heard
 * from Stripe that the payment went through.
 */
export function PaymentConfirmation() {
  const [plan, setPlan] = React.useState<VendorPlan | null>(null)
  const [waiting, setWaiting] = React.useState(true)

  React.useEffect(() => {
    let stopped = false
    let timer: number | undefined

    async function check(checksLeft: number) {
      const latest = await apiFetch<VendorPlan>("/api/subscription").catch(
        () => null
      )
      if (stopped) return
      if (latest?.isPremium) setPlan(latest)
      else if (checksLeft <= 1) setWaiting(false)
      else {
        timer = window.setTimeout(() => check(checksLeft - 1), CHECK_EVERY_MS)
      }
    }

    check(MAX_CHECKS)
    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [])

  const planLink = (
    <Button
      className="h-11 rounded-full px-6"
      nativeButton={false}
      render={<Link href="/dashboard/vendor/plan" />}
    >
      View your plan
    </Button>
  )

  if (plan) {
    return (
      <PaymentResult
        icon={<Check className="size-7" strokeWidth={2.5} />}
        title="Payment successful"
        actions={planLink}
      >
        You&apos;re on Premium now.
        {plan.lastPayment
          ? ` We received ${formatPrice(plan.lastPayment.amount)}.`
          : ""}
        {plan.currentPeriodEnd
          ? ` It renews on ${formatDate(plan.currentPeriodEnd)}.`
          : ""}
      </PaymentResult>
    )
  }

  return (
    <PaymentResult
      icon={
        waiting ? (
          <Loader2 className="size-7 animate-spin" />
        ) : (
          <Clock className="size-7" />
        )
      }
      title={waiting ? "Confirming your payment…" : "Not confirmed yet"}
      actions={waiting ? null : planLink}
    >
      {waiting
        ? "This usually takes a few seconds."
        : "Stripe hasn't confirmed a payment yet. If you paid, Premium turns on by itself as soon as it does, so please don't pay again."}
    </PaymentResult>
  )
}
