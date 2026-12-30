import Link from "next/link"

import { Button } from "@/components/ui/button"

/** Shown when a vendor's item was deleted, isn't theirs, or didn't load. */
export function ItemMissing() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <h1 className="text-xl font-extrabold tracking-tight">
        We couldn&apos;t open this item
      </h1>
      <p className="text-sm text-muted-foreground">
        It may have been deleted, or the server may be busy.
      </p>
      <Button
        className="h-10 rounded-full px-5"
        nativeButton={false}
        render={<Link href="/dashboard/vendor/menu" />}
      >
        My menu items
      </Button>
    </div>
  )
}
