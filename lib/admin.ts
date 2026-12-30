import type { MenuCategory } from "@/lib/menu-data"
import type { Role } from "@/lib/roles"

// The shapes the server's /api/admin routes send back.

export type Page<T> = {
  items: T[]
  total: number
  page: number
  pages: number
}

export type AdminOverview = {
  users: number
  vendors: number
  customers: number
  menuItems: number
  pendingMenuItems: number
  transactions: number
}

export type AdminUser = {
  id: string
  name: string
  email: string
  emailVerified: boolean
  role: Role | null
  isBlocked: boolean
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
  status: "pending" | "approved" | "rejected" | null
  isActive: boolean
  vendor: string | null
  createdAt: string
}

export type AdminTransaction = {
  id: string
  vendor: { name: string; email: string } | null
  plan: string
  amount: number
  status: "pending" | "paid" | "failed"
  createdAt: string
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", { dateStyle: "medium" })
}
