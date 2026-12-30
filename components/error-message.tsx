"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export type ErrorPageProps = { error: unknown; retry: () => void }

/** What every error page shows. It never shows the technical details. */
export function ErrorMessage({ error, retry }: ErrorPageProps) {
  const [pending, startTransition] = React.useTransition()

  React.useEffect(() => {
    console.error(error)
  }, [error])

  // Matches this error to the full one in the server's log.
  const digest =
    error instanceof Error && "digest" in error ? String(error.digest) : null

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
      <div role="alert">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Something went wrong
        </h1>
        <p className="mt-3 text-muted-foreground">
          Sorry, we couldn&apos;t show this page. Please try again in a moment.
        </p>
        {digest ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Error code: {digest}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          className="h-11 rounded-full px-6"
          loading={pending}
          onClick={() => startTransition(retry)}
        >
          Try again
        </Button>
        <Button
          variant="outline"
          className="h-11 rounded-full px-6"
          nativeButton={false}
          render={<Link href="/" />}
        >
          Go to the home page
        </Button>
      </div>
    </div>
  )
}
