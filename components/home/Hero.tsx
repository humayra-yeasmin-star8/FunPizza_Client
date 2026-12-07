import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, Star } from "lucide-react"

const stats = [
  { value: "30 min", label: "Average delivery" },
  { value: "4.9/5", label: "Customer rating" },
  { value: "15+", label: "Menu favourites" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:px-8 lg:pt-24 lg:pb-24">
        {/* Left: copy */}
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-950/15 bg-white/70 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.22em] text-neutral-800 uppercase">
            <Sparkles className="size-3.5 text-red-600" />
            Fresh out of the oven
          </p>

          <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
            Pizza night,{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">sorted.</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[0.08em] h-[0.42em] bg-[#FCE047]"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-stone-600 sm:text-lg">
            Hand-stretched dough, slow-risen for 48 hours, topped generously
            and baked fresh. Delivered hot to your door in 30 minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white shadow-lg shadow-neutral-950/20 transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:outline-none"
            >
              Order now
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#hot-picks"
              className="inline-flex h-12 items-center rounded-full border border-amber-950/10 bg-white px-6 text-sm font-semibold text-neutral-900 shadow-sm transition-colors hover:bg-amber-50 focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:outline-none"
            >
              Best sellers
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-amber-950/10 pt-7">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dd className="order-1 text-xl font-extrabold text-neutral-950 sm:text-2xl">
                  {stat.value}
                </dd>
                <dt className="order-2 mt-1 text-xs text-stone-500">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: yellow circle + mascot + floating badges */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="animate-float-slow relative aspect-square rounded-full bg-[#FCE047] shadow-[0_35px_80px_-30px_rgba(234,179,8,0.55)]">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border-2 border-dashed border-neutral-950/20"
            />
            <div className="absolute inset-0 grid place-items-center px-10">
              <Image
                src="/logo.png"
                alt="PizzaHub mascot"
                width={704}
                height={280}
                priority
                className="h-auto w-full max-w-sm"
              />
            </div>
          </div>

          <div className="absolute top-6 -left-2 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg shadow-amber-950/10 sm:-left-6">
            <span aria-hidden="true" className="text-base">
              🍕
            </span>
            Pepperoni Feast
          </div>

          <div className="absolute bottom-10 -left-2 flex items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white shadow-lg sm:-left-8">
            <Star className="size-4 fill-[#FCE047] text-[#FCE047]" />
            4.9 · 2.4k reviews
          </div>

          <div className="absolute -right-2 bottom-20 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg shadow-amber-950/10 sm:-right-4">
            <span aria-hidden="true" className="text-base">
              🥤
            </span>
            Ice-cold cola
          </div>
        </div>
      </div>
    </section>
  )
}
