import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated PizzaHub collections for every kind of pizza night.",
}

const collections = [
  {
    title: "The Weekend Feast",
    tag: "Feeds 4",
    description:
      "Two large stone-baked pizzas, cheesy garlic bread, wings and two ice-cold drinks.",
    includes: [
      "2 large pizzas",
      "Cheesy garlic bread",
      "6 chicken wings",
      "2 drinks",
    ],
    price: 39.9,
    href: "/menu?category=best-sellers",
    emoji: "🍕",
    accent: "from-brand via-brand/70 to-brand-deep/50",
  },
  {
    title: "Meat Lovers",
    tag: "Best seller",
    description:
      "Pepperoni, BBQ chicken and spicy diavola with a side of wings. For the serious carnivore.",
    includes: [
      "Pepperoni Feast",
      "BBQ Chicken",
      "Spicy Diavola",
      "Chicken wings",
    ],
    price: 34.5,
    href: "/menu?category=meat-lovers",
    emoji: "🥓",
    accent: "from-brand-red/85 via-brand-red/45 to-brand/40",
  },
  {
    title: "Green & Fresh",
    tag: "Vegetarian",
    description:
      "Garden veggie pizza, margherita and a crisp Caesar salad. Bright, fresh and meat-free.",
    includes: [
      "Veggie Garden",
      "Margherita Classic",
      "Caesar salad",
      "Sparkling water",
    ],
    price: 32,
    href: "/menu?category=vegetarian",
    emoji: "🥗",
    accent: "from-emerald-300/80 via-brand/40 to-background",
  },
] as const

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
          Collections
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Built for sharing
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Curated boxes for date nights, game nights and everything in between.
          One click, zero decisions, maximum cheese.
        </p>
      </div>

      <div className="mt-9 grid gap-5 lg:grid-cols-3">
        {collections.map((collection) => (
          <article
            key={collection.title}
            className="group flex flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 shadow-[0_24px_50px_-38px_rgba(36,26,16,0.55)] backdrop-blur"
          >
            <div
              className={`relative flex aspect-[16/10] items-center justify-center bg-linear-to-br ${collection.accent}`}
            >
              <span className="text-7xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110">
                {collection.emoji}
              </span>
              <span className="absolute top-4 left-4 rounded-full bg-foreground px-3 py-1 text-[0.6rem] font-bold tracking-wide text-background uppercase">
                {collection.tag}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-extrabold tracking-tight">
                  {collection.title}
                </h2>
                <span className="rounded-full bg-brand/60 px-2.5 py-1 text-sm font-bold tabular-nums">
                  ${collection.price.toFixed(2)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {collection.description}
              </p>

              <ul className="mt-4 flex-1 space-y-2">
                {collection.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <span className="flex size-4 items-center justify-center rounded-full bg-brand/70">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-6 h-11 w-full gap-2 rounded-full"
                nativeButton={false}
                render={<Link href={collection.href} />}
              >
                Shop the collection
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-[2rem] bg-brand p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            Want to build your own?
          </h2>
          <p className="mt-1 text-sm text-foreground/70">
            Mix and match any pizza, drink or side from the full menu.
          </p>
        </div>
        <Button
          className="h-11 gap-2 rounded-full bg-foreground px-5 text-background hover:bg-foreground/90"
          nativeButton={false}
          render={<Link href="/menu" />}
        >
          Browse everything
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
