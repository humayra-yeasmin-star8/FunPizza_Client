export const MAX_NAME = 80
export const MAX_PHOTO_URL = 2000

type ProfileUpdate = {
  name?: string
  image?: string | null
  businessName?: string | null
}

/** Text without extra spaces. Anything else becomes "". */
function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : ""
}

/**
 * Checks a change to someone's name, photo or restaurant name. Returns what's wrong as text, or
 * the cleaned values. Fields that aren't being changed are left out.
 */
export function readProfile(input: {
  name?: unknown
  image?: unknown
  businessName?: unknown
}): string | ProfileUpdate {
  const profile: ProfileUpdate = {}

  if (input.name !== undefined) {
    const name = clean(input.name)
    if (!name) return "Enter your name"
    if (name.length > MAX_NAME)
      return `Keep your name under ${MAX_NAME} characters`
    profile.name = name
  }

  if (input.image !== undefined) {
    const image = typeof input.image === "string" ? input.image.trim() : ""
    // The photo is optional, so an empty value removes it.
    if (input.image !== null && input.image !== "" && !isPhotoUrl(image))
      return "Enter a photo URL that starts with https://"
    profile.image = image || null
  }

  if (input.businessName !== undefined) {
    const businessName = clean(input.businessName)
    // Optional, so an empty value removes it.
    if (input.businessName !== null && typeof input.businessName !== "string")
      return "Enter your restaurant's name"
    if (businessName.length > MAX_NAME)
      return `Keep the restaurant's name under ${MAX_NAME} characters`
    profile.businessName = businessName || null
  }

  return profile
}

function isPhotoUrl(value: string): boolean {
  if (value.length > MAX_PHOTO_URL || !URL.canParse(value)) return false
  const url = new URL(value)
  return url.protocol === "https:" && !url.username && !url.password
}
