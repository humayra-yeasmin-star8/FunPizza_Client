export const MIN_PASSWORD = 6

export const passwordHint = `At least ${MIN_PASSWORD} characters, with an uppercase and a lowercase letter.`

/** What's wrong with a new password, or null if it's fine. */
export function passwordError(password: unknown): string | null {
  if (typeof password !== "string" || password.length < MIN_PASSWORD)
    return `Use at least ${MIN_PASSWORD} characters in your password`
  if (!/[A-Z]/.test(password)) return "Add an uppercase letter to your password"
  if (!/[a-z]/.test(password)) return "Add a lowercase letter to your password"
  return null
}
