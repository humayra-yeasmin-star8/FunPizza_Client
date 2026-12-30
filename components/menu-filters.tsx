"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

import type { MenuFilters as Filters } from "@/lib/menu"
import { toQuery } from "@/lib/search-params"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
]

const controlClass =
  "h-10 rounded-full border border-border bg-card/60 px-4 text-sm font-medium transition-colors outline-none hover:border-brand-deep/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

type MenuFiltersProps = {
  locations: string[]
  category: string
  filters: Required<Omit<Filters, "category">>
}

/** Search, price, location and sorting. They live in the URL. */
export function MenuFilters({
  locations,
  category,
  filters,
}: MenuFiltersProps) {
  const router = useRouter()
  const [pending, startTransition] = React.useTransition()
  const filtered = Object.values(filters).some(Boolean)

  function apply(form: HTMLFormElement) {
    const values = Object.fromEntries(
      [...new FormData(form)].map(([name, value]) => [
        name,
        String(value).trim(),
      ])
    )
    startTransition(() => {
      router.replace(`/menu${toQuery({ category, ...values })}`, {
        scroll: false,
      })
    })
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        apply(event.currentTarget)
      }}
      className="mt-4 flex flex-wrap items-center gap-2"
    >
      <Input
        type="search"
        name="search"
        aria-label="Search the menu"
        placeholder="Search name or ingredient"
        maxLength={100}
        defaultValue={filters.search}
        className={`${controlClass} w-full sm:w-60`}
      />
      <Input
        type="number"
        name="minPrice"
        aria-label="Lowest price in dollars"
        placeholder="Min $"
        min="0"
        step="0.01"
        defaultValue={filters.minPrice}
        className={`${controlClass} w-24`}
      />
      <Input
        type="number"
        name="maxPrice"
        aria-label="Highest price in dollars"
        placeholder="Max $"
        min="0"
        step="0.01"
        defaultValue={filters.maxPrice}
        className={`${controlClass} w-24`}
      />
      <select
        name="location"
        aria-label="Location"
        className={controlClass}
        value={filters.location}
        onChange={(event) => apply(event.currentTarget.form!)}
      >
        <option value="">All locations</option>
        {locations.map((location) => (
          <option key={location} value={location}>
            {location}
          </option>
        ))}
      </select>
      <select
        name="sort"
        aria-label="Sort by"
        className={controlClass}
        value={filters.sort}
        onChange={(event) => apply(event.currentTarget.form!)}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Button
        type="submit"
        className="h-10 gap-2 rounded-full px-5"
        loading={pending}
      >
        {pending ? null : <Search className="size-4" />}
        Search
      </Button>
      {filtered ? (
        <Link
          href={`/menu${toQuery({ category })}`}
          className="px-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          Clear
        </Link>
      ) : null}
    </form>
  )
}
