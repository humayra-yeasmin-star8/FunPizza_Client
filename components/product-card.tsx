import { Flame, Leaf } from "lucide-react"

import { formatPrice, type Product } from "@/lib/menu-data"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { cn } from "@/lib/utils"

const emoji: Record<Product["category"], string> = {
  pizzas: "🍕",
  drinks: "🥤",
  sides: "🍟",
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 p-4 shadow-[0_18px_40px_-32px_rgba(36,26,16,0.55)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-deep/60 hover:shadow-[0_26px_50px_-30px_rgba(36,26,16,0.45)]">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.35rem] bg-linear-to-br from-brand/70 via-brand/35 to-background">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.65) 0, transparent 45%), radial-gradient(circle at 80% 75%, rgba(225,29,46,0.18) 0, transparent 50%)",
          }}
        />
        <span className="relative text-7xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:text-8xl">
          {emoji[product.category]}
        </span>
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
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
        {product.veggie ? (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-[0.6rem] font-semibold tracking-wide text-foreground/70 uppercase">
            <Leaf className="size-3" /> Veg
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-base font-bold tracking-tight">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-extrabold tabular-nums">
            {formatPrice(product.price)}
          </span>
          <AddToCartButton productId={product.id} className="h-8 px-3.5" />
        </div>
      </div>
    </article>
  )
}

export function CategoryEmoji({
  category,
  className,
}: {
  category: Product["category"]
  className?: string
}) {
  return <span className={cn("text-5xl", className)}>{emoji[category]}</span>
}
