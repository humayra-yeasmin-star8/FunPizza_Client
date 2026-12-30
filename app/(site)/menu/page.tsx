import type { Metadata } from "next"
import Link from "next/link"
import { SlidersHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { getMenu } from "@/lib/menu"
import { menuLinks } from "@/lib/menu-data"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { LinkSpinner } from "@/components/link-spinner"
import { LoadFailed } from "@/components/load-failed"
import { MenuFilters } from "@/components/menu-filters"
import { ProductCard } from "@/components/product-card"

export const metadata: Metadata = {
  title: "Browse Menu",
  description: "Browse every pizza, drink and side on the PizzaHub menu.",
}

const tabs = [
  { id: "all", label: "Everything" },
  ...menuLinks.map(({ id, label }) => ({ id, label })),
]

const descriptions = new Map([
  [
    "best-sellers",
    "The dishes our regulars keep coming back for. Tried, tested and very hard to share.",
  ],
  ["classic", "The pizzas everyone knows, on slow-risen, stone-baked dough."],
  ["vegetarian", "Meat-free pizzas, piled high with vegetables and herbs."],
  ["meat-lovers", "Pepperoni, chicken, salami and more, for a big appetite."],
  ["specialty", "Something different: gourmet cheeses and unusual toppings."],
  ["sides", "The supporting cast that honestly deserves its own show."],
  ["beverages", "Cold drinks to wash it down, and something sweet to finish."],
])

type MenuPageProps = {
  searchParams: SearchParams
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams
  const category = single(params.category)
  const active = tabs.some((tab) => tab.id === category) ? category : "all"
  const filters = {
    location: single(params.location),
    sort: single(params.sort),
    search: single(params.search),
    minPrice: single(params.minPrice),
    maxPrice: single(params.maxPrice),
  }
  const { location, search } = filters

  const menu = await getMenu({
    category: active === "all" ? "" : active,
    ...filters,
  })
  const items = menu?.items ?? []

  // Keeps the search, location, prices and sorting when switching category.
  function tabHref(id: string) {
    const category = id === "all" ? "" : id
    return `/menu${toQuery({ category, ...filters })}`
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
          {descriptions.get(active) ??
            "Pizzas, sides and drinks from local pizza shops, all in one place."}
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
              "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === tab.id
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card/60 text-foreground/75 hover:border-brand-deep/60 hover:bg-card hover:text-foreground"
            )}
          >
            {tab.label}
            <LinkSpinner />
          </Link>
        ))}
      </div>

      <MenuFilters
        // A new form when the filters change elsewhere, such as "Clear".
        key={toQuery({ ...filters, sort: "", location: "" })}
        locations={menu?.locations ?? []}
        category={active === "all" ? "" : active}
        filters={filters}
      />

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {items.length} item{items.length === 1 ? "" : "s"}
        {search ? ` for “${search}”` : ""}
        {location ? ` in ${location}` : ""} · Prices include taxes
      </p>

      {!menu ? (
        <LoadFailed className="mt-16" message="We couldn't load the menu" />
      ) : items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-[2rem] border border-dashed border-border bg-card/50 px-6 py-20 text-center">
          <span className="text-4xl">🍕</span>
          <p className="text-lg font-semibold">Nothing here yet</p>
          <p className="text-sm text-muted-foreground">
            Try another search, category, location or price.
          </p>
          <Link
            href="/menu"
            className="text-sm font-semibold underline underline-offset-4"
          >
            Clear all filters
          </Link>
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
