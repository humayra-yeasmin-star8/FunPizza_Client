import type { Metadata } from "next"

import type { AdminOverview } from "@/lib/admin"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { StatCards } from "@/components/dashboard/stat-cards"

export const metadata: Metadata = { title: "Admin dashboard" }

const cards: { key: keyof AdminOverview; label: string; href: string }[] = [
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
      {overview ? null : (
        <p role="alert" className="mb-4 text-sm text-destructive">
          We couldn&apos;t load the totals. Check that the PizzaHub server is
          running, then refresh the page.
        </p>
      )}
      <StatCards
        cards={cards.map(({ key, label, href }) => ({
          label,
          value: overview?.[key] ?? "–",
          href: `/dashboard/admin${href}`,
        }))}
      />
    </DashboardPage>
  )
}
