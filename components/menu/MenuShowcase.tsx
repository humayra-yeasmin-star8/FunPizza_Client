"use client"

import Link from "next/link"
import { ArrowUpRight, RefreshCw } from "lucide-react"

import { useMenu } from "@/hooks/useMenu"
import { MenuCard } from "@/components/menu/MenuCard"
import {
  menuCategoryMeta,
  menuCategoryOrder,
  type MenuCategory,
} from "@/lib/menu"
import { cn } from "@/lib/utils"

type MenuShowcaseProps = {
  category?: MenuCategory
  query?: string
  flat?: boolean
  /** Homepage "Hot picks" mode: best sellers first, 4-up grid. */
  hotPicks?: boolean
  /** Only show items the backend flagged as best sellers. */
  bestSellersOnly?: boolean
  className?: string
}

export function MenuShowcase({
  category,
  query,
  flat = false,
  hotPicks = false,
  bestSellersOnly = false,
  className,
}: MenuShowcaseProps) {
  // Data comes from the backend (MongoDB via /api/menu, or NEXT_PUBLIC_API_URL).
  const { items, loading, error, reload } = useMenu(category ?? "all")
  const normalizedQuery = query?.trim().toLowerCase() ?? ""
  const isSingleGrid =
    hotPicks || bestSellersOnly || flat || Boolean(category) || Boolean(normalizedQuery)

  const filtered = items.filter((item) => {
    if (bestSellersOnly && !item.bestSeller) return false
    if (!normalizedQuery) return true

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.includes(normalizedQuery) ||
      item.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(normalizedQuery)
      )
    )
  })

  if (loading) {
    return <MenuSkeleton className={className} count={hotPicks ? 4 : 5} />
  }

  if (error) {
    return (
      <div
        className={cn(
          "rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700",
          className
        )}
      >
        <p>Couldn’t load the menu. {error}</p>
        <button
          type="button"
          onClick={reload}
          className="mt-3 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
        >
          <RefreshCw className="size-3.5" />
          Try again
        </button>
      </div>
    )
  }

  if (hotPicks) {
    const flagged = filtered.filter((item) => item.bestSeller)
    const picks = (flagged.length > 0 ? flagged : filtered).slice(0, 4)
    const usingFallback = flagged.length === 0

    if (picks.length === 0) {
      return <MenuEmpty className={className} />
    }

    return (
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
          className
        )}
      >
        {picks.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            fallbackBestSeller={usingFallback}
          />
        ))}
      </div>
    )
  }

  if (isSingleGrid) {
    if (filtered.length === 0) {
      return (
        <MenuEmpty
          className={className}
          message={
            normalizedQuery
              ? `No menu items match “${query}”.`
              : undefined
          }
        />
      )
    }

    return (
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
          className
        )}
      >
        {filtered.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    )
  }

  return (
    <div className={cn("space-y-14", className)}>
      {menuCategoryOrder.map((categoryKey) => {
        const meta = menuCategoryMeta[categoryKey]
        const categoryItems = items.filter(
          (item) => item.category === categoryKey
        )

        if (categoryItems.length === 0) return null

        return (
          <section key={categoryKey} aria-labelledby={`menu-${categoryKey}`}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3
                  id={`menu-${categoryKey}`}
                  className="text-2xl font-semibold tracking-tight text-neutral-950"
                >
                  {meta.label}
                </h3>
                <p className="mt-1 text-sm text-neutral-500">{meta.blurb}</p>
              </div>
              <Link
                href={`/shop/${meta.slug}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
              >
                See all {meta.label.toLowerCase()}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categoryItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function MenuEmpty({
  className,
  message = "No menu items yet. Add items to the backend’s MongoDB `menu` collection and they’ll show up here.",
}: {
  className?: string
  message?: string
}) {
  return (
    <p
      className={cn(
        "rounded-3xl border border-amber-950/10 bg-white/70 p-6 text-sm text-neutral-600",
        className
      )}
    >
      {message}
    </p>
  )
}

function MenuSkeleton({
  className,
  count = 4,
}: {
  className?: string
  count?: number
}) {
  return (
    <div
      className={cn(
        "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
      aria-label="Loading menu"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[1.75rem] border border-amber-950/10 bg-white/60 p-2 pb-4"
        >
          <div className="aspect-[4/3] animate-pulse rounded-[1.25rem] bg-amber-100" />
          <div className="space-y-2 px-3 pt-4">
            <div className="h-3 w-2/3 animate-pulse rounded-full bg-amber-100" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-amber-100" />
            <div className="h-3 w-1/3 animate-pulse rounded-full bg-amber-100" />
          </div>
        </div>
      ))}
    </div>
  )
}
