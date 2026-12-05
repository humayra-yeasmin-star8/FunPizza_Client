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
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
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
                    const oauthState = await getOAuthState();
                    const requestedRole =
                        user.role ??
                        (oauthState as Record<string, unknown> | null)?.role;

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