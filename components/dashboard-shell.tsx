import * as React from "react"

import type { Role } from "@/lib/roles"
import { RoleIcon } from "@/components/role-icon"

type DashboardShellProps = {
  /** Shows that role's icon above the title. */
  role?: Role
  label: string
  title: string
  description: string
  children?: React.ReactNode
}

export function DashboardShell({
  role,
  label,
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {role ? (
        <span className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand">
          <RoleIcon role={role} className="size-7" />
        </span>
      ) : null}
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
