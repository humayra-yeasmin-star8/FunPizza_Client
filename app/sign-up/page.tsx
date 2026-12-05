"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  Store,
  UserRound,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type AccountRole = "customer" | "vendor"

const passwordRules = [
  {
    label: "At least 6 characters",
    test: (password: string) => password.length >= 6,
  },
  {
    label: "One uppercase letter",
    test: (password: string) => /[A-Z]/.test(password),
  },
  {
    label: "One lowercase letter",
    test: (password: string) => /[a-z]/.test(password),
  },
]

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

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

export default function SignUpPage() {
  const router = useRouter()
  const [fullName, setFullName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [role, setRole] = React.useState<AccountRole>("customer")
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState<"email" | "google" | null>(null)

  const initials = getInitials(fullName)

  React.useEffect(() => {
    let active = true

    // look api - after the Google callback, read the session and route by role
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

  function validateForm() {
    if (fullName.trim().length < 2) {
      return "Please enter your full name."
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address."
    }
    const failedRule = passwordRules.find((rule) => !rule.test(password))
    if (failedRule) {
      return `Password must include: ${failedRule.label.toLowerCase()}.`
    }
    return null
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading("email")

    try {
      // look api - create the account through the Better Auth backend
      const payload = {
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        callbackURL: roleDestination(role),
        // `role` is a backend additional field; clear only customer/vendor here.
        role,
        // Email sign-ups use their initials as the avatar; Google uses the
        // profile photo returned by Google.
      } as Parameters<typeof authClient.signUp.email>[0]

      const { data, error: signUpError } = await authClient.signUp.email(payload)

      if (signUpError) {
        setError(
          getErrorMessage(signUpError) ||
            "We couldn't create your account. Please try again."
        )
        setLoading(null)
        return
      }

      const userRole =
        (data?.user as unknown as { role?: string } | undefined)?.role ?? role

      setSuccess("Account created successfully. Redirecting you now...")
      window.setTimeout(() => {
        router.push(roleDestination(userRole))
        router.refresh()
      }, 900)
    } catch (caughtError) {
      setError(getErrorMessage(caughtError))
      setLoading(null)
    }
  }

  async function handleGoogleSignUp() {
    setError(null)
    setSuccess(null)
    setLoading("google")

    try {
      // look api - backend reads `role` from getOAuthState() on the callback
      const { error: googleError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/sign-up",
        errorCallbackURL: "/sign-up",
        additionalData: { role },
      })

      if (googleError) {
        setError(
          getErrorMessage(googleError) ||
            "Google sign-up failed. Please try again."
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
      <div className="w-full max-w-xl">
        <div className="rounded-[2rem] border border-amber-950/10 bg-[#FFFDF3]/90 p-6 shadow-[0_24px_80px_-40px_rgba(120,53,15,0.35)] backdrop-blur sm:p-8">
          <div className="text-center">
            <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
              Join PizzaHub
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-neutral-600">
              Order your favourites or open your own pizza shop.
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignUp}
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
              or continue with email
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
                  htmlFor="fullName"
                  className="text-sm font-medium text-neutral-800"
                >
                  Full name
                </label>
                <Input
                  id="fullName"
                  name="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                  className="h-11 rounded-xl border-amber-950/10 bg-white px-3 text-base"
                />
              </div>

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
                    placeholder="Create a password"
                    autoComplete="new-password"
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
                <ul className="mt-2 grid gap-1 text-xs">
                  {passwordRules.map((rule) => {
                    const met = rule.test(password)

                    return (
                      <li
                        key={rule.label}
                        className={cn(
                          "flex items-center gap-1.5",
                          met ? "text-green-700" : "text-neutral-500"
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-4 place-items-center rounded-full border",
                            met
                              ? "border-green-600 bg-green-600 text-white"
                              : "border-neutral-300"
                          )}
                        >
                          {met && <Check className="size-3" />}
                        </span>
                        {rule.label}
                      </li>
                    )
                  })}
                </ul>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-neutral-800">
                  Account role
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  <label
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition-colors",
                      role === "customer"
                        ? "border-amber-500 bg-amber-50/80"
                        : "border-amber-950/10 bg-white/70 hover:bg-amber-50/50"
                    )}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="customer"
                      checked={role === "customer"}
                      onChange={() => setRole("customer")}
                      className="mt-1 size-4 accent-neutral-900"
                    />
                    <span>
                      <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-900">
                        <UserRound className="size-4" />
                        Customer
                      </span>
                      <span className="mt-0.5 block text-xs text-neutral-500">
                        Browse the menu and order pizzas.
                      </span>
                    </span>
                  </label>

                  <label
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition-colors",
                      role === "vendor"
                        ? "border-amber-500 bg-amber-50/80"
                        : "border-amber-950/10 bg-white/70 hover:bg-amber-50/50"
                    )}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="vendor"
                      checked={role === "vendor"}
                      onChange={() => setRole("vendor")}
                      className="mt-1 size-4 accent-neutral-900"
                    />
                    <span>
                      <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-900">
                        <Store className="size-4" />
                        Vendor
                      </span>
                      <span className="mt-0.5 block text-xs text-neutral-500">
                        Restaurant owner managing a shop.
                      </span>
                    </span>
                  </label>
                </div>
                <p className="text-xs text-neutral-500">
                  Admin accounts cannot be created through public registration.
                  Admin access is assigned securely by PizzaHub.
                </p>
              </fieldset>

              <Button
                type="submit"
                size="lg"
                disabled={loading !== null}
                className="h-11 w-full rounded-full bg-neutral-900 text-white hover:bg-neutral-800"
              >
                {loading === "email" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </Button>
            </form>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-neutral-950 underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </section>
  )
}
