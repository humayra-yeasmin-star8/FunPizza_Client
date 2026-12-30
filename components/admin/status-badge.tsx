import { cn } from "@/lib/utils"

const tones = {
  good: "bg-emerald-100 text-emerald-900",
  waiting: "bg-brand/60 text-foreground",
  bad: "bg-destructive/10 text-destructive",
  neutral: "bg-muted text-muted-foreground",
}

type StatusBadgeProps = { tone: keyof typeof tones; label: string }

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        tones[tone]
      )}
    >
      {label}
    </span>
  )
}
