"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowDownRight,
  Minus,
  PackageX,
  Plus,
  Trash2,
  XIcon,
} from "lucide-react"

import { formatPrice, products } from "@/lib/menu-data"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

export function CartDialog() {
  const { lines, subtotal, isOpen, setOpen, setQuantity, removeItem, count } =
    useCart()

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[88svh] w-full flex-col gap-0 overflow-hidden rounded-[2rem] border-0 bg-card p-0 ring-1 ring-foreground/5 sm:max-w-[560px]"
      >
        <div className="flex items-center justify-between px-7 pt-7 pb-4 sm:px-9">
          <div>
            <DialogTitle className="text-3xl font-extrabold tracking-tight">
              Your Cart
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              {count > 0
                ? `${count} item${count === 1 ? "" : "s"} ready for checkout`
                : "Nothing here yet — let's fix that."}
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full bg-background/80 ring-1 ring-foreground/5"
              />
            }
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close cart</span>
          </DialogClose>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-6 px-7 pt-10 pb-14 text-center sm:px-9 sm:pt-14">
            <PackageX
              className="size-20 text-foreground/80"
              strokeWidth={1.15}
              aria-hidden="true"
            />
            <p className="text-xl font-medium">Your cart is empty</p>
            <DialogClose
              render={
                <Button
                  size="lg"
                  className="h-12 gap-2 rounded-full px-6 text-base"
                />
              }
            >
              Continue Shopping
              <ArrowDownRight className="size-4" />
            </DialogClose>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 py-2 sm:px-6">
              {lines.map((line) => {
                const product = products.find((item) => item.id === line.id)
                if (!product) return null
                return (
                  <div
                    key={line.id}
                    className="flex items-center gap-2 rounded-2xl bg-background/60 p-2.5 ring-1 ring-foreground/5 sm:gap-3 sm:p-3"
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
                    <div className="flex items-center gap-1 rounded-full bg-card p-1 ring-1 ring-foreground/5">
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

            <div className="space-y-3 border-t border-border/70 px-7 py-5 sm:px-9">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-lg font-bold tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {subtotal >= 30
                  ? "You've unlocked free standard delivery."
                  : `Add ${formatPrice(30 - subtotal)} more for free delivery.`}
              </p>
              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <DialogClose
                  render={
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-12 flex-1 rounded-full text-base"
                    />
                  }
                >
                  Continue Shopping
                </DialogClose>
                <Button
                  size="lg"
                  className="h-12 flex-1 rounded-full text-base"
                  nativeButton={false}
                  render={<Link href="/checkout" />}
                  onClick={() => setOpen(false)}
                >
                  Checkout
                  <ArrowDownRight className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
