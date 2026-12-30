import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { roleHome, type Role } from "@/lib/roles"

/** The signed-in user, or null. For server components only. */
export const getUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user ?? null
})

/** Sends signed-out visitors to sign in, then back to `returnTo`. */
export async function requireUser(returnTo: string) {
  const user = await getUser()
  if (!user) redirect(`/sign-in?redirect=${encodeURIComponent(returnTo)}`)
  if (user.isBlocked) redirect("/blocked")
  return user
}

/** Like `requireUser`, but sends other roles to their own dashboard. */
export async function requireRole(role: Role, returnTo: string) {
  const user = await requireUser(returnTo)
  if ((user.role ?? "customer") !== role) redirect(roleHome(user.role))
  return user
}
