import { dashboardLinks } from "@/lib/dashboard-links"
import { roleHome, type Role } from "@/lib/roles"

export type AccountLink = { label: string; href: string }

export const guestLinks: AccountLink[] = [
  { label: "Sign in", href: "/sign-in" },
  { label: "Create account", href: "/sign-up" },
]

/** Links for a signed-in user, based on their role. */
export function accountLinks(role: Role | null | undefined): AccountLink[] {
  const home = roleHome(role)
  return [
    { label: "Dashboard", href: home },
    { label: "Profile settings", href: "/profile" },
    ...dashboardLinks[role ?? "customer"].filter((link) => link.href !== home),
    ...(role === "customer" || !role
      ? [{ label: "Checkout", href: "/checkout" }]
      : []),
  ]
}
