import type { Metadata } from "next"
import { Check } from "lucide-react"

import { formatDate } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorPlan } from "@/lib/subscription"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { RenewalButton, UpgradeButton } from "@/components/vendor/plan-actions"
import { VendorPage } from "@/components/vendor/vendor-page"

export const metadata: Metadata = { title: "Your plan" }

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

export default async function PlanPage() {
  await requireRole("vendor", "/dashboard/vendor/plan")
  const plan = await serverApi<VendorPlan>("/api/subscription")

  return (
    <VendorPage
      title="Your plan"
      description="Premium lets you have as many active menu items as you like."
    >
      {plan ? (
        <div className="max-w-xl rounded-[1.75rem] border border-border/70 bg-card/80 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight">
              {plan.isPremium ? "Premium" : "Free"}
            </h2>
            <StatusBadge
              tone={
                plan.isPremium
                  ? plan.cancelsAtPeriodEnd
                    ? "waiting"
                    : "good"
                  : "neutral"
              }
              label={
                plan.isPremium
                  ? plan.cancelsAtPeriodEnd
                    ? "Ending"
                    : "Active"
                  : "Current plan"
              }
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{planNote(plan)}</p>
          <p className="mt-4 font-semibold">
            {plan.activeItems} active menu item
            {plan.activeItems === 1 ? "" : "s"}
            {plan.isPremium ? "" : ` · Free includes ${plan.freeActiveItems}`}
          </p>

          <div className="mt-6 border-t border-border/80 pt-6">
            {plan.isPremium ? (
              <RenewalButton
                cancelsAtPeriodEnd={plan.cancelsAtPeriodEnd}
                endDate={
                  plan.currentPeriodEnd ? formatDate(plan.currentPeriodEnd) : ""
                }
              />
            ) : (
              <>
                <p className="text-lg font-bold">
                  Premium
                  {plan.price === null
                    ? ""
                    : ` · ${formatPrice(plan.price)} a month`}
                </p>
                <ul className="mt-3 mb-6 space-y-2 text-sm">
                  {[
                    `More than ${plan.freeActiveItems} active menu items`,
                    "Cancel any time and keep it until the paid month ends",
                    "Pay securely on Stripe",
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <UpgradeButton
                  label={
                    plan.status === "past_due" || plan.status === "unpaid"
                      ? "Pay open bill"
                      : "Upgrade to Premium"
                  }
                />
              </>
            )}
          </div>
        </div>
      ) : (
        <p className="rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center text-sm text-muted-foreground">
          We couldn&apos;t load your plan. Please refresh the page in a moment.
        </p>
      )}
    </VendorPage>
  )
}
