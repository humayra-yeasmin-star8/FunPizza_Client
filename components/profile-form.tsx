"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { authClient } from "@/lib/auth-client"
import { badPhotoMessage, isPhoto } from "@/lib/photo"
import { MAX_NAME, MAX_PHOTO_URL, readProfile } from "@/lib/profile"
import type { Role } from "@/lib/roles"
import { UserAvatar } from "@/components/user-avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const controlClass = "h-11 rounded-xl bg-background/60"

type ProfileFormProps = {
  name: string
  image: string | null
  role: Role
  businessName: string | null
}

/** Changes the signed-in user's name, photo and restaurant name. */
export function ProfileForm({
  name,
  image,
  role,
  businessName,
}: ProfileFormProps) {
  const router = useRouter()
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState("")
  const [photoUrl, setPhotoUrl] = React.useState(image ?? "")

  function fail(message: string) {
    setError(message)
    toast.error(message)
  }

  async function save(form: FormData) {
    // The same rules run again on the server, which has the final say.
    const profile = readProfile({
      name: form.get("name"),
      image: photoUrl,
      ...(role === "vendor" && { businessName: form.get("businessName") }),
    })
    if (typeof profile === "string") return fail(profile)
    if (
      profile.image &&
      profile.image !== image &&
      !(await isPhoto(profile.image))
    )
      return fail(badPhotoMessage)

    const { error } = await authClient.updateUser(profile)
    if (error) {
      return fail(
        error.status === 401
          ? "Please sign in again to save your changes"
          : (error.message ??
              "We couldn't save your profile. Please try again.")
      )
    }
    toast.success("Your profile was updated")
    router.refresh()
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true)
    setError("")
    try {
      await save(form)
    } catch {
      fail("We couldn't reach PizzaHub. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const preview = photoUrl.trim().startsWith("https://")
    ? photoUrl.trim()
    : null

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.75rem] border border-border/70 bg-card/80 p-6 sm:p-8"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={MAX_NAME}
          defaultValue={name}
          className={controlClass}
        />
      </div>

      {role === "vendor" ? (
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
            defaultValue={businessName ?? ""}
            aria-describedby="business-help"
            className={controlClass}
          />
          <p id="business-help" className="text-xs text-muted-foreground">
            Customers see this instead of your own name.
          </p>
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="photo">
          Photo URL{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <div className="flex items-center gap-4">
          <UserAvatar image={preview} role={role} className="size-16" />
          <Input
            id="photo"
            type="url"
            maxLength={MAX_PHOTO_URL}
            pattern="https://.+"
            title="A link that starts with https://"
            placeholder="https://example.com/me.jpg"
            value={photoUrl}
            onChange={(event) => setPhotoUrl(event.target.value)}
            aria-describedby="photo-help"
            className={`${controlClass} min-w-0 flex-1`}
          />
        </div>
        <p id="photo-help" className="text-xs text-muted-foreground">
          Paste a direct link to the photo, or clear the box to remove it.
        </p>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
        >
          {error}
        </p>
      ) : null}

      <Button type="submit" className="h-11 rounded-full px-6" loading={saving}>
        {saving ? "Saving…" : "Save changes"}
      </Button>
    </form>
  )
}
