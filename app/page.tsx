import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Hero } from "@/components/home/Hero"
import { MenuShowcase } from "@/components/menu/MenuShowcase"

export default function Page() {
  return (
    <>
      <Hero />

      <section
        id="menu"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] text-red-600 uppercase">
              Demo menu
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Pizzas, drinks &amp; sides
            </h2>
            <p className="mt-2 max-w-xl text-neutral-600">
              Five of each, served from the demo menu API and reused across the
              shop.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-950 underline underline-offset-4 transition-colors hover:text-red-600"
          >
            View full menu
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10">
          <MenuShowcase />
        </div>
      </section>
    </>
  )
}
