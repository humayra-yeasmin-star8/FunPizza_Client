import type { Metadata } from "next"
import Link from "next/link"
import { Plus } from "lucide-react"

import type { Page } from "@/lib/dashboard"
import { categoryLabels, formatPrice } from "@/lib/menu-data"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorMenuItem, VendorOverview } from "@/lib/vendor"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { ItemStatus } from "@/components/dashboard/item-status"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { VendorItemActions } from "@/components/vendor/vendor-item-actions"

export const metadata: Metadata = { title: "My menu items" }

const path = "/dashboard/vendor/menu"

/** How much of the Free plan is used. Premium has no limit to show. */
function PlanUse({ overview }: { overview: VendorOverview | null }) {
  if (!overview || overview.isPremium) return null

  const { activeMenuItems, freeActiveItems } = overview
  return (
    <p className="mb-4 rounded-2xl border border-border bg-card/60 px-5 py-3.5 text-sm">
      You have {activeMenuItems} active item{activeMenuItems === 1 ? "" : "s"}.
      The Free plan includes {freeActiveItems}.
      {activeMenuItems >= freeActiveItems ? (
        <>
          {" "}
          <Link
            href="/dashboard/vendor/plan"
            className="font-semibold underline underline-offset-4"
          >
            Upgrade to Premium
          </Link>{" "}
          to turn on more.
        </>
      ) : null}
    </p>
  )
}

type VendorMenuPageProps = { searchParams: SearchParams }

export default async function VendorMenuPage({
  searchParams,
}: VendorMenuPageProps) {
  await requireRole("vendor", path)

  const params = await searchParams
  const filters = {
    search: single(params.search),
    status: single(params.status),
  }
  const [data, overview] = await Promise.all([
    serverApi<Page<VendorMenuItem>>(
      `/api/vendor/menu${toQuery({ ...filters, page: single(params.page) })}`
    ),
    serverApi<VendorOverview>("/api/vendor/overview"),
  ])

  return (
    <DashboardPage
      title="My menu items"
      description="Customers only see items that are approved and turned on."
      action={
        <Button
          className="h-11 gap-2 rounded-full px-5"
          nativeButton={false}
          render={<Link href={`${path}/new`} />}
        >
          <Plus className="size-4" />
          Add menu item
        </Button>
      }
    >
      <PlanUse overview={overview} />
      <FilterBar
        action={path}
        search={{ value: filters.search, placeholder: "Search by name" }}
        selects={[
          {
            name: "status",
            label: "Status",
            value: filters.status,
            options: [
              { value: "approved", label: "On the menu" },
              { value: "inactive", label: "Turned off" },
              { value: "pending", label: "Pending" },
              { value: "rejected", label: "Rejected" },
            ],
          },
        ]}
      />
      <DataTable
        data={data}
        columns={["Item", "Price", "Status", ""]}
        emptyMessage={
          filters.search || filters.status
            ? "No menu items match these filters."
            : "You haven't added any menu items yet."
        }
        path={path}
        filters={filters}
      >
        {(item) => (
          <tr key={item.id}>
            <td>
              <div className="flex min-w-52 items-center gap-3">
                <ProductImage
                  product={item}
                  className="size-12 rounded-xl text-xl"
                />
                <div>
                  <Link
                    href={`${path}/${item.id}`}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {categoryLabels[item.category]}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>
              </div>
            </td>
            <td className="tabular-nums">{formatPrice(item.price)}</td>
            <td>
              <ItemStatus item={item} />
            </td>
            <td>
              <VendorItemActions item={item} />
            </td>
          </tr>
        )}
      </DataTable>
    </DashboardPage>
  )
}
