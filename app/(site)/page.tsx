import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { connection } from "next/server"
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  CupSoda,
  Flame,
  Pizza,
  Truck,
  UtensilsCrossed,
} from "lucide-react"

import { getMenu, type Menu } from "@/lib/menu"
import { shopCategories } from "@/lib/menu-data"
import { LoadingMessage } from "@/components/loading-message"
import { ProductCard } from "@/components/product-card"
import { ProductGridSkeleton } from "@/components/product-grid-skeleton"
import { Button } from "@/components/ui/button"
import { Hero } from "@/app/components/hero"

const categoryCards = [
  {
    label: "Pizzas",
    description: "Stone baked, 48-hour dough",
    href: "/shop?category=pizzas",
    icon: Pizza,
    category: "pizzas",
  },
  {
    label: "Drinks",
    description: "Ice-cold cans & fresh juice",
    href: "/shop?category=drinks",
    icon: CupSoda,
    category: "drinks",
  },
  {
    label: "Sides",
    description: "Garlic bread, wings & more",
    href: "/shop?category=sides",
    icon: UtensilsCrossed,
    category: "sides",
  },
] as const

const highlights = [
  {
    icon: Truck,
    title: "30-minute delivery",
    text: "Hot, boxed and at your door before the cheese stops stretching.",
  },
  {
    icon: Clock,
    title: "48-hour dough",
    text: "Slow-risen for a light, airy crust with a proper crunchy base.",
  },
  {
    icon: Flame,
    title: "Stone-baked",
    text: "Baked at 400°C on stone for that blistered, smoky finish.",
  },
] as const

type MenuPartProps = { menu: Promise<Menu | null> }

/** How many items a category has. */
async function CategoryCount({
  menu,
  category,
}: MenuPartProps & { category: string }) {
  const items = (await menu)?.items ?? []
  return items.length > 0
    ? items.filter((item) => item.category === category).length
    : null
}

async function HotPicks({ menu }: MenuPartProps) {
  // Premium vendors' items come first in the menu, so they lead here too.
  const hotPicks = ((await menu)?.items ?? [])
    .filter((item) => item.featured || item.bestSeller)
    .slice(0, 4)

  if (hotPicks.length === 0) {
    return (
      <p className="mt-7 text-sm text-muted-foreground">
        Our best sellers will be back in a moment.
      </p>
    )
  }
  return (
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {hotPicks.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

function HotPicksLoading() {
  return (
    <>
      <LoadingMessage className="mt-7">Loading the menu…</LoadingMessage>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ProductGridSkeleton count={4} />
      </div>
    </>
  )
}

export default async function HomePage() {
  // Each visit needs the current menu, so don't build this page in advance.
  await connection()
  // Not awaited, so the rest of the page shows straight away.
  const menu = getMenu()

  return (
    <div className="overflow-x-hidden">
      {/* Top of the page: headline, buttons and logo badge */}
      <Hero />

      {/* Wide photo banner */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] ring-1 ring-foreground/10 sm:aspect-[16/7]">
          <Image
            src="/fresh-from-our-oven.png"
            alt="Fresh pizza, garlic bread and a cold drink"
            fill
            sizes="(min-width: 1024px) 1200px, 100vw"
            loading="eager"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
            <div className="text-white">
              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-white/70 uppercase">
                Stone baked daily
              </p>
              <p className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                Real ingredients. Real fire.
              </p>
            </div>
            <Button
              size="lg"
              className="h-11 gap-2 rounded-full bg-brand px-5 text-sm text-foreground hover:bg-brand-deep"
              nativeButton={false}
              render={<Link href="/shop" />}
            >
              See the menu
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {categoryCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group flex items-center gap-4 rounded-[1.5rem] border border-border/70 bg-card/70 p-5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-deep/60 hover:bg-card"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/60 text-foreground transition-transform group-hover:scale-105">
                <card.icon className="size-5" strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold">{card.label}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {card.description}
                </span>
              </span>
              <span className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <React.Suspense>
                  <CategoryCount menu={menu} category={card.category} />
                </React.Suspense>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured items and best sellers */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
              Crowd favourites
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Hot picks from the oven
            </h2>
          </div>
          <Button
            variant="ghost"
            className="gap-1.5 rounded-full px-3 text-sm font-semibold"
            nativeButton={false}
            render={<Link href="/shop" />}
          >
            View full menu
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <React.Suspense fallback={<HotPicksLoading />}>
          <HotPicks menu={menu} />
        </React.Suspense>
      </section>

      {/* Why PizzaHub */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-card/60 p-6 backdrop-blur sm:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand/70">
                  <item.icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-base font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call-to-action */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-brand p-7 shadow-[0_30px_60px_-40px_rgba(36,26,16,0.6)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hungry already?
            </h2>
            <p className="mt-1 max-w-md text-sm text-foreground/70 sm:text-base">
              Build your perfect pizza, add a drink and a side — free delivery
              over $30.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {shopCategories.slice(0, 3).map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="rounded-full border-foreground/15 bg-card/50 px-4 hover:bg-card"
                nativeButton={false}
                render={<Link href={category.href} />}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
