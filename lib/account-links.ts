import { roleHome, type Role } from "@/lib/roles"

export type AccountLink = { label: string; href: string }

export const guestLinks: AccountLink[] = [
  { label: "Sign in", href: "/sign-in" },
  { label: "Create account", href: "/sign-up" },
]

// Extra pages for one role only. Add new role pages here and they show up in
// the account menu, mobile menu and footer.
const roleLinks: Record<Role, AccountLink[]> = {
  customer: [{ label: "Checkout", href: "/checkout" }],
  vendor: [
    { label: "My orders", href: "/dashboard/vendor/my-orders" },
    { label: "Plan", href: "/dashboard/vendor/plan" },
  ],
  admin: [
    { label: "Manage users", href: "/dashboard/admin/users" },
    { label: "Manage menu items", href: "/dashboard/admin/menu" },
    { label: "Transactions", href: "/dashboard/admin/transactions" },
  ],
}

/** Links for a signed-in user, based on their role. */
export function accountLinks(role: Role | null | undefined): AccountLink[] {
  return [
    { label: "Dashboard", href: roleHome(role) },
    { label: "Profile", href: "/profile" },
    ...roleLinks[role ?? "customer"],
  ]
}
