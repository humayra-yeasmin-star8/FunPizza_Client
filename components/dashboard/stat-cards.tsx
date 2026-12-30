import Link from "next/link"

import { cn } from "@/lib/utils"

type StatCardsProps = {
  cards: { label: string; value: string | number; href: string }[]
}

/** Big numbers on a dashboard's overview. Each opens the matching page. */
export function StatCards({ cards }: StatCardsProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        cards.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
      )}
    >
      {cards.map((card) => (
        <Link
          key={card.label}
          href={card.href}
          className="rounded-[1.75rem] border border-border/70 bg-card/80 p-6 transition-colors hover:border-brand-deep/60 hover:bg-card"
        >
          <p className="text-sm text-muted-foreground">{card.label}</p>
          <p className="mt-2 text-4xl font-extrabold tracking-tight tabular-nums">
            {card.value}
          </p>
        </Link>
      ))}
    </div>
  )
}
