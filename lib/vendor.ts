import type { DayCount } from "@/lib/dashboard"
import type { MenuCategory, MenuItemStatus } from "@/lib/menu-data"

// The shapes the server's /api/vendor routes send back.

export type VendorOverview = {
  menuItems: number
  activeMenuItems: number
  pendingOrders: number
  acceptedOrders: number
  isPremium: boolean
  freeActiveItems: number
  ordersByDay: DayCount[]
  menuByStatus: { status: MenuItemStatus; count: number }[]
}

export type VendorMenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  /** The main photo, which is also the first of `images`. */
  image: string | null
  images: string[]
  location: string | null
  ingredients: string[]
  status: MenuItemStatus | null
  /** Approved, but off because the plan has no room. */
  pausedByPlan: boolean
  createdAt: string
  updatedAt: string
}
