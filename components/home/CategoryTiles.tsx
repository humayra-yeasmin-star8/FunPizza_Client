"use client"

import Link from "next/link"
import { ArrowUpRight, CupSoda, Pizza, UtensilsCrossed } from "lucide-react"

import { useMenu } from "@/hooks/useMenu"
import { menuCategoryMeta, menuCategoryOrder, type MenuCategory } from "@/lib/menu"

const categoryIcons: Record<MenuCategory, typeof Pizza> = {
  pizzas: Pizza,
  drinks: CupSoda,
  sides: UtensilsCrossed,
}

export function CategoryTiles() {
  const { items, loading, error } = useMenu("all")

  return (
    <section aria-label="Shop by category" className="grid gap-4 sm:grid-cols-3">
      {menuCategoryOrder.map((category) => {
        const meta = menuCategoryMeta[category]
        const Icon = categoryIcons[category]
        const count = items.filter((item) => item.category === category).length

        return (
          <Link
            key={category}
            href={`/shop/${meta.slug}`}
            className="group flex items-center gap-4 rounded-[1.75rem] border border-amber-950/10 bg-[#FFFEF6] p-5 shadow-[0_16px_40px_-30px_rgba(120,53,15,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-28px_rgba(120,53,15,0.5)] focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:outline-none"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#FCE047] text-neutral-950">
              <Icon className="size-6" strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-bold text-neutral-950">
                {meta.label}
              </span>
              <span className="block text-sm text-stone-500">{meta.blurb}</span>
            </span>
            <span className="ml-auto flex shrink-0 items-center gap-1 text-sm font-medium text-stone-500">
              {loading || error ? "–" : count}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        )
      })}
    </section>
  )
}
