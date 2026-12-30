"use client"

import * as React from "react"
import { Check, Plus } from "lucide-react"

import type { Product } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"

export function AddToCartButton({
  product,
  label = "Add",
  className,
  size = "sm",
}: {
  product: Product
  label?: string
  className?: string
  size?: "sm" | "default"
}) {
  const { addItem } = useCart()
  const [added, setAdded] = React.useState(false)

  React.useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 1400)
    return () => window.clearTimeout(timer)
  }, [added])

  return (
    <Button
      size={size}
      className={cn(
        "gap-1.5 rounded-full",
        added && "bg-brand text-foreground hover:bg-brand",
        className
      )}
      onClick={() => {
        addItem(product)
        setAdded(true)
      }}
    >
      {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      {added ? "Added" : label}
    </Button>
  )
}
