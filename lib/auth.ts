import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware, getOAuthState } from "better-auth/api"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

import { reconnectOnFailure } from "@/lib/mongo-reconnect"
import { MIN_PASSWORD, passwordError } from "@/lib/password"
import { readProfile } from "@/lib/profile"
import { isSignUpRole } from "@/lib/roles"

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string)
reconnectOnFailure(client)
const db = client.db("pizzahub")

const googleConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
)

/** New vendors start on the Free plan. */
function newVendor(role: unknown) {
  return role === "vendor" ? { subscriptionPlan: "free" } : {}
}

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    minPasswordLength: MIN_PASSWORD,
  },
  hooks: {
    // The sign-up form checks this too, but a request can skip the form.
    before: createAuthMiddleware(async (context) => {
      if (context.path !== "/sign-up/email") return
      const message = passwordError(context.body?.password)
      if (message) throw new APIError("BAD_REQUEST", { message })
    }),
  },
  socialProviders: googleConfigured
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
      }
    : undefined,
  database: mongodbAdapter(db, {
    client,
  }),
  user: {
    // The collection's name. The Express server reads the same one.
    modelName: "users",
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: false,
        defaultValue: "customer",
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        // Can't be set through sign-up or profile updates.
        input: false,
      },
      /** The restaurant's name, for vendors only. */
      businessName: { type: "string", required: false },
      // Only the server changes these two, after Stripe confirms a payment.
      subscriptionPlan: {
        type: ["free", "premium"],
        required: false,
        input: false,
      },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Google sign-up: use the role picked before leaving for Google.
          const googleRole = (await getOAuthState())?.role
          if (isSignUpRole(googleRole)) {
            return { data: { role: googleRole, ...newVendor(googleRole) } }
          }

          // Stops anyone from signing up as an admin.
          if (user.role !== undefined && !isSignUpRole(user.role)) {
            throw new APIError("BAD_REQUEST", {
              message: "Please choose customer or vendor",
            })
          }
          const isVendor = user.role === "vendor"
          const profile = readProfile({
            name: user.name,
            image: user.image ?? null,
            ...(isVendor && { businessName: user.businessName ?? null }),
          })
          if (typeof profile === "string") {
            throw new APIError("BAD_REQUEST", { message: profile })
          }
          return {
            data: {
              ...profile,
              ...(isVendor ? newVendor(user.role) : { businessName: null }),
            },
          }
        },
      },
      update: {
        // The role is fixed at sign-up; users can't change their own.
        before: async (data, context) => {
          if (context?.context.session?.user.isBlocked) {
            throw new APIError("FORBIDDEN", {
              message: "Your account is blocked",
            })
          }
          if ("role" in data && data.role !== undefined) {
            throw new APIError("FORBIDDEN", {
              message: "Your role can't be changed",
            })
          }
          if (
            data.businessName !== undefined &&
            context?.context.session?.user.role !== "vendor"
          ) {
            throw new APIError("FORBIDDEN", {
              message: "Only vendors have a restaurant name",
            })
          }
          const profile = readProfile(data)
          if (typeof profile === "string") {
            throw new APIError("BAD_REQUEST", { message: profile })
          }
          return { data: profile }
        },
      },
    },
  },
  plugins: [
    // Signs the tokens the server checks (GET /api/auth/token) and publishes
    // the public keys for them (GET /api/auth/jwks).
    jwt({
      // The server looks the user up by ID, so keep personal details out.
      jwt: { definePayload: () => ({}) },
      disableSettingJwtHeader: true,
    }),
  ],
})
