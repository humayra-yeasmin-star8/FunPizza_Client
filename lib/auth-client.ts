import { createAuthClient } from "better-auth/react"
// No baseURL: the auth route handler lives in this same Next app, so calls
// stay same-origin whatever port the dev server runs on. (Pinning
// NEXT_PUBLIC_BETTER_AUTH_URL to a fixed port broke sign-in whenever the
// page was served from a different port than the env var.)
export const authClient = createAuthClient()
export const { signIn, signUp,signOut, useSession } = authClient;