"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Flame, Leaf, Plus } from "lucide-react"

import type { MenuItem } from "@/lib/menu"
import { cn } from "@/lib/utils"

/**
 * Centered 3D-style fallback shown when the backend has no (usable) image
 * for an item — pizza slice for pizzas, soda cup for drinks, red snack box
 * for sides like Garlic Bread.
 */
function fallbackEmoji(item: MenuItem): string {
  const name = item.name.toLowerCase()

  if (
    name.includes("cola") ||
    name.includes("soda") ||
    name.includes("drink") ||
    name.includes("lemonade") ||
    name.includes("tea") ||
    name.includes("juice") ||
    name.includes("latte") ||
    name.includes("coffee")
  ) {
    return "🥤"
  }

  if (name.includes("garlic bread")) {
    return "🍟"
  }

  if (item.category === "drinks") return "🥤"
  if (item.category === "sides") return "🍟"
  return "🍕"
}

export function MenuCard({
  item,
  fallbackBestSeller = false,
}: {
  item: MenuItem
  /** Show the BEST SELLER badge even when the backend didn't flag this item. */
  fallbackBestSeller?: boolean
}) {
  const [imageFailed, setImageFailed] = React.useState(false)
  const showImage = Boolean(item.image) && !imageFailed
  const bestSeller = item.bestSeller ?? fallbackBestSeller
  const description =
    item.description ||
    item.ingredients.slice(0, 3).join(", ") ||
    undefined

  return (
    <article className="group flex flex-col rounded-[1.75rem] border border-amber-950/10 bg-[#FFFEF6] p-2 pb-4 shadow-[0_18px_45px_-32px_rgba(120,53,15,0.5)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-28px_rgba(120,53,15,0.5)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[linear-gradient(140deg,#FCE047_0%,#FEF3C7_52%,#FDE8D0_100%)]">
        {showImage ? (
          <Image
            src={item.image as string}
            alt={item.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            onError={() => setImageFailed(true)}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center" aria-hidden="true">
            <span
              className={cn(
                "animate-float-slow text-[6.5rem] leading-none select-none sm:text-[7.5rem]",
                "drop-shadow-[0_22px_18px_rgba(146,64,14,0.35)]"
              )}
            >
              {fallbackEmoji(item)}
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {bestSeller && (
            <span className="rounded-full bg-neutral-950 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-white uppercase">
              Best seller
            </span>
          )}
          {item.spicy && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-white uppercase">
              <Flame className="size-3" />
              Spicy
            </span>
          )}
        </div>

        {item.veg && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-neutral-800 uppercase backdrop-blur">
            <Leaf className="size-3" />
            Veg
          </span>
        )}

        {!showImage && <span className="sr-only">{item.name}</span>}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-4">
        <h3 className="text-lg leading-snug font-bold text-neutral-950">
          {item.name}
        </h3>
        {description && (
          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-snug text-stone-500">
            {description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between gap-2 pt-1">
          <span className="text-lg font-extrabold text-neutral-950">
            ${item.price.toFixed(2)}
          </span>
          <Link
            href={`/shop?q=${encodeURIComponent(item.name)}`}
            className="inline-flex items-center gap-1 rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:outline-none"
          >
            <Plus className="size-4" />
            Add
          </Link>
        </div>
      </div>
    </article>
  )
}
