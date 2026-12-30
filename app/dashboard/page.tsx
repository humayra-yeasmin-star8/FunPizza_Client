import { redirect } from "next/navigation"

import { roleHome } from "@/lib/roles"
import { requireUser } from "@/lib/session"

/** Sends each person to the dashboard for their role. */
export default async function DashboardPage() {
  const user = await requireUser("/dashboard")
  redirect(roleHome(user.role))
}
