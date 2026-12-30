import * as React from "react"

import type { Role } from "@/lib/roles"
import { UserAvatar } from "@/components/user-avatar"

type DashboardShellProps = {
  /** Shows the photo above the title, or that role's icon without one. */
  role?: Role
  image?: string | null
  label: string
  title: string
  description: string
  children?: React.ReactNode
}

export function DashboardShell({
  role,
  image,
  label,
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {role ? (
        <UserAvatar
          image={image}
          role={role}
          className="mb-5 size-14 rounded-2xl"
        />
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
