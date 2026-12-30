"use client"

import * as React from "react"
import { toast } from "sonner"

import { products } from "@/lib/menu-data"

export type CartLine = {
  id: string
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  addItem: (id: string, quantity?: number) => void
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

  const addItem = React.useCallback((id: string, quantity = 1) => {
    const product = products.find((item) => item.id === id)
    if (!product) return
    setLines((current) => {
      const existing = current.find((line) => line.id === id)
      if (existing) {
        return current.map((line) =>
          line.id === id
            ? { ...line, quantity: line.quantity + quantity }
            : line
        )
      }
      return [...current, { id, quantity }]
    })
    // One toast per product, so adding it again doesn't stack up copies.
    toast.success(`${product.name} added to your cart`, {
      id: `cart-${id}`,
      action: { label: "View cart", onClick: () => setOpen(true) },
    })
  }, [])

  const removeItem = React.useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const setQuantity = React.useCallback((id: string, quantity: number) => {
    setLines((current) => {
      if (quantity <= 0) return current.filter((line) => line.id !== id)
      return current.map((line) =>
        line.id === id ? { ...line, quantity } : line
      )
    })
  }, [])

  const clear = React.useCallback(() => setLines([]), [])

  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce((total, line) => {
    const product = products.find((item) => item.id === line.id)
    return total + (product ? product.price * line.quantity : 0)
  }, 0)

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
