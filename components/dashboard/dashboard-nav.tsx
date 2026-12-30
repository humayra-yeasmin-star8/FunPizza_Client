"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

type DashboardNavProps = {
  label: string
  links: { label: string; href: string }[]
}

/** The links between the pages of one dashboard. */
export function DashboardNav({ label, links }: DashboardNavProps) {
  const pathname = usePathname()

  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {links.map((link) => {
        const active = pathname === link.href
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card/60 text-foreground/75 hover:border-brand-deep/60 hover:bg-card hover:text-foreground"
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
