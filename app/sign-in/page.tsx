"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"

function getErrorMessage(error: unknown) {
  if (!error) return "Something went wrong. Please try again."
  if (typeof error === "string") return error
  if (typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message)
  }
  return "Something went wrong. Please try again."
}

function roleDestination(role?: string | null) {
  // look api - swap /shop for the vendor dashboard once that route exists
  return role?.toLowerCase() === "vendor" ? "/shop" : "/"
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a11.99 11.99 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  )
}

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState<"email" | "google" | null>(null)

  React.useEffect(() => {
    let active = true

    // look api - returning from Google lands here, then redirect by role
    authClient
      .getSession()
      .then(({ data }) => {
        if (!active || !data?.user) return
        const userRole = (data.user as unknown as { role?: string }).role
        router.replace(roleDestination(userRole))
      })
      .catch(() => {
        // A missing/unreachable auth server should not block the form.
      })

    return () => {
      active = false
    }
  }, [router])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.")
      return
    }
    if (!password) {
      setError("Please enter your password.")
      return
    }

    setLoading("email")

    try {
      // look api - credential login through the Better Auth backend
      const { data, error: signInError } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe: true,
        callbackURL: "/",
      })

      if (signInError) {
        setError(
          getErrorMessage(signInError) ||
            "We couldn't sign you in. Please try again."
        )
        setLoading(null)
        return
      }

      let userRole = (
        data?.user as unknown as { role?: string } | undefined
      )?.role

      if (!userRole) {
        // look api - read the role from the backend session after login
        const { data: session } = await authClient.getSession()
        userRole = (session?.user as unknown as { role?: string } | undefined)
          ?.role
      }

      setSuccess("Signed in successfully. Redirecting you now...")
      window.setTimeout(() => {
        router.push(roleDestination(userRole))
        router.refresh()
      }, 900)
    } catch (caughtError) {
      setError(getErrorMessage(caughtError))
      setLoading(null)
    }
  }

  async function handleGoogleSignIn() {
    setError(null)
    setSuccess(null)
    setLoading("google")

    try {
      // look api - Google login; the callback returns here and the session
      // effect above sends the user to the right page for their role
      const { error: googleError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/sign-in",
        errorCallbackURL: "/sign-in",
      })

      if (googleError) {
        setError(
          getErrorMessage(googleError) ||
            "Google sign-in failed. Please try again."
        )
        setLoading(null)
      }
    } catch (caughtError) {
      setError(getErrorMessage(caughtError))
      setLoading(null)
    }
  }

  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="rounded-[2rem] border border-amber-950/10 bg-[#FFFDF3]/90 p-6 shadow-[0_24px_80px_-40px_rgba(120,53,15,0.35)] backdrop-blur sm:p-8">
          <div className="text-center">
            <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
              Welcome back
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Sign in
            </h1>
            <p className="mt-2 text-sm text-neutral-600">
              Sign in to order, track, and manage your PizzaHub account.
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              disabled={loading !== null}
              className="h-11 w-full rounded-full border-amber-950/15 bg-white text-sm font-medium"
            >
              {loading === "google" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              Continue with Google
            </Button>

            <div className="flex items-center gap-3 text-xs text-neutral-400">
              <span className="h-px flex-1 bg-amber-950/10" />
              or sign in with email
              <span className="h-px flex-1 bg-amber-950/10" />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-700"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-800"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="h-11 rounded-xl border-amber-950/10 bg-white pr-3 pl-10 text-base"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-neutral-800"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-11 rounded-xl border-amber-950/10 bg-white pr-11 pl-10 text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-1 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-neutral-500 transition-colors hover:bg-amber-50 hover:text-neutral-900"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={loading !== null}
                className="h-11 w-full rounded-full bg-neutral-900 text-white hover:bg-neutral-800"
              >
                {loading === "email" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-semibold text-neutral-950 underline underline-offset-4"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  )
}
