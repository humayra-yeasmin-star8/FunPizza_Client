"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { toast } from "sonner"

import { apiFetch } from "@/lib/api"
import { formatPrice } from "@/lib/menu-data"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type OrderFormProps = {
  item: { id: string; name: string; price: number }
  vendorName: string
  minDate: string
  maxDate: string
  /** Where this person sees the orders they placed. */
  ordersHref: string
}

const fieldClass =
  "w-full resize-none rounded-xl border border-input bg-background/60 px-3.5 py-3 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"

/** The Order button, and the form it opens. */
export function OrderForm({
  item,
  vendorName,
  minDate,
  maxDate,
  ordersHref,
}: OrderFormProps) {
  const [open, setOpen] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  const [error, setError] = React.useState("")
  const [success, setSuccess] = React.useState("")

  function changeOpen(next: boolean) {
    if (next) {
      setError("")
      setSuccess("")
    }
    setOpen(next)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSending(true)
    setError("")
    try {
      const result = await apiFetch<{ message: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          menuItemId: item.id,
          deliveryDate: form.get("deliveryDate"),
          deliveryAddress: form.get("deliveryAddress"),
          message: form.get("message"),
        }),
      })
      setSuccess(result.message)
      toast.success("Order placed")
    } catch (error) {
      const message =
        error instanceof Error && error.name === "ApiError"
          ? error.message
          : "We couldn't reach the server. Please try again."
      setError(message)
      toast.error(message)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Button
        size="lg"
        className="h-12 gap-2 rounded-full px-8 text-base"
        onClick={() => changeOpen(true)}
      >
        Order
        <ArrowRight className="size-4" />
      </Button>

      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.75rem] p-6 sm:max-w-md">
          {success ? (
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-brand">
                <Check className="size-6" strokeWidth={2.5} />
              </span>
              <div>
                <DialogTitle className="text-xl font-extrabold tracking-tight">
                  Order placed
                </DialogTitle>
                <DialogDescription className="mt-2">
                  {success}. It stays pending until they accept it.
                </DialogDescription>
              </div>
              <Button
                className="h-10 rounded-full px-5"
                nativeButton={false}
                render={<Link href={ordersHref} />}
              >
                View my orders
              </Button>
            </div>
          ) : (
            <>
              <div>
                <DialogTitle className="pr-8 text-xl leading-tight font-extrabold tracking-tight">
                  Order {item.name}
                </DialogTitle>
                <DialogDescription className="mt-2">
                  {formatPrice(item.price)} from {vendorName}
                </DialogDescription>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="deliveryDate">Delivery date</Label>
                  <Input
                    id="deliveryDate"
                    name="deliveryDate"
                    type="date"
                    required
                    min={minDate}
                    max={maxDate}
                    className="h-11 rounded-xl bg-background/60"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryAddress">Delivery address</Label>
                  <textarea
                    id="deliveryAddress"
                    name="deliveryAddress"
                    required
                    maxLength={300}
                    rows={2}
                    autoComplete="street-address"
                    placeholder="House, road and area"
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">
                    Special instructions{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <textarea
                    id="message"
                    name="message"
                    maxLength={500}
                    rows={3}
                    placeholder="No onions, ring the bell twice…"
                    className={fieldClass}
                  />
                </div>
                {error ? (
                  <p
                    role="alert"
                    className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
                  >
                    {error}
                  </p>
                ) : null}
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-full text-base"
                  disabled={sending}
                >
                  {sending ? "Placing order…" : "Place order"}
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
