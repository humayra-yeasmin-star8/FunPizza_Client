"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { toast } from "sonner"

import { apiFetch } from "@/lib/api"
import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

/** Opens Stripe's payment page. */
export function UpgradeButton({ label }: { label: string }) {
  const [opening, setOpening] = React.useState(false)

  async function upgrade() {
    setOpening(true)
    try {
      const { url } = await apiFetch<{ url: string }>(
        "/api/subscription/checkout",
        { method: "POST" }
      )
      window.location.assign(url)
    } catch (error) {
      toast.error(
        error instanceof Error && error.name === "ApiError"
          ? error.message
          : "We couldn't reach the server. Please try again."
      )
      setOpening(false)
    }
  }

  return (
    <Button
      size="lg"
      className="h-12 gap-2 rounded-full px-6 text-base"
      loading={opening}
      onClick={upgrade}
    >
      {opening ? "Opening Stripe…" : label}
      {opening ? null : <ArrowRight className="size-4" />}
    </Button>
  )
}

type RenewalButtonProps = {
  cancelsAtPeriodEnd: boolean
  /** When the paid period ends, ready to show. */
  endDate: string
}

/** Stops Premium from renewing, or starts it again. */
export function RenewalButton({
  cancelsAtPeriodEnd,
  endDate,
}: RenewalButtonProps) {
  const { run, pending } = useApiAction()
  const [confirmOpen, setConfirmOpen] = React.useState(false)

  if (cancelsAtPeriodEnd) {
    return (
      <Button
        className="h-10 rounded-full px-5"
        loading={pending}
        onClick={() => run("/api/subscription", "PATCH", { cancel: false })}
      >
        Keep Premium
      </Button>
    )
  }

  async function cancel() {
    await run("/api/subscription", "PATCH", { cancel: true })
    setConfirmOpen(false)
  }

  return (
    <>
      <Button
        variant="outline"
        className="h-10 rounded-full px-5"
        onClick={() => setConfirmOpen(true)}
      >
        Cancel Premium
      </Button>
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-[1.75rem] p-6 sm:max-w-md">
          <DialogTitle className="pr-8 text-xl leading-tight font-extrabold tracking-tight">
            Cancel Premium?
          </DialogTitle>
          <DialogDescription>
            You&apos;ll keep it until {endDate} and won&apos;t be charged again.
            After that, your 3 oldest active items stay on the menu and the rest
            are paused.
          </DialogDescription>
          <div className="mt-2 flex justify-end gap-2">
            <DialogClose
              render={
                <Button variant="outline" className="rounded-full px-4" />
              }
            >
              Keep Premium
            </DialogClose>
            <Button
              className="rounded-full bg-brand-red px-4 text-white hover:bg-brand-red/85"
              loading={pending}
              onClick={cancel}
            >
              Cancel Premium
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
