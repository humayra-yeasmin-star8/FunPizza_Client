import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, Star } from "lucide-react"

import { Button } from "@/components/ui/button"

const stats = [
  { value: "30 min", label: "Average delivery" },
  { value: "4.9/5", label: "Customer rating" },
  { value: "15+", label: "Menu favourites" },
]

/**
 * The top of the home page: headline, call-to-action buttons, quick stats and
 * the logo inside a yellow circle with a few floating product tags.
 */
export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left column: copy + buttons + stats */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-deep/50 bg-card/70 px-3.5 py-1.5 text-[0.65rem] font-bold tracking-[0.16em] uppercase shadow-sm">
            <Sparkles className="size-3.5 text-brand-red" />
            Fresh out of the oven
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Pizza night,{" "}
            <span className="relative inline-block">
              {/* Yellow highlighter behind the word "sorted." */}
              <span
                className="absolute inset-x-0 bottom-1 z-0 h-4 rounded-full bg-brand sm:h-5"
                aria-hidden="true"
              />
              <span className="relative z-10">sorted.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hand-stretched dough, slow-risen for 48 hours, topped generously and
            baked fresh. Delivered hot to your door in 30 minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-12 gap-2 rounded-full px-6 text-base"
              nativeButton={false}
              render={<Link href="/shop" />}
            >
              Order now
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 gap-2 rounded-full border-foreground/15 bg-card/60 px-6 text-base hover:bg-card"
              nativeButton={false}
              render={<Link href="/shop?category=best-sellers" />}
            >
              Best sellers
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border/70 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  {stat.value}
                </dd>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column: logo badge with floating tags */}
        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px]">
          <div
            className="absolute inset-0 rounded-full bg-linear-to-br from-brand via-brand/85 to-brand-deep/70 shadow-[0_40px_80px_-40px_rgba(225,29,46,0.45)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-[8%] rounded-full border border-dashed border-foreground/15"
            aria-hidden="true"
          />
          <Image
            src="/logo.png"
            alt="PizzaHub"
            width={704}
            height={280}
            priority
            className="absolute top-1/2 left-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_24px_rgba(225,29,46,0.18)]"
          />
          <div className="absolute -top-1 left-0 flex items-center gap-2 rounded-2xl bg-card px-3 py-2 text-xs font-semibold shadow-lg ring-1 ring-foreground/5 sm:left-2">
            <span className="text-base">🍕</span> Pepperoni Feast
          </div>
          <div className="absolute right-0 bottom-6 flex items-center gap-2 rounded-2xl bg-card px-3 py-2 text-xs font-semibold shadow-lg ring-1 ring-foreground/5">
            <span className="text-base">🥤</span> Ice-cold cola
          </div>
          <div className="absolute bottom-0 left-2 flex items-center gap-2 rounded-2xl bg-foreground px-3 py-2 text-xs font-semibold text-background shadow-lg">
            <Star className="size-3.5 fill-brand text-brand" /> 4.9 · 2.4k
            reviews
          </div>
        </div>
      </div>
    </section>
  )
}
