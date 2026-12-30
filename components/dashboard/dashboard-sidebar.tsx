"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut, Menu as MenuIcon, Store, UserRound } from "lucide-react"

import { dashboardLinks } from "@/lib/dashboard-links"
import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"
import { RoleIcon } from "@/components/role-icon"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useSignOut } from "@/components/use-sign-out"

type DashboardSidebarProps = { role: Role; name: string; email: string }

const rowClass =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
const idleClass =
  "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"

function Logo() {
  return (
    <Link href="/" aria-label="PizzaHub home">
      <Image
        src="/logo.png"
        alt="PizzaHub"
        width={704}
        height={280}
        priority
        className="h-10 w-auto"
      />
    </Link>
  )
}

type SidebarContentProps = DashboardSidebarProps & {
  /** Called when a link is chosen, so the mobile menu can close. */
  onNavigate?: () => void
}

function SidebarContent({
  role,
  name,
  email,
  onNavigate,
}: SidebarContentProps) {
  const pathname = usePathname()
  const handleSignOut = useSignOut()

  const links = dashboardLinks[role]
  // The closest match, so an item's own page highlights "My menu items".
  const current = links
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]

  return (
    <>
      <div className="flex items-center gap-3 px-5 pb-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand">
          <RoleIcon role={role} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </div>
      </div>

      <nav
        aria-label="Dashboard"
        className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3"
      >
        {links.map((link) => {
          const active = link === current
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                rowClass,
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : idleClass
              )}
            >
              <link.icon className="size-[18px]" aria-hidden="true" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="space-y-1 border-t border-sidebar-border p-3">
        <Link
          href="/shop"
          onClick={onNavigate}
          className={cn(rowClass, idleClass)}
        >
          <Store className="size-[18px]" aria-hidden="true" />
          Back to the shop
        </Link>
        <Link
          href="/profile"
          onClick={onNavigate}
          className={cn(rowClass, idleClass)}
        >
          <UserRound className="size-[18px]" aria-hidden="true" />
          Profile
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className={cn(rowClass, idleClass)}
        >
          <LogOut className="size-[18px]" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </>
  )
}

/** The dashboard's sidebar. On small screens it's a top bar with a menu. */
export function DashboardSidebar(props: DashboardSidebarProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="px-5 py-6">
          <Logo />
        </div>
        <SidebarContent {...props} />
      </aside>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-sidebar-border bg-sidebar px-4 py-3 lg:hidden">
        <Logo />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                className="h-10 gap-2 rounded-full px-4"
              />
            }
          >
            <MenuIcon className="size-5" />
            Menu
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 gap-0 bg-sidebar p-0 text-sidebar-foreground"
          >
            <SheetTitle className="px-5 pt-6 pb-5 text-lg font-extrabold tracking-tight">
              Dashboard
            </SheetTitle>
            <SidebarContent {...props} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>
    </>
  )
}
