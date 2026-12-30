"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Plus, Search, SearchX, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { getMenu } from "@/lib/menu"
import {
  categoryLabels,
  formatPrice,
  menuCategories,
  type Product,
} from "@/lib/menu-data"
import { useCart } from "@/components/cart/cart-provider"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = React.useState("")
  const [addedId, setAddedId] = React.useState<string | null>(null)
  const [products, setProducts] = React.useState<Product[]>([])
  const [status, setStatus] = React.useState<"loading" | "ready" | "failed">(
    "loading"
  )
  const { addItem } = useCart()

  // Load the menu each time the search opens, so prices are up to date.
  React.useEffect(() => {
    if (!open) return
    let ignore = false
    getMenu().then((menu) => {
      if (ignore) return
      if (menu) setProducts(menu.items)
      setStatus(menu ? "ready" : "failed")
    })
    return () => {
      ignore = true
    }
  }, [open])

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) setQuery("")
  }

  React.useEffect(() => {
    if (!addedId) return
    const timer = window.setTimeout(() => setAddedId(null), 1200)
    return () => window.clearTimeout(timer)
  }, [addedId])

  const normalized = query.trim().toLowerCase()
  const results = normalized
    ? products.filter((product) =>
        `${product.name} ${product.description} ${categoryLabels[product.category]} ${product.location ?? ""} ${product.vendor?.name ?? ""}`
          .toLowerCase()
          .includes(normalized)
      )
    : products

  const grouped = menuCategories
    .map((category) => ({
      category,
      items: results.filter((product) => product.category === category),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[8%] flex max-h-[82svh] w-full translate-y-0 flex-col gap-0 overflow-hidden rounded-[1.75rem] border-0 bg-card p-0 ring-1 ring-foreground/10 sm:max-w-2xl"
      >
        <DialogTitle className="sr-only">Search the menu</DialogTitle>
        <DialogDescription className="sr-only">
          Search pizzas, drinks and sides, then add them to your cart.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-border/70 px-5">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pizzas, drinks, sides…"
            className="h-14 border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0 md:text-base dark:bg-transparent"
          />
          <div className="flex items-center gap-2">
            <kbd className="hidden rounded-md bg-background px-2 py-1 text-[0.65rem] font-medium text-muted-foreground ring-1 ring-foreground/10 sm:block">
              ESC
            </kbd>
            <DialogClose
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="rounded-full bg-background/80 ring-1 ring-foreground/5"
                />
              }
            >
              <XIcon className="size-4" />
              <span className="sr-only">Close search</span>
            </DialogClose>
          </div>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto p-2">
          {status !== "ready" && products.length === 0 ? (
            <p className="px-6 py-16 text-center text-sm text-muted-foreground">
              {status === "loading"
                ? "Loading the menu…"
                : "We couldn't load the menu. Please try again in a moment."}
            </p>
          ) : grouped.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
              <SearchX
                className="size-12 text-muted-foreground"
                strokeWidth={1.4}
              />
              <p className="font-medium">No results for “{query.trim()}”</p>
              <p className="text-sm text-muted-foreground">
                Try “pepperoni”, “sides” or “garlic bread”.
              </p>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.category} className="pb-2">
                <p className="px-3 pt-3 pb-1 text-[0.7rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  {categoryLabels[group.category]}
                </p>
                <ul>
                  {group.items.map((product) => (
                    <li key={product.id}>
                      <div className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-background/70">
                        <ProductImage
                          product={product}
                          className="size-11 rounded-xl text-lg"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2 truncate text-sm font-semibold">
                            <DialogClose
                              nativeButton={false}
                              render={<Link href={`/menu/${product.id}`} />}
                              className="truncate underline-offset-4 hover:underline"
                            >
                              {product.name}
                            </DialogClose>
                            {product.bestSeller ? (
                              <span className="rounded-full bg-brand px-2 py-0.5 text-[0.6rem] font-bold tracking-wide text-foreground uppercase">
                                Best seller
                              </span>
                            ) : null}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {product.description}
                          </p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">
                          {formatPrice(product.price)}
                        </span>
                        <Button
                          size="icon-sm"
                          variant={
                            addedId === product.id ? "secondary" : "default"
                          }
                          className={cn(
                            "shrink-0 rounded-full",
                            addedId === product.id && "bg-brand text-foreground"
                          )}
                          onClick={() => {
                            addItem(product)
                            setAddedId(product.id)
                          }}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          {addedId === product.id ? (
                            <Check className="size-4" />
                          ) : (
                            <Plus className="size-4" />
                          )}
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border/70 px-5 py-3 text-xs text-muted-foreground">
          <span>
            {results.length} item{results.length === 1 ? "" : "s"}
          </span>
          <span className="hidden sm:block">
            Press{" "}
            <kbd className="rounded bg-background px-1.5 py-0.5 ring-1 ring-foreground/10">
              ⌘K
            </kbd>{" "}
            anytime to search
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
