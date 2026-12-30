import {
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Pizza,
  PlusCircle,
  Receipt,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react"

import type { Role } from "@/lib/roles"

export type DashboardLink = { label: string; href: string; icon: LucideIcon }

/**
 * Each role's dashboard pages, with its home page first. Pages added here also
 * show up in the account menu, mobile menu and footer.
 */
export const dashboardLinks: Record<Role, DashboardLink[]> = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    {
      label: "My orders",
      href: "/dashboard/customer/orders",
      icon: ShoppingBag,
    },
  ],
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    {
      label: "Add menu item",
      href: "/dashboard/vendor/menu/new",
      icon: PlusCircle,
    },
    { label: "My menu items", href: "/dashboard/vendor/menu", icon: Pizza },
    {
      label: "Customer orders",
      href: "/dashboard/vendor/orders",
      icon: ClipboardList,
    },
    {
      label: "My orders",
      href: "/dashboard/vendor/my-orders",
      icon: ShoppingBag,
    },
    {
      label: "Subscription",
      href: "/dashboard/vendor/plan",
      icon: CreditCard,
    },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage users", href: "/dashboard/admin/users", icon: Users },
    { label: "Manage menu items", href: "/dashboard/admin/menu", icon: Pizza },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: Receipt,
    },
  ],
}
