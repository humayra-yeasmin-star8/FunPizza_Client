import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { BottomBanner } from "@/components/home/BottomBanner"
import { CategoryTiles } from "@/components/home/CategoryTiles"
import { FeaturesStrip } from "@/components/home/FeaturesStrip"
import { Hero } from "@/components/home/Hero"
import { PromoBanner } from "@/components/home/PromoBanner"
import { MenuShowcase } from "@/components/menu/MenuShowcase"

export default function Page() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 sm:px-6 sm:space-y-20 lg:px-8">
        <PromoBanner />

        <CategoryTiles />

        <section id="hot-picks" aria-labelledby="hot-picks-heading" className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[0.24em] text-stone-500 uppercase">
                Crowd favourites
              </p>
              <h2
                id="hot-picks-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl"
              >
                Hot picks from the oven
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600"
            >
              View full menu
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8">
            <MenuShowcase hotPicks />
          </div>
        </section>

        <FeaturesStrip />

        <BottomBanner />
      </div>
    </>
  )
}
