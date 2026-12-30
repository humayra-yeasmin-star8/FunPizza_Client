import type { Metadata } from "next"

import { requireUser } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"

export const metadata: Metadata = { title: "Profile" }

export default async function ProfilePage() {
  const user = await requireUser("/profile")
  const role = user.role ?? "customer"

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Role", value: role, className: "capitalize" },
    {
      label: "Member since",
      value: user.createdAt.toLocaleDateString("en-US", { dateStyle: "long" }),
    },
  ]

  return (
    <DashboardShell
      role={role}
      label="Profile"
      title={user.name}
      description="Your PizzaHub account details."
    >
      <dl className="max-w-xl divide-y divide-border/80 rounded-[1.75rem] border border-border/70 bg-card/80 px-6 sm:px-8">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-sm"
          >
            <dt className="text-muted-foreground">{detail.label}</dt>
            <dd className={`font-semibold break-all ${detail.className ?? ""}`}>
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>
    </DashboardShell>
  )
}
