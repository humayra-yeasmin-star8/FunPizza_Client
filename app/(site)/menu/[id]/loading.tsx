import { LoadingMessage } from "@/components/loading-message"
import { Skeleton } from "@/components/ui/skeleton"

export default function ItemLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <LoadingMessage>Loading this item…</LoadingMessage>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Skeleton className="aspect-[4/3] rounded-[2rem]" />
        <div>
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-3 h-12 w-3/4" />
          <Skeleton className="mt-5 h-9 w-28" />
          <Skeleton className="mt-5 h-20" />
          <Skeleton className="mt-8 h-12 w-40 rounded-full" />
        </div>
      </div>
    </div>
  )
}
