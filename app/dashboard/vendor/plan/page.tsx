import * as React from "react"
import type { Metadata } from "next"
import { Check } from "lucide-react"

import { formatDate } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorPlan } from "@/lib/subscription"
import { cn } from "@/lib/utils"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { PremiumBadge } from "@/components/premium-badge"
import { RenewalButton, UpgradeButton } from "@/components/vendor/plan-actions"

export const metadata: Metadata = { title: "Subscription" }

/** One line about where the subscription stands. */
function planNote(plan: VendorPlan) {
  const endDate = plan.currentPeriodEnd ? formatDate(plan.currentPeriodEnd) : ""
  if (plan.isPremium) {
    return plan.cancelsAtPeriodEnd
      ? `Cancelled. You keep Premium until ${endDate}.`
      : `Renews on ${endDate}.`
  }
  if (plan.status === "past_due" || plan.status === "unpaid") {
    return "Your last payment failed, so Premium is paused. Pay the open bill to get it back."
  }
  if (plan.status === "canceled") return "Your Premium has ended."
  return "You're on the free plan."
}

type PlanCardProps = {
  name: string
  price: string
  benefits: string[]
  current: boolean
  children?: React.ReactNode
}

function PlanCard({ name, price, benefits, current, children }: PlanCardProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-[1.75rem] border bg-card/80 p-6 sm:p-8",
        current ? "border-brand-deep" : "border-border/70"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight">{name}</h2>
        {current ? <StatusBadge tone="good" label="Current plan" /> : null}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{price}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {benefit}
          </li>
        ))}
      </ul>
      {children ? <div className="mt-auto pt-6">{children}</div> : null}
    </section>
  )
}

export default async function PlanPage() {
  await requireRole("vendor", "/dashboard/vendor/plan")
  const plan = await serverApi<VendorPlan>("/api/subscription")

  return (
    <DashboardPage
      title="Subscription"
      description="Compare the plans, and upgrade or cancel whenever you like."
    >
      {plan ? (
        <>
          {plan.isPremium ? (
            <PremiumBadge label="Premium vendor" className="mb-3" />
          ) : null}
          <p className="font-semibold">{planNote(plan)}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            You have {plan.activeItems} active menu item
            {plan.activeItems === 1 ? "" : "s"}.
          </p>

          <div className="mt-6 grid max-w-4xl gap-4 md:grid-cols-2">
            <PlanCard
              name="Free"
              price="$0 a month"
              current={!plan.isPremium}
              benefits={[
                `Up to ${plan.freeActiveItems} active menu items`,
                "Basic vendor dashboard",
                "Order management",
              ]}
            />
            <PlanCard
              name="Premium"
              price={
                plan.price === null
                  ? "Monthly, paid by card on Stripe"
                  : `${formatPrice(plan.price)} a month, paid by card on Stripe`
              }
              current={plan.isPremium}
              benefits={[
                "Unlimited active menu items",
                "Premium vendor badge",
                "Featured menu placement",
                "All Free features",
              ]}
            >
              {plan.isPremium ? (
                <RenewalButton
                  cancelsAtPeriodEnd={plan.cancelsAtPeriodEnd}
                  endDate={
                    plan.currentPeriodEnd
                      ? formatDate(plan.currentPeriodEnd)
                      : ""
                  }
                />
              ) : (
                <UpgradeButton
                  label={
                    plan.status === "past_due" || plan.status === "unpaid"
                      ? "Pay open bill"
                      : "Upgrade to Premium"
                  }
                />
              )}
            </PlanCard>
          </div>
        </>
      ) : (
        <p className="rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center text-sm text-muted-foreground">
          We couldn&apos;t load your plan. Please refresh the page in a moment.
        </p>
      )}
    </DashboardPage>
  )
}
