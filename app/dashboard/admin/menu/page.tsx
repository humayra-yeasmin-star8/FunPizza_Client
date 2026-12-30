import type { Metadata } from "next"

import type { AdminMenuItem } from "@/lib/admin"
import type { Page } from "@/lib/dashboard"
import { categoryLabels, categoryOptions, formatPrice } from "@/lib/menu-data"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { MenuItemActions } from "@/components/admin/menu-item-actions"
import { ItemStatus } from "@/components/dashboard/item-status"
import { ProductImage } from "@/components/product-image"

export const metadata: Metadata = { title: "Manage menu items" }

const path = "/dashboard/admin/menu"

type AdminMenuPageProps = { searchParams: SearchParams }

export default async function AdminMenuPage({
  searchParams,
}: AdminMenuPageProps) {
  await requireRole("admin", path)

  const params = await searchParams
  const filters = {
    search: single(params.search),
    status: single(params.status),
    category: single(params.category),
  }
  const data = await serverApi<Page<AdminMenuItem>>(
    `/api/admin/menu${toQuery({ ...filters, page: single(params.page) })}`
  )

  return (
    <DashboardPage
      title="Manage menu items"
      description="Review new items and look after published ones. Only approved items that are turned on show on the menu."
    >
      <FilterBar
        action={path}
        search={{
          value: filters.search,
          placeholder: "Search name or location",
        }}
        selects={[
          {
            name: "status",
            label: "Status",
            value: filters.status,
            options: [
              { value: "pending", label: "Pending" },
              { value: "approved", label: "On the menu" },
              { value: "inactive", label: "Turned off" },
              { value: "rejected", label: "Rejected" },
            ],
          },
          {
            name: "category",
            label: "Category",
            value: filters.category,
            options: categoryOptions,
          },
        ]}
      />
      <DataTable
        data={data}
        columns={["Item", "Vendor", "Category", "Price", "Status", ""]}
        emptyMessage="No menu items match these filters."
        path={path}
        filters={filters}
      >
        {(item) => (
          <tr key={item.id}>
            <td>
              <div className="flex min-w-60 items-center gap-3">
                <ProductImage
                  product={item}
                  className="size-12 rounded-xl text-xl"
                />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>
              </div>
            </td>
            <td>{item.vendor ?? "PizzaHub"}</td>
            <td>{categoryLabels[item.category]}</td>
            <td className="tabular-nums">{formatPrice(item.price)}</td>
            <td>
              <ItemStatus item={item} />
            </td>
            <td>
              <MenuItemActions item={item} />
            </td>
          </tr>
        )}
      </DataTable>
    </DashboardPage>
  )
}
