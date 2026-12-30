import Link from "next/link"

import { Button } from "@/components/ui/button"

export function PageNotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">
        It may have been removed, or the address has a typo.
      </p>
      <Button
        className="h-11 rounded-full px-6"
        nativeButton={false}
        render={<Link href="/shop" />}
      >
        See the menu
      </Button>
    </div>
  )
}
