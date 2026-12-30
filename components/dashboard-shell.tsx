import * as React from "react"

type DashboardShellProps = {
  label: string
  title: string
  description: string
  children?: React.ReactNode
}

export function DashboardShell({
  label,
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </div>
  )
}
