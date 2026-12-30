import { Pizza, ShieldCheck, Store, type LucideProps } from "lucide-react"

import type { Role } from "@/lib/roles"

const roleIcons = {
  customer: Pizza,
  vendor: Store,
  admin: ShieldCheck,
} satisfies Record<Role, React.ComponentType<LucideProps>>

type RoleIconProps = Omit<LucideProps, "role"> & {
  role: Role | null | undefined
}

/** The icon for a role, used everywhere that role is shown. */
export function RoleIcon({ role, ...props }: RoleIconProps) {
  const Icon = roleIcons[role ?? "customer"]
  return <Icon strokeWidth={1.8} aria-hidden="true" {...props} />
}
