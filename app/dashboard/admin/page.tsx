import type { Metadata } from "next"

import type { AdminOverview } from "@/lib/admin"
import { categoryLabels } from "@/lib/menu-data"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { BarList, OrdersChart } from "@/components/dashboard/charts"
import { StatCards } from "@/components/dashboard/stat-cards"
import { LoadFailed } from "@/components/load-failed"

export const metadata: Metadata = { title: "Admin dashboard" }

type CardKey = Exclude<keyof AdminOverview, "ordersByDay" | "menuByCategory">

const cards: { key: CardKey; label: string; href: string }[] = [
  { key: "users", label: "Registered users", href: "/users" },
  { key: "vendors", label: "Vendors", href: "/users?role=vendor" },
  { key: "customers", label: "Customers", href: "/users?role=customer" },
  { key: "menuItems", label: "Menu items", href: "/menu" },
  {
    key: "pendingMenuItems",
    label: "Pending menu items",
    href: "/menu?status=pending",
  },
  { key: "transactions", label: "Transactions", href: "/transactions" },
]

export default async function AdminDashboardPage() {
  const user = await requireRole("admin", "/dashboard/admin")
  const overview = await serverApi<AdminOverview>("/api/admin/overview")

  return (
    <DashboardPage
      title={`Welcome, ${user.name}`}
      description="Everything happening on PizzaHub, at a glance."
    >
      {overview ? (
        <>
          <StatCards
            cards={cards.map(({ key, label, href }) => ({
              label,
              value: overview[key],
              href: `/dashboard/admin${href}`,
            }))}
          />
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <OrdersChart title="Orders placed" days={overview.ordersByDay} />
            <BarList
              title="Menu items by category"
              rows={overview.menuByCategory.map(({ category, count }) => ({
                label: categoryLabels[category],
                count,
              }))}
            />
          </div>
        </>
      ) : (
        <LoadFailed message="We couldn't load the totals" />
      )}
    </DashboardPage>
  )
}
