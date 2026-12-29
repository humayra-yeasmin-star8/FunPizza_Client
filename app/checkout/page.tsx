"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Check, Minus, PackageX, Plus, Trash2 } from "lucide-react"

import { formatPrice, products } from "@/lib/menu-data"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"

export default function CheckoutPage() {
  const { lines, subtotal, count, setQuantity, removeItem, clear } = useCart()
  const [placed, setPlaced] = React.useState(false)
  const [orderNumber] = React.useState(
    () => `PH-${Math.floor(100000 + Math.random() * 900000)}`
  )

  const delivery = subtotal >= 30 || subtotal === 0 ? 0 : 2.99

  if (placed) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand">
          <Check className="size-7" strokeWidth={2.5} />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Order confirmed
          </h1>
          <p className="mt-2 text-muted-foreground">
            Thanks for your order! Your pizza is heading into the oven. Order{" "}
            <span className="font-semibold text-foreground">{orderNumber}</span>{" "}
            should arrive in about 30 minutes.
          </p>
        </div>
        <Button
          size="lg"
          className="h-12 gap-2 rounded-full px-6 text-base"
          nativeButton={false}
          render={<Link href="/shop" />}
        >
          Order something else
          <ArrowRight className="size-4" />
        </Button>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
        <PackageX className="size-16 text-foreground/70" strokeWidth={1.2} />
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Your cart is empty
          </h1>
          <p className="mt-2 text-muted-foreground">
            Add a few favourites and come back to check out.
          </p>
        </div>
        <Button
          size="lg"
          className="h-12 gap-2 rounded-full px-6 text-base"
          nativeButton={false}
          render={<Link href="/shop" />}
        >
          Continue shopping
          <ArrowRight className="size-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-4 sm:px-6 sm:pt-14 lg:px-8">
      <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
        Checkout
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight">
        Almost in the oven
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          {lines.map((line) => {
            const product = products.find((item) => item.id === line.id)
            if (!product) return null
            return (
              <div
                key={line.id}
                className="flex items-center gap-2 rounded-[1.5rem] border border-border/70 bg-card/80 p-3 sm:gap-3 sm:p-4"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/60 text-xl sm:size-12">
                  {product.category === "pizzas"
                    ? "🍕"
                    : product.category === "drinks"
                      ? "🥤"
                      : "🍟"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatPrice(product.price)} each
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-background/70 p-1 ring-1 ring-foreground/5">
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    className="rounded-full"
                    onClick={() => setQuantity(line.id, line.quantity - 1)}
                    aria-label={`Remove one ${product.name}`}
                  >
                    <Minus className="size-3" />
                  </Button>
                  <span className="w-5 text-center text-sm font-semibold tabular-nums">
                    {line.quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    className="rounded-full"
                    onClick={() => setQuantity(line.id, line.quantity + 1)}
                    aria-label={`Add one ${product.name}`}
                  >
                    <Plus className="size-3" />
                  </Button>
                </div>
                <span className="hidden w-16 text-right text-sm font-semibold tabular-nums sm:block">
                  {formatPrice(product.price * line.quantity)}
                </span>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="rounded-full text-muted-foreground hover:text-destructive"
                  onClick={() => removeItem(line.id)}
                  aria-label={`Remove ${product.name}`}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            )
          })}
        </div>

        <aside className="h-fit rounded-[1.75rem] border border-border/70 bg-card/85 p-6">
          <h2 className="text-lg font-extrabold tracking-tight">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Subtotal ({count})</dt>
              <dd className="font-semibold tabular-nums">
                {formatPrice(subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Delivery</dt>
              <dd className="font-semibold tabular-nums">
                {delivery === 0 ? "Free" : formatPrice(delivery)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-border/80 pt-3 text-base">
              <dt className="font-bold">Total</dt>
              <dd className="font-extrabold tabular-nums">
                {formatPrice(subtotal + delivery)}
              </dd>
            </div>
          </dl>
          <Button
            size="lg"
            className="mt-5 h-12 w-full gap-2 rounded-full text-base"
            onClick={() => {
              setPlaced(true)
              clear()
            }}
          >
            Place order
            <ArrowRight className="size-4" />
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Demo checkout — no payment is taken.
          </p>
        </aside>
      </div>
    </div>
  )
}
