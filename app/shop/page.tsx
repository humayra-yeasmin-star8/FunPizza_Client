import type { Metadata } from "next"
import Link from "next/link"
import { SlidersHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { getMenu } from "@/lib/menu"
import { shopCategories } from "@/lib/menu-data"
import { ProductCard } from "@/components/product-card"
import { ShopFilters } from "@/components/shop-filters"

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse every pizza, drink and side on the PizzaHub menu.",
}

const tabs = [
  { id: "all", label: "Everything" },
  ...shopCategories.map((category) => ({
    id: category.id,
    label: category.label,
  })),
]

type ShopPageProps = {
  searchParams: Promise<{
    category?: string | string[]
    location?: string | string[]
    sort?: string | string[]
  }>
}

/** Ignores repeated values such as `?sort=a&sort=b`. */
function single(value: string | string[] | undefined) {
  return typeof value === "string" ? value : ""
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams
  const category = single(params.category)
  const active = tabs.some((tab) => tab.id === category) ? category : "all"
  const location = single(params.location)
  const sort = single(params.sort)

  const menu = await getMenu({
    category: active === "all" ? "" : active,
    location,
    sort,
  })
  const items = menu?.items ?? []

  // Keeps the chosen location and sorting when switching category.
  function tabHref(id: string) {
    const query = new URLSearchParams()
    if (id !== "all") query.set("category", id)
    if (location) query.set("location", location)
    if (sort) query.set("sort", sort)
    return query.size > 0 ? `/shop?${query}` : "/shop"
  }

  const activeLabel =
    active === "all"
      ? "Everything"
      : tabs.find((tab) => tab.id === active)?.label

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
          The menu
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {active === "all" ? "Everything we bake" : activeLabel}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {active === "best-sellers"
            ? "The dishes our regulars keep coming back for. Tried, tested and very hard to share."
            : active === "drinks"
              ? "Ice-cold bottles, fresh juice and sparkling water to cool things down."
              : active === "sides"
                ? "The supporting cast that honestly deserves its own show."
                : active === "pizzas"
                  ? "Slow-risen dough, stone-baked and topped generously. Pick your favourite."
                  : "Pizzas, drinks and sides — all in one place. Free delivery on orders over $30."}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <SlidersHorizontal className="size-3.5" />
          Filter
        </span>
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={tabHref(tab.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === tab.id
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card/60 text-foreground/75 hover:border-brand-deep/60 hover:bg-card hover:text-foreground"
            )}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>
          {items.length} item{items.length === 1 ? "" : "s"}
          {location ? ` in ${location}` : ""} · Prices include taxes
        </p>
        <ShopFilters
          locations={menu?.locations ?? []}
          location={location}
          sort={sort}
        />
      </div>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-[2rem] border border-dashed border-border bg-card/50 px-6 py-20 text-center">
          <span className="text-4xl">🍕</span>
          <p className="text-lg font-semibold">
            {menu ? "Nothing here yet" : "We couldn't load the menu"}
          </p>
          <p className="text-sm text-muted-foreground">
            {menu
              ? "Try another category or location — the oven is still hot."
              : "Please refresh the page in a moment."}
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 pb-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
