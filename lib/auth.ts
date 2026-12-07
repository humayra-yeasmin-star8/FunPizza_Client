import { betterAuth } from "better-auth";
import { getOAuthState } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string);
const db = client.db("pizzahub");

type PublicRole = "customer" | "vendor";

function toPublicRole(value: unknown): PublicRole {
    // Only customer/vendor can be self-assigned. Admin accounts are never
    // creatable through the public sign-up flow.
    return value === "vendor" ? "vendor" : "customer";
}

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    account: {
        accountLinking: {
            enabled: true,
            // Google verifies ownership of the email address, so a Google
            // sign-in may link to an existing password account with the same
            // email even though that local account is not email-verified.
            // Without this, Better Auth rejects the callback with
            // "account_not_linked" and bounces the user back to /sign-up.
            trustedProviders: ["google"],
            requireLocalEmailVerified: false,
        },
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "customer",
                input: true,
            },
        },
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    // Google sign-ups carry the selected role in the OAuth
                    // state; email sign-ups send it in the request body.
                    // The OAuth-state role must win over `user.role`: by the
                    // time this hook runs, the "customer" default has already
                    // been applied to Google users, so `user.role` is set even
                    // when the visitor picked "vendor".
                    const oauthState = await getOAuthState().catch(() => null);
                    const requestedRole =
                        (oauthState as Record<string, unknown> | null)?.role ??
                        user.role;

                    return {
                        data: {
                            ...user,
                            role: toPublicRole(requestedRole),
                        },
                    };
                },
            },
        },
    },
    database: mongodbAdapter(db, {
        client,
    }),
});