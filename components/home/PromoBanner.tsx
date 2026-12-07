import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function PromoBanner() {
  return (
    <section
      aria-label="Stone baked daily"
      className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(100deg,#3B0A0A_0%,#7F1D1D_34%,#DC2626_62%,#EA580C_100%)] shadow-[0_30px_70px_-35px_rgba(153,27,27,0.7)]"
    >
      <Image
        src="/fresh-from-our-oven.png"
        alt=""
        fill
        sizes="(min-width: 1280px) 1216px, 100vw"
        className="object-cover opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(59,10,10,0.82)_0%,rgba(127,29,29,0.45)_38%,rgba(234,88,12,0.12)_75%)]"
      />

      {/* The faded serif "FRESH FROM OUR OVEN" lettering is baked into
          /fresh-from-our-oven.png, so no overlay text is needed here. */}
      <div className="relative flex h-80 flex-col justify-end p-6 sm:h-96 sm:p-10 lg:h-[27rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.24em] text-white/85 uppercase">
              Stone baked daily
            </p>
            <p className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
              Real ingredients. Real fire.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE047] px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none"
          >
            See the menu
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
