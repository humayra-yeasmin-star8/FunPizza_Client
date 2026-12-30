"use client"

import Link from "next/link"

import type { VendorMenuItem } from "@/lib/vendor"
import { DeleteItemButton } from "@/components/dashboard/delete-item-button"
import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"

/** Puts an approved item on the menu or takes it off. */
export function AvailabilityButton({ item }: { item: VendorMenuItem }) {
  const { run, pending } = useApiAction()
  if (item.status !== "approved" && item.status !== "inactive") return null

  const isActive = item.status === "approved"
  const label = isActive ? "Turn off" : "Turn on"
  return (
    <Button
      variant="secondary"
      size="sm"
      className="rounded-full px-3"
      loading={pending}
      onClick={() =>
        run(`/api/vendor/menu/${item.id}`, "PATCH", {
          isActive: !isActive,
        })
      }
      aria-label={`${label} ${item.name}`}
    >
      {label}
    </Button>
  )
}

export function EditItemButton({ item }: { item: VendorMenuItem }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="rounded-full px-3"
      nativeButton={false}
      render={<Link href={`/dashboard/vendor/menu/${item.id}/edit`} />}
      aria-label={`Edit ${item.name}`}
    >
      Edit
    </Button>
  )
}

export function VendorItemActions({ item }: { item: VendorMenuItem }) {
  return (
    <div className="flex justify-end gap-2">
      <AvailabilityButton item={item} />
      <EditItemButton item={item} />
      <DeleteItemButton
        name={item.name}
        path={`/api/vendor/menu/${item.id}`}
        hint={
          item.status === "approved"
            ? "To hide it from the menu for now, turn it off instead."
            : "Customers can't see it, so you can also leave it here."
        }
      />
    </div>
  )
}
