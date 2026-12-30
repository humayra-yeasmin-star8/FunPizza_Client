"use client"

import * as React from "react"

import type { ProductDetails } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import { ProductImage } from "@/components/product-image"

type ItemGalleryProps = {
  item: Pick<ProductDetails, "name" | "category" | "image" | "images">
}

/** An item's main photo, with small ones to switch between if it has more. */
export function ItemGallery({ item }: ItemGalleryProps) {
  const [selected, setSelected] = React.useState(0)
  const { name, category, images } = item

  return (
    <div className="space-y-3">
      <ProductImage
        product={{ name, category, image: images[selected] ?? item.image }}
        className="aspect-[4/3] w-full rounded-[2rem] text-9xl"
      />
      {images.length > 1 ? (
        <ul className="grid grid-cols-5 gap-2.5">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-pressed={index === selected}
                className={cn(
                  "w-full overflow-hidden rounded-2xl ring-offset-2 ring-offset-background transition-shadow outline-none hover:ring-2 hover:ring-brand-deep focus-visible:ring-2 focus-visible:ring-ring",
                  index === selected && "ring-2 ring-brand-red"
                )}
              >
                <ProductImage
                  product={{ name, category, image }}
                  className="aspect-[4/3] w-full text-2xl"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
