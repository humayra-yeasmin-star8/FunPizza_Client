import type { DayCount } from "@/lib/dashboard"
import type { MenuCategory, MenuItemStatus } from "@/lib/menu-data"
import type { Role } from "@/lib/roles"

// The shapes the server's /api/admin routes send back.

export type AdminOverview = {
  users: number
  vendors: number
  customers: number
  menuItems: number
  pendingMenuItems: number
  transactions: number
  ordersByDay: DayCount[]
  menuByCategory: { category: MenuCategory; count: number }[]
}

export type AdminUser = {
  id: string
  name: string
  email: string
  emailVerified: boolean
  role: Role | null
  isBlocked: boolean
  businessName: string | null
  /** Null for everyone except vendors. */
  plan: "free" | "premium" | null
  createdAt: string
}

export type AdminUserDetails = AdminUser & { menuItems: number }

export type AdminMenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string | null
  location: string | null
  status: MenuItemStatus | null
  vendor: string | null
  createdAt: string
}

export type AdminTransaction = {
  id: string
  vendor: { name: string; email: string } | null
  plan: string
  amount: number
  currency: string
  status: "pending" | "paid" | "failed"
  createdAt: string
}
