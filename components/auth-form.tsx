"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { toast } from "sonner"

import { signIn, signUp } from "@/lib/auth-client"
import { MIN_PASSWORD, passwordError, passwordHint } from "@/lib/password"
import { badPhotoMessage, isPhoto } from "@/lib/photo"
import { MAX_NAME, MAX_PHOTO_URL } from "@/lib/profile"
import type { SignUpRole } from "@/lib/roles"
import { RoleIcon } from "@/components/role-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

type AuthFormProps = {
  mode: "sign-in" | "sign-up"
  /** Where to go afterwards. Must already be checked by `safeRedirect`. */
  redirectTo: string
  googleEnabled?: boolean
  /** The error code Google sign-in came back with, if it failed. */
  googleError?: string
}

const roleOptions = [
  { value: "customer", label: "Customer", hint: "Order pizza" },
  { value: "vendor", label: "Vendor", hint: "Sell pizza" },
] as const

const googleErrors = new Map([
  ["access_denied", "Google sign-in was cancelled."],
  [
    "account_not_linked",
    "This email already has a password. Please sign in with your email and password.",
  ],
])

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.27a12 12 0 0 0 0 10.76l4.01-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.98 11.98 0 0 0 1.27 6.62l4.01 3.09C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  )
}

export function AuthForm({
  mode,
  redirectTo,
  googleEnabled = false,
  googleError,
}: AuthFormProps) {
  const isSignUp = mode === "sign-up"
  const otherPage = isSignUp ? "/sign-in" : "/sign-up"
  const router = useRouter()
  const [pending, setPending] = React.useState(false)
  const [openingGoogle, setOpeningGoogle] = React.useState(false)
  const [role, setRole] = React.useState<SignUpRole>("customer")
  const [error, setError] = React.useState<string | null>(
    googleError
      ? (googleErrors.get(googleError) ??
          "Google sign-in didn't work. Please try again.")
      : null
  )

  function fail(message: string) {
    setError(message)
    toast.error(message)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")
    const name = String(formData.get("name") ?? "")
    const image = String(formData.get("photo") ?? "").trim()
    const businessName = String(formData.get("businessName") ?? "").trim()

    const badPassword = isSignUp ? passwordError(password) : null
    if (badPassword) {
      fail(badPassword)
      return
    }

    setPending(true)
    try {
      if (image && !(await isPhoto(image))) {
        fail(badPhotoMessage)
        return
      }
      const result = isSignUp
        ? await signUp.email({
            email,
            password,
            name,
            role,
            ...(image && { image }),
            ...(businessName && { businessName }),
          })
        : await signIn.email({ email, password })

      if (result.error) {
        fail(result.error.message ?? "Something went wrong. Try again.")
        return
      }

      const userName = result.data.user.name
      toast.success(
        isSignUp
          ? `Welcome to PizzaHub, ${userName}!`
          : `Welcome back, ${userName}!`
      )
      router.push(redirectTo)
      router.refresh()
    } catch {
      fail("We couldn't reach the server. Please try again in a moment.")
    } finally {
      setPending(false)
    }
  }

  async function handleGoogle() {
    setError(null)
    setOpeningGoogle(true)
    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: redirectTo,
        // Come back to this page, not Better Auth's own error page.
        errorCallbackURL: `${isSignUp ? "/sign-up" : "/sign-in"}?redirect=${encodeURIComponent(redirectTo)}`,
        additionalData: isSignUp ? { role } : undefined,
      })
      // Without an error, the browser is already on its way to Google.
      if (!result.error) return
    } catch {
      // The message below covers this too.
    }
    toast.error("Google sign-in is not available right now")
    setOpeningGoogle(false)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[2rem] border border-border/70 bg-card/85 p-7 shadow-[0_30px_60px_-45px_rgba(36,26,16,0.6)] backdrop-blur sm:p-9">
        <Link href="/" className="inline-flex" aria-label="PizzaHub home">
          <Image
            src="/logo.png"
            alt="PizzaHub"
            width={704}
            height={280}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {isSignUp
            ? "Save your favourites, reorder in seconds and track every delivery."
            : "Sign in to reorder your favourites and track your delivery."}
        </p>

        {isSignUp ? (
          <fieldset className="mt-6 space-y-2">
            <legend className="text-sm leading-none font-medium">
              I want to join as a
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {roleOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-background/60 p-3 transition-colors has-checked:border-brand-deep has-checked:bg-brand/40 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                >
                  <input
                    type="radio"
                    name="role"
                    value={option.value}
                    checked={role === option.value}
                    onChange={() => setRole(option.value)}
                    className="sr-only"
                  />
                  <RoleIcon role={option.value} className="size-5" />
                  <span>
                    <span className="block text-sm font-semibold">
                      {option.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {option.hint}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {googleEnabled ? (
          <>
            <Button
              type="button"
              variant="outline"
              className="mt-6 h-11 w-full gap-2 rounded-full bg-background/60 text-sm"
              loading={openingGoogle}
              onClick={handleGoogle}
            >
              {openingGoogle ? null : <GoogleIcon />}
              Continue with Google
            </Button>

            <div className="my-5 flex items-center gap-3">
              <Separator className="flex-1 bg-border/80" />
              <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                or
              </span>
              <Separator className="flex-1 bg-border/80" />
            </div>
          </>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className={googleEnabled ? "space-y-4" : "mt-6 space-y-4"}
        >
          {isSignUp ? (
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={MAX_NAME}
                placeholder="Alex Morgan"
                className="h-11 rounded-xl bg-background/60"
              />
            </div>
          ) : null}

          {isSignUp && role === "vendor" ? (
            <div className="space-y-2">
              <Label htmlFor="businessName">
                Restaurant name{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Input
                id="businessName"
                name="businessName"
                autoComplete="organization"
                maxLength={MAX_NAME}
                placeholder="Mario's Pizza"
                className="h-11 rounded-xl bg-background/60"
              />
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="h-11 rounded-xl bg-background/60"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              required
              minLength={isSignUp ? MIN_PASSWORD : undefined}
              aria-describedby={isSignUp ? "password-help" : undefined}
              className="h-11 rounded-xl bg-background/60"
            />
            {isSignUp ? (
              <p id="password-help" className="text-xs text-muted-foreground">
                {passwordHint}
              </p>
            ) : null}
          </div>

          {isSignUp ? (
            <div className="space-y-2">
              <Label htmlFor="photo">
                Profile photo URL{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Input
                id="photo"
                name="photo"
                type="url"
                maxLength={MAX_PHOTO_URL}
                pattern="https://.+"
                title="A link that starts with https://"
                placeholder="https://example.com/me.jpg"
                className="h-11 rounded-xl bg-background/60"
              />
            </div>
          ) : null}

          {error ? (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            size="lg"
            loading={pending}
            className="h-12 w-full gap-2 rounded-full text-base"
          >
            {isSignUp ? "Create account" : "Sign in"}
            {!pending ? <ArrowRight className="size-4" /> : null}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isSignUp ? "Already have an account?" : "New to PizzaHub?"}{" "}
          <Link
            href={`${otherPage}?redirect=${encodeURIComponent(redirectTo)}`}
            className="font-semibold text-foreground underline decoration-brand-deep decoration-2 underline-offset-4 hover:text-brand-red"
          >
            {isSignUp ? "Sign in" : "Create one"}
          </Link>
        </p>
      </div>

      <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        By continuing you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  )
}
