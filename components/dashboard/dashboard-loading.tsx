"use client"

import { usePathname } from "next/navigation"

import { LoadingMessage } from "@/components/loading-message"
import { Skeleton } from "@/components/ui/skeleton"

const panel = "rounded-[1.75rem] border border-border/70 bg-card/80"

function Cards() {
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4].map((card) => (
        <div key={card} className={`${panel} p-6`}>
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="mt-3 h-9 w-16" />
        </div>
      ))}
    </div>
  )
}

function List() {
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-2">
        <Skeleton className="h-10 w-60 rounded-full" />
        <Skeleton className="h-10 w-32 rounded-full" />
      </div>
      <div className={`mt-4 divide-y divide-border/60 ${panel}`}>
        {[1, 2, 3, 4, 5, 6].map((row) => (
          <div key={row} className="flex items-center gap-4 px-6 py-4">
            <Skeleton className="h-5 flex-1" />
            <Skeleton className="h-5 w-16" />
            <Skeleton className="hidden h-5 w-24 sm:block" />
          </div>
        ))}
      </div>
    </>
  )
}

function Details() {
  return (
    <div className={`mt-4 max-w-3xl space-y-5 p-6 sm:p-8 ${panel}`}>
      {[1, 2, 3, 4].map((row) => (
        <div key={row}>
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-2 h-10" />
        </div>
      ))}
    </div>
  )
}

/** Stands in for a dashboard page while it loads, in roughly its shape. */
export function DashboardLoading() {
  // For example ["dashboard", "vendor", "menu", "<item id>"].
  const parts = usePathname().split("/").filter(Boolean)

  let message = "Loading the details…"
  let content = <Details />
  if (parts.length <= 2) {
    message = "Loading your dashboard…"
    content = <Cards />
  } else if (parts.length === 3 && parts[2] !== "plan") {
    message = "Loading the list…"
    content = <List />
  }

  return (
    <>
      <Skeleton className="h-10 w-64 max-w-full" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <LoadingMessage className="mt-8">{message}</LoadingMessage>
      {content}
    </>
  )
}
