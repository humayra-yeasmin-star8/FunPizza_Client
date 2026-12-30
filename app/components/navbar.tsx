"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu as MenuIcon, Search, ShoppingBag } from "lucide-react"

import { cn } from "@/lib/utils"
import { useSession } from "@/lib/auth-client"
import { navLinks } from "@/lib/menu-data"
import { roleHome } from "@/lib/roles"
import { useCart } from "@/components/cart/cart-provider"
import { CartDialog } from "@/components/cart/cart-dialog"
import { MenuSheet } from "@/components/menu-sheet"
import { RoleIcon } from "@/components/role-icon"
import { SearchDialog } from "@/components/search-dialog"
import { SocialLinks } from "@/components/social-links"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"

/**
 * The site navigation bar.
 *
 * Layout: burger on the left, logo dead-centre, search / account / cart on the
 * right. The burger opens `MenuSheet`, the search icon opens `SearchDialog`
 * and the bag icon opens `CartDialog` (all rendered at the bottom of this file
 * so they stay mounted while the header is on screen).
 */
export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const { count, setOpen: setCartOpen } = useCart()
  const { data: session, isPending } = useSession()

  // Cmd/Ctrl + K opens the search dialog from anywhere on the page.
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Thin announcement strip above the main bar */}
      <div className="ink-panel bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-[11px] sm:h-10 sm:px-6 sm:text-xs lg:px-8">
          <SocialLinks
            className="hidden sm:flex"
            linkClassName="text-primary-foreground/70 hover:text-primary-foreground"
          />
          <p className="flex-1 text-center font-medium tracking-wide">
            Hot &amp; fresh pizza from local shops
            <span className="hidden sm:inline">
              {" "}
              · Freshly baked, every day
            </span>
          </p>
          <div className="hidden items-center gap-2 text-primary-foreground/80 sm:flex">
            <span className="size-1.5 rounded-full bg-brand" />
            Open until 11:00 PM
          </div>
        </div>
      </div>

      <div className="border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-6 lg:h-20 lg:px-8">
          {/* Left: burger (small screens) or inline nav (large screens) */}
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon-lg"
              className="rounded-full glass-pill lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon className="size-5" />
            </Button>

            <nav className="hidden items-center gap-1 rounded-full glass-pill p-1.5 lg:flex">
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-full"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <MenuIcon className="size-4" />
              </Button>
              <span
                className="mx-1 h-5 w-px bg-foreground/10"
                aria-hidden="true"
              />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors xl:px-3.5",
                    isActive(link.href)
                      ? "bg-card text-foreground shadow-sm"
                      : "text-foreground/70 hover:bg-card/60 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Centre: logo. On phones it shares the row, so nothing overlaps. */}
          <Link
            href="/"
            aria-label="PizzaHub home"
            className="shrink-0 transition-transform hover:scale-[1.03] sm:absolute sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <Image
              src="/logo.png"
              alt="PizzaHub"
              width={704}
              height={280}
              priority
              className="h-8 w-auto sm:h-10 md:h-14"
            />
          </Link>

          {/* Right: search, account, cart */}
          <div className="flex items-center gap-0.5 rounded-full glass-pill p-1.5">
            {session ? (
              <Link
                href={roleHome(session.user.role)}
                className={cn(
                  "mr-1 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors lg:flex",
                  isActive("/dashboard")
                    ? "bg-card text-foreground shadow-sm"
                    : "text-foreground/70 hover:bg-card/60 hover:text-foreground"
                )}
              >
                <RoleIcon role={session.user.role} className="size-4" />
                Dashboard
              </Link>
            ) : !isPending ? (
              <div className="mr-1 hidden items-center gap-1 lg:flex">
                <Link
                  href="/sign-in"
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-card/60 hover:text-foreground"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Sign Up
                </Link>
              </div>
            ) : null}
            <Button
              variant="ghost"
              size="icon-sm"
              className="rounded-full"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the menu"
            >
              <Search className="size-[18px]" strokeWidth={1.8} />
            </Button>
            <ThemeToggle />
            <UserMenu />
            <Button
              variant="ghost"
              size="icon-sm"
              className="relative rounded-full"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart${count > 0 ? `, ${count} items` : ""}`}
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.8} />
              {count > 0 ? (
                <span className="absolute -top-1 -right-1 flex min-w-4 items-center justify-center rounded-full bg-brand-red px-1 text-[0.6rem] leading-4 font-bold text-white">
                  {count}
                </span>
              ) : null}
            </Button>
          </div>
        </div>
      </div>

      {/* Overlays owned by the navbar */}
      <MenuSheet open={menuOpen} onOpenChange={setMenuOpen} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDialog />
    </header>
  )
}
