import type { Metadata } from "next"

import { getMenu } from "@/lib/menu"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { ItemForm } from "@/components/vendor/item-form"

export const metadata: Metadata = { title: "Add menu item" }

export default async function NewItemPage() {
  await requireRole("vendor", "/dashboard/vendor/menu/new")
  const menu = await getMenu()

  return (
    <DashboardPage
      title="Add menu item"
      description="An admin reviews each new item before customers can see it."
    >
      <ItemForm locations={menu?.locations ?? []} />
    </DashboardPage>
  )
}
