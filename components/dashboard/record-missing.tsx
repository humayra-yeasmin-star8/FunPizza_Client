import Link from "next/link"

import { Button } from "@/components/ui/button"

type RecordMissingProps = {
  title: string
  /** Where to go instead. */
  backTo: { label: string; href: string }
}

/** Shown when a record was deleted, isn't the user's, or didn't load. */
export function RecordMissing({ title, backTo }: RecordMissingProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <h1 className="text-xl font-extrabold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">
        It may have been deleted, or the server may be busy.
      </p>
      <Button
        className="h-10 rounded-full px-5"
        nativeButton={false}
        render={<Link href={backTo.href} />}
      >
        {backTo.label}
      </Button>
    </div>
  )
}
