import Link from "next/link"
import { Flame, Leaf, MapPin } from "lucide-react"

import { formatPrice, type Product } from "@/lib/menu-data"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { PremiumBadge } from "@/components/premium-badge"
import { ProductImage } from "@/components/product-image"

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 p-4 shadow-[0_18px_40px_-32px_rgba(36,26,16,0.55)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-deep/60 hover:shadow-[0_26px_50px_-30px_rgba(36,26,16,0.45)]">
      <div className="relative">
        <ProductImage
          product={product}
          className="aspect-[4/3] rounded-[1.35rem] text-7xl sm:text-8xl"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.featured ? (
            <PremiumBadge
              label="Featured"
              className="text-[0.6rem] tracking-wide uppercase"
            />
          ) : null}
          {product.bestSeller ? (
            <span className="rounded-full bg-foreground px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-background uppercase">
              Best seller
            </span>
          ) : null}
          {product.spicy ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-red px-2 py-1 text-[0.6rem] font-bold tracking-wide text-white uppercase">
              <Flame className="size-3" /> Spicy
            </span>
          ) : null}
        </div>
        {product.veg ? (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-[0.6rem] font-semibold tracking-wide text-foreground/70 uppercase">
            <Leaf className="size-3" /> Veg
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-base font-bold tracking-tight">
          {/* The link's ::after covers the card, so all of it is clickable. */}
          <Link
            href={`/shop/${product.id}`}
            className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        {product.location ? (
          <p className="mt-2 flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {product.location}
          </p>
        ) : null}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-extrabold tabular-nums">
            {formatPrice(product.price)}
          </span>
          <AddToCartButton
            product={product}
            className="relative z-10 h-8 px-3.5"
          />
        </div>
      </div>
    </article>
  )
}
