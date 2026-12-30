import type { DayCount } from "@/lib/dashboard"
import type { MenuCategory } from "@/lib/menu-data"

export type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled"

export type Order = {
  id: string
  itemId: string
  itemName: string
  /** The item's current photo, or null if it was deleted. */
  image: string | null
  category: MenuCategory
  price: number
  /** The day only, as YYYY-MM-DD. */
  deliveryDate: string
  deliveryAddress: string
  message: string
  status: OrderStatus
  createdAt: string
}

/** An order you placed. */
export type PlacedOrder = Order & {
  vendor: { name: string; email: string } | null
}

/** An order a vendor received. */
export type ReceivedOrder = Order & {
  customer: { name: string; email: string } | null
}

/** How many orders you placed. */
export type OrdersOverview = {
  total: number
  pending: number
  accepted: number
  rejected: number
  cancelled: number
  ordersByDay: DayCount[]
}

export const orderStatuses = {
  pending: { tone: "waiting", label: "Pending" },
  accepted: { tone: "good", label: "Accepted" },
  rejected: { tone: "bad", label: "Rejected" },
  cancelled: { tone: "neutral", label: "Cancelled" },
} as const

export const orderStatusOptions = (
  Object.keys(orderStatuses) as OrderStatus[]
).map((value) => ({ value, label: orderStatuses[value].label }))

/** The first and last delivery dates to offer. The server checks them too. */
export function deliveryDates() {
  const dateAfter = (days: number) =>
    new Date(Date.now() + days * 24 * 60 * 60 * 1000)
      // Swedish dates are written as YYYY-MM-DD, like date inputs need.
      .toLocaleDateString("sv-SE", { timeZone: "Asia/Dhaka" })
  return { min: dateAfter(0), max: dateAfter(30) }
}
