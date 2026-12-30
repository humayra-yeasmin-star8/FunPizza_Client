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
const PHOTO_TIMEOUT = 10_000

const controlClass = "h-11 rounded-xl bg-background/60"
const nativeClass =
  "w-full rounded-xl border border-input bg-background/60 px-3 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

/** Whether the address is really a photo, not a web page or a broken link. */
function isPhoto(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const photo = new Image()
    const timer = setTimeout(() => resolve(false), PHOTO_TIMEOUT)
    photo.onload = () => {
      clearTimeout(timer)
      resolve(true)
    }
    photo.onerror = () => {
      clearTimeout(timer)
      resolve(false)
    }
    photo.src = url
  })
}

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
  const [preview, setPreview] = React.useState(item?.image ?? "")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const image = String(form.get("image")).trim()
    setSaving(true)
    setError("")
    try {
      if (image !== item?.image && !(await isPhoto(image))) {
        setError(
          "That link doesn't open a photo. Right-click the photo, choose “Copy image address” and paste that."
        )
        setSaving(false)
        return
      }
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
        <Label htmlFor="image">Item image URL</Label>
        <div className="flex flex-wrap items-center gap-4">
          {preview ? (
            <ProductImage
              product={{
                name: "Item photo",
                image: preview,
                category: item?.category ?? "pizzas",
              }}
              className="aspect-[4/3] w-36 rounded-2xl text-4xl"
            />
          ) : null}
          <div className="min-w-0 flex-1 basis-56 space-y-1.5">
            <Input
              id="image"
              name="image"
              type="url"
              required
              maxLength={2000}
              pattern="https://.+"
              title="A link that starts with https://"
              placeholder="https://example.com/pizza.jpg"
              defaultValue={item?.image ?? ""}
              onChange={(event) => {
                const { value, validity } = event.target
                setPreview(validity.valid ? value.trim() : "")
              }}
              aria-describedby="image-help"
              className={controlClass}
            />
            <p id="image-help" className="text-xs text-muted-foreground">
              Paste a direct link to the photo. It must start with https://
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
