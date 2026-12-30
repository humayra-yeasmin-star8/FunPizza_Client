"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Globe, Minus, Plus, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { accountLinks, guestLinks } from "@/lib/account-links"
import { useSession } from "@/lib/auth-client"
import { navLinks, shopCategories } from "@/lib/menu-data"
import { SocialLinks } from "@/components/social-links"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet"

type MenuSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MenuSheet({ open, onOpenChange }: MenuSheetProps) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const userLinks = session ? accountLinks(session.user.role) : guestLinks
  const [shopOpen, setShopOpen] = React.useState(pathname.startsWith("/shop"))

  const rowClass =
    "flex w-full items-center justify-between py-4 text-left text-2xl font-semibold tracking-tight transition-colors hover:text-brand-red"

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-[88%] gap-0 rounded-r-[2rem] border-0 bg-background/95 p-0 backdrop-blur-2xl data-[side=left]:w-[88%]"
      >
        <div className="flex shrink-0 items-center justify-between px-6 pt-7 pb-5">
          <SheetTitle className="text-3xl font-extrabold tracking-tight">
            Menu
          </SheetTitle>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full bg-card/80 ring-1 ring-foreground/5"
              />
            }
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close menu</span>
          </SheetClose>
        </div>

        <nav className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-6">
          <div className="divide-y divide-border/80 border-y border-border/80">
            <SheetClose
              nativeButton={false}
              render={<Link href="/" />}
              className={cn(rowClass, pathname === "/" && "text-brand-red")}
            >
              Home
            </SheetClose>

            <div>
              <button
                type="button"
                onClick={() => setShopOpen((value) => !value)}
                aria-expanded={shopOpen}
                className={cn(
                  rowClass,
                  pathname.startsWith("/shop") && "text-brand-red"
                )}
              >
                Shop
                <span className="flex size-8 items-center justify-center rounded-full bg-card/70 ring-1 ring-foreground/5">
                  {shopOpen ? (
                    <Minus className="size-4" />
                  ) : (
                    <Plus className="size-4" />
                  )}
                </span>
              </button>

              <div
                className={cn(
                  "grid transition-all duration-300 ease-out",
                  shopOpen
                    ? "grid-rows-[1fr] pb-4 opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <ul className="min-h-0 space-y-1 overflow-hidden">
                  {shopCategories.map((category) => (
                    <li key={category.id}>
                      <SheetClose
                        nativeButton={false}
                        render={<Link href={category.href} />}
                        className="group flex items-center gap-3 rounded-xl px-3 py-2 text-base font-medium text-foreground/80 transition-colors hover:bg-card/70 hover:text-foreground"
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full bg-foreground/25 transition-colors group-hover:bg-brand-red",
                            pathname === "/shop" &&
                              category.id === "pizzas" &&
                              "bg-brand-red"
                          )}
                        />
                        {category.label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {navLinks
              .filter((link) => link.label !== "Home" && link.label !== "Shop")
              .map((link) => (
                <SheetClose
                  key={link.href}
                  nativeButton={false}
                  render={<Link href={link.href} />}
                  className={cn(
                    rowClass,
                    pathname.startsWith(link.href) && "text-brand-red"
                  )}
                >
                  {link.label}
                </SheetClose>
              ))}
          </div>

          <p className="mt-6 text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
            Your account
          </p>
          <ul className="mt-2 -ml-3 space-y-1">
            {userLinks.map((link) => (
              <li key={link.href}>
                <SheetClose
                  nativeButton={false}
                  render={<Link href={link.href} />}
                  className={cn(
                    "block rounded-xl px-3 py-2 text-base font-medium text-foreground/80 transition-colors hover:bg-card/70 hover:text-foreground",
                    pathname === link.href && "text-brand-red"
                  )}
                >
                  {link.label}
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 px-6 pt-6 pb-6">
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Hot, fresh and at your door in 30 minutes. Free delivery on orders
            over $30.
          </p>
          <Separator className="bg-border/80" />
          <div className="flex flex-wrap items-center gap-4 pt-4 text-sm text-muted-foreground">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Globe className="size-4" />
              English
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <span className="text-xs font-semibold tracking-wide">USD</span>$
              · United States
            </button>
          </div>
          <SocialLinks
            className="pt-3"
            linkClassName="text-muted-foreground hover:bg-card/70 hover:text-foreground"
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
