import type { Metadata } from "next"
import Link from "next/link"

import type { AdminOverview } from "@/lib/admin"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { AdminPage } from "@/components/admin/admin-page"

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
    <AdminPage
      title={`Welcome, ${user.name}`}
      description="Everything happening on PizzaHub, at a glance."
    >
      {overview ? null : (
        <p role="alert" className="mb-4 text-sm text-destructive">
          We couldn&apos;t load the totals. Check that the PizzaHub server is
          running, then refresh the page.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.key}
            href={`/dashboard/admin${card.href}`}
            className="rounded-[1.75rem] border border-border/70 bg-card/80 p-6 transition-colors hover:border-brand-deep/60 hover:bg-card"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight tabular-nums">
              {overview?.[card.key] ?? "–"}
            </p>
          </Link>
        ))}
      </div>
    </AdminPage>
  )
}
