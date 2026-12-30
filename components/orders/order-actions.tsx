"use client"

import * as React from "react"

import type { OrderStatus } from "@/lib/orders"
import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

type OrderActionsProps = {
  order: { id: string; itemName: string; status: OrderStatus }
  /** Vendors accept or reject orders; customers cancel them. */
  viewer: "vendor" | "customer"
}

/** Buttons for a pending order. Other orders can't be changed. */
export function OrderActions({ order, viewer }: OrderActionsProps) {
  const { run, pending } = useApiAction()
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [accepting, setAccepting] = React.useState(false)
  if (order.status !== "pending") return null

  const path = `/api/orders/${order.id}`
  const refusal =
    viewer === "vendor"
      ? { verb: "Reject", status: "rejected" }
      : { verb: "Cancel", status: "cancelled" }

  function accept() {
    setAccepting(true)
    run(path, "PATCH", { status: "accepted" })
  }

  async function refuse() {
    setAccepting(false)
    await run(path, "PATCH", { status: refusal.status })
    setConfirmOpen(false)
  }

  return (
    <div className="flex justify-end gap-2">
      {viewer === "vendor" ? (
        <Button
          size="sm"
          className="rounded-full px-3"
          disabled={pending}
          loading={pending && accepting}
          onClick={accept}
          aria-label={`Accept order for ${order.itemName}`}
        >
          Accept
        </Button>
      ) : null}
      <Button
        variant="outline"
        size="sm"
        className="rounded-full px-3"
        disabled={pending}
        onClick={() => setConfirmOpen(true)}
        aria-label={`${refusal.verb} order for ${order.itemName}`}
      >
        {refusal.verb}
      </Button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-[1.75rem] p-6 sm:max-w-md">
          <DialogTitle className="pr-8 text-xl leading-tight font-extrabold tracking-tight">
            {refusal.verb} this order?
          </DialogTitle>
          <DialogDescription>
            The order for {order.itemName} will be {refusal.status}. This
            can&apos;t be undone.
          </DialogDescription>
          <div className="mt-2 flex justify-end gap-2">
            <DialogClose
              render={
                <Button variant="outline" className="rounded-full px-4" />
              }
            >
              Keep order
            </DialogClose>
            <Button
              className="rounded-full bg-brand-red px-4 text-white hover:bg-brand-red/85"
              loading={pending}
              onClick={refuse}
            >
              {refusal.verb} order
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
