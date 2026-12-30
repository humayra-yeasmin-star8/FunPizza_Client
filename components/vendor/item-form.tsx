"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { apiFetch } from "@/lib/api"
import { categoryOptions } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import type { VendorMenuItem } from "@/lib/vendor"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const listPath = "/dashboard/vendor/menu"
const photoTypes = ["image/jpeg", "image/png", "image/webp"]
const MAX_PHOTO_BYTES = 5 * 1024 * 1024

const controlClass = "h-11 rounded-xl bg-background/60"
const nativeClass =
  "w-full rounded-xl border border-input bg-background/60 px-3 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

type ItemFormProps = {
  /** The item to edit. Leave out to add a new one. */
  item?: VendorMenuItem
  /** Locations already in use, offered as suggestions. */
  locations: string[]
}

export function ItemForm({ item, locations }: ItemFormProps) {
  const router = useRouter()
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState("")
  const [photo, setPhoto] = React.useState<File | null>(null)
  const [preview, setPreview] = React.useState<string | null>(null)
  // Remembered, so trying again doesn't upload the same photo twice.
  const uploaded = React.useRef<{ file: File; url: string } | null>(null)

  React.useEffect(() => {
    if (!preview) return
    return () => URL.revokeObjectURL(preview)
  }, [preview])

  function choosePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    const problem = !file
      ? ""
      : !photoTypes.includes(file.type)
        ? "Choose a JPG, PNG or WebP photo"
        : file.size > MAX_PHOTO_BYTES
          ? "Choose a photo smaller than 5 MB"
          : ""
    if (problem) event.target.value = ""

    const chosen = problem ? null : file
    setError(problem)
    setPhoto(chosen)
    setPreview(chosen ? URL.createObjectURL(chosen) : null)
  }

  async function uploadPhoto(file: File) {
    if (uploaded.current?.file !== file) {
      const { url } = await apiFetch<{ url: string }>("/api/vendor/photos", {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      uploaded.current = { file, url }
    }
    return uploaded.current.url
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true)
    setError("")
    try {
      const image = photo ? await uploadPhoto(photo) : undefined
      const result = await apiFetch<{ message: string }>(
        item ? `/api/vendor/menu/${item.id}` : "/api/vendor/menu",
        {
          method: item ? "PUT" : "POST",
          body: JSON.stringify({
            name: form.get("name"),
            category: form.get("category"),
            description: form.get("description"),
            price: Number(form.get("price")),
            location: form.get("location"),
            ingredients: String(form.get("ingredients")).split(","),
            image,
          }),
        }
      )
      toast.success(result.message)
      router.push(listPath)
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error && error.name === "ApiError"
          ? error.message
          : "We couldn't reach the server. Please try again."
      setError(message)
      toast.error(message)
      setSaving(false)
    }
  }

  const image = preview ?? item?.image

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-[1.75rem] border border-border/70 bg-card/80 p-6 sm:p-8"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Item name</Label>
        <Input
          id="name"
          name="name"
          required
          maxLength={80}
          defaultValue={item?.name}
          className={controlClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            name="category"
            required
            defaultValue={item?.category ?? ""}
            className={cn(nativeClass, "h-11")}
          >
            <option value="" disabled>
              Choose a category
            </option>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price ($)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            required
            min="0.01"
            max="1000"
            step="0.01"
            inputMode="decimal"
            defaultValue={item?.price}
            className={controlClass}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          required
          maxLength={500}
          rows={3}
          defaultValue={item?.description}
          className={cn(nativeClass, "resize-none py-3")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          name="location"
          required
          maxLength={60}
          list="locations"
          placeholder="Area or city, such as Gulshan"
          defaultValue={item?.location ?? ""}
          className={controlClass}
        />
        <datalist id="locations">
          {locations.map((location) => (
            <option key={location} value={location} />
          ))}
        </datalist>
      </div>

      <div className="space-y-2">
        <Label htmlFor="ingredients">
          Ingredients{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="ingredients"
          name="ingredients"
          placeholder="Tomato, mozzarella, basil"
          defaultValue={item?.ingredients.join(", ")}
          className={controlClass}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="photo">Item image</Label>
        <div className="flex flex-wrap items-center gap-4">
          {image ? (
            <ProductImage
              product={{
                name: "Item photo",
                image,
                category: item?.category ?? "pizzas",
              }}
              className="aspect-[4/3] w-36 rounded-2xl text-4xl"
            />
          ) : null}
          <div className="min-w-0 flex-1 basis-56 space-y-1.5">
            <input
              id="photo"
              type="file"
              accept={photoTypes.join(",")}
              required={!item?.image}
              onChange={choosePhoto}
              aria-describedby="photo-help"
              className={cn(
                nativeClass,
                "py-2.5 file:mr-3 file:rounded-full file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-sm file:font-medium"
              )}
            />
            <p id="photo-help" className="text-xs text-muted-foreground">
              JPG, PNG or WebP, up to 5 MB.
              {item?.image ? " Leave empty to keep the current photo." : ""}
            </p>
          </div>
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          type="submit"
          className="h-11 rounded-full px-6"
          disabled={saving}
        >
          {saving ? "Saving…" : "Send for approval"}
        </Button>
        <Button
          variant="outline"
          className="h-11 rounded-full px-6"
          nativeButton={false}
          render={<Link href={listPath} />}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
