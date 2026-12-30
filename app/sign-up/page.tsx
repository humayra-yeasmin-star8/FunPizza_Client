import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { safeRedirect } from "@/lib/safe-redirect"
import { getUser } from "@/lib/session"
import { AuthForm } from "@/components/auth-form"

export const metadata: Metadata = {
  title: "Create account",
  description: "Create your PizzaHub account.",
}

type SignUpPageProps = {
  searchParams: Promise<{
    redirect?: string | string[]
    error?: string | string[]
  }>
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const { redirect: returnTo, error } = await searchParams
  const redirectTo = safeRedirect(returnTo)
  if (await getUser()) redirect(redirectTo)

  return (
    <div className="mx-auto flex max-w-7xl justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <AuthForm
        mode="sign-up"
        redirectTo={redirectTo}
        googleError={typeof error === "string" ? error : undefined}
        googleEnabled={Boolean(
          process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        )}
      />
    </div>
  )
}
