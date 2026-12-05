import { notFound } from "next/navigation"

import { MenuShowcase } from "@/components/menu/MenuShowcase"
import type { MenuCategory } from "@/lib/menu"

const categories: Record<
  string,
  { title: string; category?: MenuCategory; blurb: string }
> = {
  "all-pizzas": {
    title: "All Pizzas",
    category: "pizzas",
    blurb: "Five hand-tossed favourites, baked to order.",
  },
  "best-sellers": {
    title: "Best Sellers",
    blurb: "The demo menu favourites everyone keeps coming back for.",
  },
  drinks: {
    title: "Drinks",
    category: "drinks",
    blurb: "Five cold drinks to round off your order.",
  },
  sides: {
    title: "Sides",
    category: "sides",
    blurb: "Five sides made for sharing — or not.",
  },
}

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const entry = categories[category]

  if (!entry) {
    notFound()
  }

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
        Shop
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        {entry.title}
      </h1>
      <p className="max-w-xl text-neutral-600">{entry.blurb}</p>

      <div className="mt-8">
        <MenuShowcase category={entry.category} flat />
      </div>
    </section>
  )
}
