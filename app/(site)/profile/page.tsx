import type { Metadata } from "next"

import { requireUser } from "@/lib/session"
import { DashboardShell } from "@/components/dashboard-shell"
import { DetailList } from "@/components/dashboard/detail-list"
import { ProfileForm } from "@/components/profile-form"

export const metadata: Metadata = { title: "Profile" }

export default async function ProfilePage() {
  const user = await requireUser("/profile")
  const role = user.role ?? "customer"

  return (
    <DashboardShell
      role={role}
      image={user.image}
      label="Profile"
      title={user.name}
      description="Change your name and photo. Your email and role can't be changed here."
    >
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <ProfileForm name={user.name} image={user.image ?? null} role={role} />
        <DetailList
          details={[
            { label: "Email", value: user.email },
            { label: "Role", value: role, className: "capitalize" },
            {
              label: "Member since",
              value: user.createdAt.toLocaleDateString("en-US", {
                dateStyle: "long",
              }),
            },
          ]}
        />
      </div>
    </DashboardShell>
  )
}
