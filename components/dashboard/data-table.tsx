import * as React from "react"
import Link from "next/link"

import type { Page } from "@/lib/dashboard"
import { toQuery } from "@/lib/search-params"
import { LinkSpinner } from "@/components/link-spinner"
import { LoadFailed } from "@/components/load-failed"
import { Button } from "@/components/ui/button"

type DataTableProps<T> = {
  /** Null when the server couldn't be reached. */
  data: Page<T> | null
  columns: string[]
  emptyMessage: string
  /** The page's address and filters, used for the previous/next links. */
  path: string
  filters: Record<string, string>
  children: (item: T) => React.ReactNode
}

/** A list with column headings, page links, and empty and error messages. */
export function DataTable<T>({
  data,
  columns,
  emptyMessage,
  path,
  filters,
  children,
}: DataTableProps<T>) {
  if (!data) {
    return <LoadFailed className="mt-4" message="We couldn't load this list" />
  }
  if (data.items.length === 0) {
    return (
      <p className="mt-4 rounded-[1.75rem] border border-dashed border-border bg-card/50 px-6 py-16 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    )
  }

  const pageLink = (page: number) =>
    `${path}${toQuery({ ...filters, page: String(page) })}`

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-[1.75rem] border border-border/70 bg-card/80">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border/80 text-xs text-muted-foreground">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4 py-3 font-semibold whitespace-nowrap first:pl-6 last:pr-6"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 [&_td]:px-4 [&_td]:py-3 [&_td:first-child]:pl-6 [&_td:last-child]:pr-6">
            {data.items.map(children)}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>
          {data.total} in total
          {data.pages > 1 ? ` · Page ${data.page} of ${data.pages}` : ""}
        </p>
        {data.pages > 1 ? (
          <div className="flex gap-2">
            {data.page > 1 ? (
              <Button
                variant="outline"
                className="rounded-full px-4"
                nativeButton={false}
                render={<Link href={pageLink(data.page - 1)} />}
              >
                Previous
                <LinkSpinner />
              </Button>
            ) : null}
            {data.page < data.pages ? (
              <Button
                variant="outline"
                className="rounded-full px-4"
                nativeButton={false}
                render={<Link href={pageLink(data.page + 1)} />}
              >
                Next
                <LinkSpinner />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  )
}
