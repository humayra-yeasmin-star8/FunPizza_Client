import type { MenuCategory, MenuItemStatus } from "@/lib/menu-data"

// The shapes the server's /api/vendor routes send back.

export type VendorOverview = {
  menuItems: number
  activeMenuItems: number
  pendingOrders: number
  acceptedOrders: number
  isPremium: boolean
  freeActiveItems: number
}

export type VendorMenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string | null
  location: string | null
  ingredients: string[]
  status: MenuItemStatus | null
  isActive: boolean
  /** Approved, but off because the plan has no room. */
  pausedByPlan: boolean
  createdAt: string
  updatedAt: string
}
