"use client"

import * as React from "react"
import { Upload, X } from "lucide-react"
import { toast } from "sonner"

import { apiFetch } from "@/lib/api"
import { badPhotoMessage, isPhoto } from "@/lib/photo"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const MAX_IMAGES = 5
const MAX_MEGABYTES = 4

type PhotoPickerProps = {
  images: string[]
  onChange: React.Dispatch<React.SetStateAction<string[]>>
}

/** An item's photos: uploaded from the device, or added as links. */
export function PhotoPicker({ images, onChange }: PhotoPickerProps) {
  const fileInput = React.useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = React.useState(false)
  const [checking, setChecking] = React.useState(false)
  const [link, setLink] = React.useState("")

  const room = MAX_IMAGES - images.length

  function add(image: string) {
    onChange((current) =>
      current.includes(image) || current.length >= MAX_IMAGES
        ? current
        : [...current, image]
    )
  }

  async function upload(files: File[]) {
    setUploading(true)
    try {
      for (const file of files.slice(0, room)) {
        if (file.size > MAX_MEGABYTES * 1024 * 1024) {
          toast.error(`${file.name} is over ${MAX_MEGABYTES} MB`)
          continue
        }
        const { url } = await apiFetch<{ url: string }>("/api/vendor/photos", {
          method: "POST",
          headers: { "Content-Type": file.type || "application/octet-stream" },
          body: file,
        })
        add(url)
      }
    } catch (error) {
      toast.error(
        error instanceof Error && error.name === "ApiError"
          ? error.message
          : "The photo couldn't be uploaded. Please try again."
      )
    } finally {
      setUploading(false)
    }
    if (files.length > room)
      toast.info(`You can add up to ${MAX_IMAGES} photos`)
  }

  async function addLink() {
    const image = link.trim()
    if (!image) return
    setChecking(true)
    const works = image.startsWith("https://") && (await isPhoto(image))
    setChecking(false)
    if (!works) {
      toast.error(badPhotoMessage)
      return
    }
    add(image)
    setLink("")
  }

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm leading-none font-medium">
        Item photos{" "}
        <span className="font-normal text-muted-foreground">
          (1 to {MAX_IMAGES}, the first is the main one)
        </span>
      </legend>

      {images.length > 0 ? (
        <ul className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <li key={image} className="relative">
              <ProductImage
                product={{
                  name: `Photo ${index + 1}`,
                  image,
                  category: "classic",
                }}
                className="aspect-[4/3] w-32 rounded-2xl text-4xl"
              />
              <Button
                type="button"
                size="icon-xs"
                className="absolute top-1.5 right-1.5 rounded-full"
                onClick={() =>
                  onChange((current) =>
                    current.filter((other) => other !== image)
                  )
                }
                aria-label={`Remove photo ${index + 1}`}
              >
                <X className="size-3.5" />
              </Button>
            </li>
          ))}
        </ul>
      ) : null}

      {room > 0 ? (
        <>
          <input
            ref={fileInput}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            aria-label="Choose photos"
            onChange={(event) => {
              const files = [...(event.target.files ?? [])]
              // Lets the same file be chosen again after a problem.
              event.target.value = ""
              upload(files)
            }}
          />
          <Button
            type="button"
            variant="outline"
            className="h-11 gap-2 rounded-full px-5"
            loading={uploading}
            onClick={() => fileInput.current?.click()}
          >
            {uploading ? null : <Upload className="size-4" />}
            {uploading ? "Uploading…" : "Upload photos"}
          </Button>
          <p className="text-xs text-muted-foreground">
            JPG, PNG or WebP, up to {MAX_MEGABYTES} MB each.
          </p>

          <div className="space-y-2">
            <Label htmlFor="photo-link">Or add a photo link</Label>
            <div className="flex gap-2">
              <Input
                id="photo-link"
                type="url"
                maxLength={2000}
                placeholder="https://example.com/pizza.jpg"
                value={link}
                onChange={(event) => setLink(event.target.value)}
                onKeyDown={(event) => {
                  // Enter adds the photo instead of sending the whole form.
                  if (event.key !== "Enter") return
                  event.preventDefault()
                  addLink()
                }}
                className="h-11 min-w-0 flex-1 rounded-xl bg-background/60"
              />
              <Button
                type="button"
                variant="secondary"
                className="h-11 rounded-full px-5"
                loading={checking}
                onClick={addLink}
              >
                Add
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </fieldset>
  )
}
