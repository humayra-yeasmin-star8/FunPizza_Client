import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { orderStatusOptions, type OrdersOverview } from "@/lib/orders"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { BarList, OrdersChart } from "@/components/dashboard/charts"
import { StatCards } from "@/components/dashboard/stat-cards"
import { LoadFailed } from "@/components/load-failed"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Customer dashboard" }

const path = "/dashboard/customer"

type CardKey = "total" | "pending" | "accepted" | "rejected"

const cards: { key: CardKey; label: string; query: string }[] = [
  { key: "total", label: "Total orders", query: "" },
  { key: "pending", label: "Pending orders", query: "?status=pending" },
  { key: "accepted", label: "Accepted orders", query: "?status=accepted" },
  { key: "rejected", label: "Rejected orders", query: "?status=rejected" },
]

export default async function CustomerDashboardPage() {
  const user = await requireRole("customer", path)
  const overview = await serverApi<OrdersOverview>("/api/orders/overview")

  return (
    <DashboardPage
      title={`Welcome, ${user.name}`}
      description="Your orders, at a glance."
      action={
        <Button
          className="h-11 gap-2 rounded-full px-5"
          nativeButton={false}
          render={<Link href="/menu" />}
        >
          Order pizza
          <ArrowRight className="size-4" />
        </Button>
      }
    >
      {overview ? (
        <>
          <StatCards
            cards={cards.map(({ key, label, query }) => ({
              label,
              value: overview[key],
              href: `${path}/orders${query}`,
            }))}
          />
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <OrdersChart title="Your orders" days={overview.ordersByDay} />
            <BarList
              title="Orders by status"
              rows={orderStatusOptions.map(({ value, label }) => ({
                label,
                count: overview[value],
              }))}
            />
          </div>
        </>
      ) : (
        <LoadFailed message="We couldn't load your totals" />
      )}
    </DashboardPage>
  )
}
