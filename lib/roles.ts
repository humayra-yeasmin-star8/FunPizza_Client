export type Role = "customer" | "vendor" | "admin"

/** Roles people can pick for themselves. Admin is never one of them. */
export const signUpRoles = ["customer", "vendor"] as const

export type SignUpRole = (typeof signUpRoles)[number]

export function isSignUpRole(value: unknown): value is SignUpRole {
  return signUpRoles.some((role) => role === value)
}
