export const MAX_NAME = 80
export const MAX_PHOTO_URL = 2000

type ProfileUpdate = { name?: string; image?: string | null }

/**
 * Checks a change to someone's name or photo. Returns what's wrong as text, or
 * the cleaned values. Fields that aren't being changed are left out.
 */
export function readProfile(input: {
  name?: unknown
  image?: unknown
}): string | ProfileUpdate {
  const profile: ProfileUpdate = {}

  if (input.name !== undefined) {
    const name =
      typeof input.name === "string"
        ? input.name.trim().replace(/\s+/g, " ")
        : ""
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

  return profile
}

function isPhotoUrl(value: string): boolean {
  if (value.length > MAX_PHOTO_URL || !URL.canParse(value)) return false
  const url = new URL(value)
  return url.protocol === "https:" && !url.username && !url.password
}
