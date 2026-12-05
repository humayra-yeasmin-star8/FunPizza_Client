import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { menuCategoryMeta, type MenuItem } from "@/lib/menu"

export function MenuCard({ item }: { item: MenuItem }) {
  const meta = menuCategoryMeta[item.category]
  const preview = item.ingredients.slice(0, 3).join(" · ")
  const extra = item.ingredients.length - 3

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-amber-950/10 bg-white/80 shadow-[0_18px_50px_-35px_rgba(120,53,15,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(120,53,15,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-amber-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#FEFCE8]/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-neutral-700 uppercase backdrop-blur">
          {meta.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-neutral-950 sm:text-base">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-sm font-semibold text-neutral-900">
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
          {preview}
          {extra > 0 ? ` · +${extra} more` : ""}
        </p>

        <Link
          href={`/shop?q=${encodeURIComponent(item.name)}`}
          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-red-600 transition-colors hover:text-red-700"
        >
          Order this
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </article>
  )
}
