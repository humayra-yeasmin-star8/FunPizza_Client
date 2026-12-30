import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

type LoadingMessageProps = { children: string; className?: string }

/** Says what is loading, next to a spinner. */
export function LoadingMessage({ children, className }: LoadingMessageProps) {
  return (
    <p
      role="status"
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground",
        className
      )}
    >
      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      {children}
    </p>
  )
}
