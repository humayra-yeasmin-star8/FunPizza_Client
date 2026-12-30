"use client"

import * as React from "react"
import Image from "next/image"

import type { MenuCategory, Product } from "@/lib/menu-data"
import { cn } from "@/lib/utils"

const emoji: Record<MenuCategory, string> = {
  classic: "🍕",
  vegetarian: "🥬",
  "meat-lovers": "🥓",
  specialty: "🧀",
  sides: "🍟",
  beverages: "🥤",
}

type ProductImageProps = {
  product: Pick<Product, "name" | "image" | "category">
  /** Sizes and rounds the box; the photo fills it. */
  className?: string
}

/** A product's photo, or an emoji if it has none or it fails to load. */
export function ProductImage({ product, className }: ProductImageProps) {
  const [failedImage, setFailedImage] = React.useState<string | null>(null)
  const showPhoto = product.image && product.image !== failedImage

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-brand/60",
        className
      )}
    >
      {showPhoto ? (
        <Image
          src={product.image!}
          alt={product.name}
          fill
          // Photos come from any site a vendor uses, already sized for cards.
          unoptimized
          className="object-cover"
          onError={() => setFailedImage(product.image)}
        />
      ) : (
        <span aria-hidden="true">{emoji[product.category]}</span>
      )}
    </div>
  )
}
