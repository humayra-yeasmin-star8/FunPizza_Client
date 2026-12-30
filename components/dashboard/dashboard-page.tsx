import * as React from "react"

type DashboardPageProps = {
  title: string
  description: string
  /** A button beside the title. */
  action?: React.ReactNode
  children: React.ReactNode
}

/** The heading and content of one dashboard page. */
export function DashboardPage({
  title,
  description,
  action,
  children,
}: DashboardPageProps) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight break-words sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {action}
      </div>
      <div className="mt-8">{children}</div>
    </>
  )
}
