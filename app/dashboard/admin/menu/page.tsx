import type { Metadata } from "next"

import type { AdminMenuItem } from "@/lib/admin"
import type { Page } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { AdminPage } from "@/components/admin/admin-page"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { MenuItemActions } from "@/components/admin/menu-item-actions"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { ProductImage } from "@/components/product-image"

export const metadata: Metadata = { title: "Manage menu items" }

const path = "/dashboard/admin/menu"

function ItemStatus({ item }: { item: AdminMenuItem }) {
  if (item.status === "pending")
    return <StatusBadge tone="waiting" label="Pending" />
  if (item.status === "rejected")
    return <StatusBadge tone="bad" label="Rejected" />
  if (item.status === "approved")
    return item.isActive ? (
      <StatusBadge tone="good" label="On the menu" />
    ) : (
      <StatusBadge tone="neutral" label="Turned off" />
    )
  return <StatusBadge tone="neutral" label="No status" />
}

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
    <AdminPage
      title="Manage menu items"
      description="Review new items and look after published ones. Only approved items that are turned on show in the shop."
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
              { value: "approved", label: "Approved" },
              { value: "inactive", label: "Turned off" },
              { value: "rejected", label: "Rejected" },
            ],
          },
          {
            name: "category",
            label: "Category",
            value: filters.category,
            options: [
              { value: "pizzas", label: "Pizzas" },
              { value: "drinks", label: "Drinks" },
              { value: "sides", label: "Sides" },
            ],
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
            <td className="capitalize">{item.category}</td>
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
    </AdminPage>
  )
}
