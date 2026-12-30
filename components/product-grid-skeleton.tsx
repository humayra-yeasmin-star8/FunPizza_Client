import { Skeleton } from "@/components/ui/skeleton"

/** Stands in for a grid of `ProductCard`s. */
export function ProductGridSkeleton({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className="rounded-[1.75rem] border border-border/70 bg-card/80 p-4"
    >
      <Skeleton className="aspect-[4/3] rounded-[1.25rem]" />
      <Skeleton className="mt-4 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-full" />
      <Skeleton className="mt-5 h-8 w-1/2 rounded-full" />
    </div>
  ))
}
