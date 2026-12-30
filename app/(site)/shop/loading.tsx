import { LoadingMessage } from "@/components/loading-message"
import { ProductGridSkeleton } from "@/components/product-grid-skeleton"
import { Skeleton } from "@/components/ui/skeleton"

export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="mt-3 h-12 w-96 max-w-full" />
      <Skeleton className="mt-4 h-5 w-full max-w-xl" />
      <div className="mt-8 flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((tab) => (
          <Skeleton key={tab} className="h-10 w-24 rounded-full" />
        ))}
      </div>
      <LoadingMessage className="mt-6">Loading the menu…</LoadingMessage>
      <div className="mt-6 grid gap-4 pb-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  )
}
