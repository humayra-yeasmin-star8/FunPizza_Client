import type { Metadata } from "next"

import { getMenu } from "@/lib/menu"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorMenuItem } from "@/lib/vendor"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { ItemForm } from "@/components/vendor/item-form"
import { ItemMissing } from "@/components/vendor/item-missing"

export const metadata: Metadata = { title: "Edit menu item" }

type EditItemPageProps = { params: Promise<{ id: string }> }

export default async function EditItemPage({ params }: EditItemPageProps) {
  const { id } = await params
  await requireRole("vendor", `/dashboard/vendor/menu/${id}/edit`)
  const [item, menu] = await Promise.all([
    serverApi<VendorMenuItem>(`/api/vendor/menu/${encodeURIComponent(id)}`),
    getMenu(),
  ])
  if (!item) return <ItemMissing />

  return (
    <DashboardPage
      title={`Edit ${item.name}`}
      description="Saving sends the item back for review. It's off the menu until an admin approves the changes."
    >
      <ItemForm item={item} locations={menu?.locations ?? []} />
    </DashboardPage>
  )
}
