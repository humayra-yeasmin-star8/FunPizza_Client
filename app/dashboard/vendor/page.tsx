import type { Metadata } from "next"
import Link from "next/link"
import { Plus } from "lucide-react"

import type { MenuItemStatus } from "@/lib/menu-data"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorOverview } from "@/lib/vendor"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { BarList, OrdersChart } from "@/components/dashboard/charts"
import { StatCards } from "@/components/dashboard/stat-cards"
import { LoadFailed } from "@/components/load-failed"
import { PremiumBadge } from "@/components/premium-badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Vendor dashboard" }

const statusLabels: Record<MenuItemStatus, string> = {
  pending: "Pending",
  approved: "On the menu",
  rejected: "Rejected",
  inactive: "Turned off",
}

const path = "/dashboard/vendor"

export default async function VendorDashboardPage() {
  const user = await requireRole("vendor", path)
  const overview = await serverApi<VendorOverview>("/api/vendor/overview")

  return (
    <DashboardPage
      title={`Welcome, ${user.name}`}
      description="Your menu and orders, at a glance."
      action={
        <Button
          className="h-11 gap-2 rounded-full px-5"
          nativeButton={false}
          render={<Link href={`${path}/menu/new`} />}
        >
          <Plus className="size-4" />
          Add menu item
        </Button>
      }
    >
      {overview ? (
        <>
          {overview.isPremium ? (
            <PremiumBadge label="Premium vendor" className="mb-4" />
          ) : null}
          <StatCards
            cards={[
              {
                label: "Total menu items",
                value: overview.menuItems,
                href: `${path}/menu`,
              },
              {
                label: "Active menu items",
                value: overview.activeMenuItems,
                href: `${path}/menu?status=active`,
              },
              {
                label: "Pending customer orders",
                value: overview.pendingOrders,
                href: `${path}/orders?status=pending`,
              },
              {
                label: "Accepted orders",
                value: overview.acceptedOrders,
                href: `${path}/orders?status=accepted`,
              },
              {
                label: "Subscription plan",
                value: overview.isPremium ? "Premium" : "Free",
                href: `${path}/plan`,
              },
            ]}
          />
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <OrdersChart title="Customer orders" days={overview.ordersByDay} />
            <BarList
              title="Menu items by status"
              rows={overview.menuByStatus.map(({ status, count }) => ({
                label: statusLabels[status],
                count,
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
