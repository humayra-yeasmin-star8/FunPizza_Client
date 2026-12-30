import Link from "next/link"
import { Flame, Leaf, MapPin, Store } from "lucide-react"

import { categoryLabels, formatPrice, type Product } from "@/lib/menu-data"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { PremiumBadge } from "@/components/premium-badge"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 p-4 shadow-[0_18px_40px_-32px_rgba(36,26,16,0.55)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-deep/60 hover:shadow-[0_26px_50px_-30px_rgba(36,26,16,0.45)]">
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
        <p className="text-[0.65rem] font-bold tracking-[0.12em] text-muted-foreground uppercase">
          {categoryLabels[product.category]}
        </p>
        <h3 className="mt-1 text-base font-bold tracking-tight">
          {/* The link's ::after covers the card, so all of it is clickable. */}
          <Link
            href={`/menu/${product.id}`}
            className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
          {product.vendor ? (
            <li className="flex items-center gap-1">
              <Store className="size-3.5" aria-hidden="true" />
              {product.vendor.name}
            </li>
          ) : null}
          {product.location ? (
            <li className="flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {product.location}
            </li>
          ) : null}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-extrabold tabular-nums">
            {formatPrice(product.price)}
          </span>
          <AddToCartButton
            product={product}
            className="relative z-10 h-8 px-3.5"
          />
        </div>
        <Button
          variant="outline"
          className="relative z-10 mt-3 h-10 w-full rounded-full"
          nativeButton={false}
          render={<Link href={`/menu/${product.id}`} />}
          aria-label={`View details of ${product.name}`}
        >
          View details
        </Button>
      </div>
    </article>
  )
}
