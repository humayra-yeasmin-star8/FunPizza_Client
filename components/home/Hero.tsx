import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock3, Flame, Star, Truck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const stats = [
  { icon: Clock3, value: "30 min", label: "Average delivery" },
  { icon: Truck, value: "Free $30+", label: "Delivery fee" },
  { icon: Star, value: "4.9/5", label: "2k+ happy orders" },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-amber-950/10">
      <Image
        src="/fresh-from-our-oven.png"
        alt="Fresh pizza, garlic bread and a cold drink"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#FEFCE8]/92 sm:bg-transparent sm:bg-linear-to-r sm:from-[#FEFCE8] sm:via-[#FEFCE8]/90 sm:to-[#FEFCE8]/10" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50/80 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-red-600 uppercase">
            <Flame className="size-3.5" />
            Fresh from our oven
          </p>

          <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
            Hot, fresh &amp; at your door in{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">30 minutes</span>
              <span className="absolute inset-x-0 bottom-1.5 h-3 -rotate-1 rounded-full bg-yellow-300/80 sm:h-4" />
            </span>
            .
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg">
            Hand-tossed dough, real mozzarella and generous toppings, baked to
            order and delivered hot. Free delivery on orders over $30.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-red-600 px-6 text-white shadow-lg shadow-red-600/20 hover:bg-red-700"
              )}
            >
              Order now
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-amber-950/15 bg-white/80 px-6 text-neutral-900 hover:bg-white"
              )}
            >
              Explore menu
            </Link>
          </div>

          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-amber-950/10 bg-white/70 px-3 py-3 backdrop-blur-sm"
              >
                <Icon className="size-4 text-red-600" />
                <dt className="mt-2 text-sm font-semibold text-neutral-950">
                  {value}
                </dt>
                <dd className="text-[11px] text-neutral-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
