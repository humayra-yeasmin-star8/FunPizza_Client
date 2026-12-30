"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Loader2 } from "lucide-react"

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
]

const selectClass =
  "h-10 rounded-full border border-border bg-card/60 px-4 text-sm font-medium transition-colors outline-none hover:border-brand-deep/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

type ShopFiltersProps = {
  locations: string[]
  location: string
  sort: string
}

export function ShopFilters({ locations, location, sort }: ShopFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [pending, startTransition] = React.useTransition()

  // The filters live in the URL, so they survive a refresh and can be shared.
  function setFilter(name: string, value: string) {
    const query = new URLSearchParams(searchParams)
    if (value) query.set(name, value)
    else query.delete(name)
    startTransition(() => {
      router.replace(`/shop?${query}`, { scroll: false })
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {pending ? (
        <Loader2
          className="size-4 animate-spin text-muted-foreground"
          aria-label="Loading"
        />
      ) : null}
      <select
        aria-label="Location"
        className={selectClass}
        value={location}
        onChange={(event) => setFilter("location", event.target.value)}
      >
        <option value="">All locations</option>
        {locations.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        aria-label="Sort by"
        className={selectClass}
        value={sort}
        onChange={(event) => setFilter("sort", event.target.value)}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
