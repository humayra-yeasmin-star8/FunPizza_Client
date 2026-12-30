import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { formatDate } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import type { VendorMenuItem } from "@/lib/vendor"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { ItemStatus } from "@/components/dashboard/item-status"
import { ProductImage } from "@/components/product-image"
import { ItemMissing } from "@/components/vendor/item-missing"
import {
  AvailabilityButton,
  EditItemButton,
} from "@/components/vendor/vendor-item-actions"

export const metadata: Metadata = { title: "Menu item" }

const listPath = "/dashboard/vendor/menu"

/** What the item's status means for the vendor. */
function statusNote(item: VendorMenuItem) {
  if (item.status === "pending")
    return "Waiting for an admin to review it. Customers can't see it yet."
  if (item.status === "rejected")
    return "An admin rejected this item, so customers can't see it. Edit it to send it for review again."
  if (item.pausedByPlan)
    return "Approved, but your plan has no room for another active item. Turn one off, or upgrade to Premium."
  return item.isActive
    ? "Customers can see and order it."
    : "Customers can't see it until you turn it on."
}

type VendorItemPageProps = { params: Promise<{ id: string }> }

export default async function VendorItemPage({ params }: VendorItemPageProps) {
  const { id } = await params
  await requireRole("vendor", `${listPath}/${id}`)
  const item = await serverApi<VendorMenuItem>(
    `/api/vendor/menu/${encodeURIComponent(id)}`
  )
  if (!item) return <ItemMissing />

  const details = [
    { label: "Category", value: item.category, className: "capitalize" },
    { label: "Price", value: formatPrice(item.price) },
    { label: "Location", value: item.location },
    { label: "Ingredients", value: item.ingredients.join(", ") },
    { label: "Added", value: formatDate(item.createdAt) },
    { label: "Last changed", value: formatDate(item.updatedAt) },
  ]

  return (
    <>
      <Link
        href={listPath}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        My menu items
      </Link>
      <DashboardPage
        title={item.name}
        description={item.description}
        action={
          <div className="flex gap-2">
            <AvailabilityButton item={item} />
            <EditItemButton item={item} />
          </div>
        }
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <ProductImage
            product={item}
            className="aspect-[4/3] w-full rounded-[1.75rem] text-8xl"
          />
          <div>
            <ItemStatus item={item} />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {statusNote(item)}
            </p>
            <dl className="mt-5 divide-y divide-border/80 rounded-[1.75rem] border border-border/70 bg-card/80 px-6">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5 text-sm"
                >
                  <dt className="text-muted-foreground">{detail.label}</dt>
                  <dd className={`font-semibold ${detail.className ?? ""}`}>
                    {detail.value || "Not set"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </DashboardPage>
    </>
  )
}
