"use client"

import * as React from "react"

import type { AdminMenuItem } from "@/lib/admin"
import { useAdminAction } from "@/components/admin/use-admin-action"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

export function MenuItemActions({ item }: { item: AdminMenuItem }) {
  const { run, pending } = useAdminAction()
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const path = `/api/admin/menu/${item.id}`

  const buttons = [
    item.status !== "approved" && {
      label: "Approve",
      variant: "default" as const,
      body: { status: "approved" },
    },
    item.status === "approved" && {
      label: item.isActive ? "Turn off" : "Turn on",
      variant: "secondary" as const,
      body: { isActive: !item.isActive },
    },
    item.status !== "rejected" && {
      label: "Reject",
      variant: "outline" as const,
      body: { status: "rejected" },
    },
  ].filter((button) => button !== false)

  async function deleteItem() {
    if (await run(path, "DELETE")) setConfirmOpen(false)
  }

  return (
    <div className="flex justify-end gap-2">
      {buttons.map((button) => (
        <Button
          key={button.label}
          variant={button.variant}
          size="sm"
          className="rounded-full px-3"
          disabled={pending}
          onClick={() => run(path, "PATCH", button.body)}
          aria-label={`${button.label} ${item.name}`}
        >
          {button.label}
        </Button>
      ))}
      <Button
        variant="destructive"
        size="sm"
        className="rounded-full px-3"
        disabled={pending}
        onClick={() => setConfirmOpen(true)}
        aria-label={`Delete ${item.name}`}
      >
        Delete
      </Button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-[1.75rem] p-6 sm:max-w-md">
          <DialogTitle className="text-xl font-extrabold tracking-tight">
            Delete {item.name}?
          </DialogTitle>
          <DialogDescription>
            This can&apos;t be undone. To hide it from the menu for now, turn it
            off or reject it instead.
          </DialogDescription>
          <div className="mt-2 flex justify-end gap-2">
            <DialogClose
              render={
                <Button variant="outline" className="rounded-full px-4" />
              }
            >
              Cancel
            </DialogClose>
            <Button
              className="rounded-full bg-brand-red px-4 text-white hover:bg-brand-red/85"
              disabled={pending}
              onClick={deleteItem}
            >
              Delete item
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
