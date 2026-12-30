"use client"

import * as React from "react"
import { toast } from "sonner"

import type { Product } from "@/lib/menu-data"

export type CartLine = {
  product: Product
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  addItem: (product: Product, quantity?: number) => void
  removeItem: (id: string) => void
  setQuantity: (id: string, quantity: number) => void
  clear: () => void
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const CartContext = React.createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([])
  const [isOpen, setOpen] = React.useState(false)

  const addItem = React.useCallback((product: Product, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.product.id === product.id)
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id
            ? { product, quantity: line.quantity + quantity }
            : line
        )
      }
      return [...current, { product, quantity }]
    })
    // One toast per product, so adding it again doesn't stack up copies.
    toast.success(`${product.name} added to your cart`, {
      id: `cart-${product.id}`,
      action: { label: "View cart", onClick: () => setOpen(true) },
    })
  }, [])

  const removeItem = React.useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.product.id !== id))
  }, [])

  const setQuantity = React.useCallback((id: string, quantity: number) => {
    setLines((current) => {
      if (quantity <= 0) return current.filter((line) => line.product.id !== id)
      return current.map((line) =>
        line.product.id === id ? { ...line, quantity } : line
      )
    })
  }, [])

  const clear = React.useCallback(() => setLines([]), [])

  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0
  )

  const value = React.useMemo(
    () => ({
      lines,
      count,
      subtotal,
      addItem,
      removeItem,
      setQuantity,
      clear,
      isOpen,
      setOpen,
    }),
    [lines, count, subtotal, addItem, removeItem, setQuantity, clear, isOpen]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider")
  }
  return context
}
