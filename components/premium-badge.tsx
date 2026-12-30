import { Crown } from "lucide-react"

import { cn } from "@/lib/utils"

type PremiumBadgeProps = { label: string; className?: string }

/** Marks Premium vendors and their items. */
export function PremiumBadge({ label, className }: PremiumBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-foreground",
        className
      )}
    >
      <Crown className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}
