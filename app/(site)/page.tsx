import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { connection } from "next/server"
import {
  ArrowRight,
  ArrowUpRight,
  Beef,
  ChefHat,
  ClipboardCheck,
  CupSoda,
  LayoutList,
  Leaf,
  MapPin,
  Pizza,
  ShieldCheck,
  Store,
  Truck,
  UtensilsCrossed,
} from "lucide-react"

import { getMenu, type Menu } from "@/lib/menu"
import { categoryLabels, menuLinks, type MenuCategory } from "@/lib/menu-data"
import { LoadingMessage } from "@/components/loading-message"
import { ProductCard } from "@/components/product-card"
import { ProductGridSkeleton } from "@/components/product-grid-skeleton"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Hero } from "@/app/components/hero"

const categoryCards: {
  category: MenuCategory
  description: string
  icon: typeof Pizza
}[] = [
  {
    category: "classic",
    description: "Margherita, pepperoni and friends",
    icon: Pizza,
  },
  {
    category: "vegetarian",
    description: "Meat-free and full of flavour",
    icon: Leaf,
  },
  {
    category: "meat-lovers",
    description: "Chicken, salami and more",
    icon: Beef,
  },
  {
    category: "specialty",
    description: "Gourmet cheeses and toppings",
    icon: ChefHat,
  },
  {
    category: "sides",
    description: "Garlic bread, wings and fries",
    icon: UtensilsCrossed,
  },
  {
    category: "beverages",
    description: "Cold drinks and sweet things",
    icon: CupSoda,
  },
]

const reasons = [
  {
    icon: Store,
    title: "Local pizza shops",
    text: "Every item comes from a restaurant near you, with its name and area on the card.",
  },
  {
    icon: ShieldCheck,
    title: "Checked menus",
    text: "Our team reviews each item before it goes on the menu, so you know what you're ordering.",
  },
  {
    icon: ClipboardCheck,
    title: "Orders you can follow",
    text: "See when the restaurant accepts your order, and cancel any time before that.",
  },
] as const

const steps = [
  {
    icon: LayoutList,
    title: "Browse the menu",
    text: "Search by name, category, area or price.",
  },
  {
    icon: Pizza,
    title: "Pick your pizza",
    text: "Look at the photos, ingredients and restaurant.",
  },
  {
    icon: MapPin,
    title: "Say where and when",
    text: "Add your address, a delivery date and any special requests.",
  },
  {
    icon: Truck,
    title: "Enjoy",
    text: "The restaurant accepts your order and brings it over.",
  },
] as const

/** At least this many items show on the home page, if the menu has them. */
const FEATURED_ITEMS = 6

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

async function FeaturedItems({ menu }: MenuPartProps) {
  // Already sorted: Premium vendors' items first, then best sellers.
  const items = ((await menu)?.items ?? []).slice(0, FEATURED_ITEMS)

  if (items.length === 0) {
    return (
      <p className="mt-7 text-sm text-muted-foreground">
        Our menu will be back in a moment.
      </p>
    )
  }
  return (
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((product, index) => (
        <Reveal key={product.id} delay={(index % 3) * 0.08}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}

function FeaturedLoading() {
  return (
    <>
      <LoadingMessage className="mt-7">Loading the menu…</LoadingMessage>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ProductGridSkeleton count={FEATURED_ITEMS} />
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
              render={<Link href="/menu" />}
            >
              See the menu
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <SectionHeading label="Find your favourite" title="Pizza Categories" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((card, index) => (
            <Reveal key={card.category} delay={(index % 3) * 0.08}>
              <Link
                href={`/menu?category=${card.category}`}
                className="group flex h-full items-center gap-4 rounded-[1.5rem] border border-border/70 bg-card/70 p-5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-deep/60 hover:bg-card"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/60 text-foreground transition-transform group-hover:scale-105">
                  <card.icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold">
                    {categoryLabels[card.category]}
                  </span>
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured items and best sellers */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            label="Fresh from the oven"
            title="Featured Menu Items"
          />
          <Button
            variant="ghost"
            className="gap-1.5 rounded-full px-3 text-sm font-semibold"
            nativeButton={false}
            render={<Link href="/menu" />}
          >
            View full menu
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <React.Suspense fallback={<FeaturedLoading />}>
          <FeaturedItems menu={menu} />
        </React.Suspense>
      </section>

      {/* The benefits */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <SectionHeading label="The benefits" title="Why Choose PizzaHub?" />
        <Reveal className="mt-7 rounded-[2rem] border border-border/70 bg-card/60 p-6 backdrop-blur sm:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            {reasons.map((item) => (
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
        </Reveal>
      </section>

      {/* Ordering, step by step */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <SectionHeading label="Four easy steps" title="How PizzaHub Works" />
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal
                delay={index * 0.08}
                className="h-full rounded-[1.75rem] border border-border/70 bg-card/80 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand/70">
                    <step.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span
                    className="text-3xl font-extrabold text-muted-foreground/40"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing call-to-action */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-brand p-7 shadow-[0_30px_60px_-40px_rgba(36,26,16,0.6)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Hungry already?
            </h2>
            <p className="mt-1 max-w-md text-sm text-foreground/70 sm:text-base">
              Pick a pizza, add a side and a drink, and we&apos;ll get it to
              your door.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {menuLinks.slice(0, 3).map((category) => (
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
