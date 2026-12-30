"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type LoadFailedProps = { message: string; className?: string }

/** Shown in place of data that didn't load, with a button to try again. */
export function LoadFailed({ message, className }: LoadFailedProps) {
  const router = useRouter()
  const [pending, startTransition] = React.useTransition()

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center",
        className
      )}
    >
      <div role="alert">
        <p className="font-semibold">{message}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Our server may be busy. Please try again in a moment.
        </p>
      </div>
      <Button
        className="h-10 rounded-full px-5"
        loading={pending}
        onClick={() => startTransition(() => router.refresh())}
      >
        Try again
      </Button>
    </div>
  )
}
