import { cn } from "@/lib/utils"

/** A grey block that stands in for content while it loads. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-xl bg-foreground/10 motion-reduce:animate-none",
        className
      )}
    />
  )
}
