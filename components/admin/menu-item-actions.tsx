"use client"

import * as React from "react"

import type { AdminMenuItem } from "@/lib/admin"
import { DeleteItemButton } from "@/components/dashboard/delete-item-button"
import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"

export function MenuItemActions({ item }: { item: AdminMenuItem }) {
  const { run, pending } = useApiAction()
  const [clicked, setClicked] = React.useState("")
  const path = `/api/admin/menu/${item.id}`

  const buttons = [
    (item.status === "pending" || item.status === "rejected") && {
      label: "Approve",
      variant: "default" as const,
      body: { status: "approved" },
    },
    (item.status === "approved" || item.status === "inactive") && {
      label: item.status === "approved" ? "Turn off" : "Turn on",
      variant: "secondary" as const,
      body: { isActive: item.status !== "approved" },
    },
    item.status !== "rejected" && {
      label: "Reject",
      variant: "outline" as const,
      body: { status: "rejected" },
    },
  ].filter((button) => button !== false)

  return (
    <div className="flex justify-end gap-2">
      {buttons.map((button) => (
        <Button
          key={button.label}
          variant={button.variant}
          size="sm"
          className="rounded-full px-3"
          disabled={pending}
          loading={pending && clicked === button.label}
          onClick={() => {
            setClicked(button.label)
            run(path, "PATCH", button.body)
          }}
          aria-label={`${button.label} ${item.name}`}
        >
          {button.label}
        </Button>
      ))}
      <DeleteItemButton
        name={item.name}
        path={path}
        hint="To hide it from the menu for now, turn it off or reject it instead."
      />
    </div>
  )
}
