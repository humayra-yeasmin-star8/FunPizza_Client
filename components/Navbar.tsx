
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight,
  LogOut,
  Menu as MenuIcon,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserPlus,
  UserRound,
  X,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const shopCategories = [
  { label: "All Pizzas", href: "/shop/all-pizzas" },
  { label: "Best Sellers", href: "/shop/best-sellers" },
  { label: "Drinks", href: "/shop/drinks" },
  { label: "Sides", href: "/shop/sides" },
] as const

const navLinkClass =
  "rounded-full px-3 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-white/70 hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:outline-none"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [cartOpen, setCartOpen] = React.useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-amber-950/5 bg-[#FEFCE8]/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-2 sm:h-[4.5rem] sm:px-6 lg:px-8">

          {/* Left: menu + primary navigation */}
          <div className="flex items-center">
            <div className="hidden items-center gap-0.5 rounded-full border border-amber-950/10 bg-white/55 p-1.5 shadow-sm backdrop-blur-md md:flex">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <MenuIcon />
              </Button>

              <Link href="/" className={navLinkClass}>
                Home
              </Link>

              <ShopMenu />

              <Link href="/collections" className={navLinkClass}>
                Collections
              </Link>

              <Link href="/contact" className={navLinkClass}>
                Contact
              </Link>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-amber-950/10 bg-white/55 shadow-sm backdrop-blur-md md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </Button>
          </div>

          {/* Center: logo */}
          <Link
            href="/"
            aria-label="PizzaHub home"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:outline-none"
          >
            <Image
              src="/logo.png"
              alt="PizzaHub"
              width={704}
              height={280}
              preload
              className="h-8 w-auto sm:h-10 md:h-12"
            />
          </Link>

          {/* Right: search, account, cart */}
          <div className="flex items-center gap-0.5 rounded-full border border-amber-950/10 bg-white/55 p-1.5 shadow-sm backdrop-blur-md">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search />
            </Button>

            <AccountMenu />

            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingBag />
            </Button>
          </div>
        </div>
      </header>

      <MenuSheet open={menuOpen} onOpenChange={setMenuOpen} />
      <SearchSheet open={searchOpen} onOpenChange={setSearchOpen} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </>
  )
}

function ShopMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button type="button" className={navLinkClass}>
            Shop
          </button>
        }
      />

      <DropdownMenuContent
        align="start"
        sideOffset={12}
        className="w-52 rounded-2xl border border-amber-950/10 bg-[#FFFDF3] p-2 shadow-xl ring-0"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5 text-[10px] tracking-[0.18em] uppercase">
            Shop by category
          </DropdownMenuLabel>

          {shopCategories.map((category) => (
            <DropdownMenuItem
              key={category.href}
              render={<Link href={category.href} />}
              className="cursor-pointer rounded-xl px-3 py-2.5 text-sm font-medium focus:bg-amber-100 focus:text-neutral-950"
            >
              {category.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AccountMenu() {
  const router = useRouter()

  // Get the current authentication session.
  const { data: session, isPending } = authClient.useSession()

  const [signingOut, setSigningOut] = React.useState(false)

  const user = session?.user

  const role = (
    user as { role?: string } | undefined
  )?.role?.toLowerCase()

  const RoleIcon =
    role === "vendor"
      ? Store
      : role === "admin"
        ? ShieldCheck
        : UserRound

  const roleLabel =
    role === "vendor"
      ? "Vendor account"
      : role === "admin"
        ? "Admin account"
        : "Customer account"

  // Sign out using Better Auth.
  async function handleSignOut() {
    if (signingOut) return

    setSigningOut(true)

    try {
      const { error } = await authClient.signOut()

      if (error) {
        throw error
      }

      // Redirect to homepage after successful sign-out.
      router.replace("/")
      router.refresh()
    } catch (error) {
      console.error("Sign-out failed:", error)
      setSigningOut(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label="Account"
          />
        }
      >
        <RoleIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-60 rounded-2xl border border-amber-950/10 bg-[#FFFDF3] p-2 shadow-xl ring-0"
      >
        {isPending ? (
          <div className="px-3 py-2.5 text-sm text-neutral-500">
            Checking account...
          </div>
        ) : user ? (
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 py-1.5 text-[10px] tracking-[0.18em] uppercase">
              {roleLabel}
            </DropdownMenuLabel>

            <div className="flex items-center gap-2.5 px-3 pb-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-100 text-neutral-800 ring-1 ring-amber-950/10">
                <RoleIcon className="size-4" />
              </span>

              <div className="min-w-0">
                {user.name && (
                  <p className="truncate text-sm font-medium text-neutral-900">
                    {user.name}
                  </p>
                )}

                <p className="truncate text-xs text-neutral-500">
                  {user.email}
                </p>
              </div>
            </div>

            <DropdownMenuItem
              onClick={handleSignOut}
              disabled={signingOut}
              className="cursor-pointer rounded-xl px-3 py-2.5 text-sm font-medium focus:bg-amber-100 focus:text-neutral-950"
            >
              <LogOut />
              {signingOut ? "Signing out..." : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        ) : (
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 py-1.5 text-[10px] tracking-[0.18em] uppercase">
              My account
            </DropdownMenuLabel>

            <DropdownMenuItem
              render={<Link href="/sign-up" />}
              className="cursor-pointer rounded-xl px-3 py-2.5 text-sm font-medium focus:bg-amber-100 focus:text-neutral-950"
            >
              <UserPlus />
              Sign up
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-amber-950/10" />

            <DropdownMenuItem
              render={<Link href="/sign-in" />}
              className="cursor-pointer rounded-xl px-3 py-2.5 text-xs focus:bg-amber-100 focus:text-neutral-950"
            >
              Already have an account?{" "}
              <span className="font-semibold text-neutral-950 underline underline-offset-4">
                Sign in
              </span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function MenuSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="data-[side=left]:w-[min(92vw,25rem)] gap-0 border-r border-amber-950/10 bg-[#FFFDF3] p-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 pt-6 pb-5">
            <SheetTitle className="text-2xl font-semibold tracking-tight text-neutral-950">
              Menu
            </SheetTitle>

            <SheetClose
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-amber-950/10 bg-white"
                  aria-label="Close menu"
                />
              }
            >
              <X />
            </SheetClose>
          </div>

          <SheetDescription className="sr-only">
            Browse PizzaHub pages and shop categories.
          </SheetDescription>

          <nav className="flex flex-1 flex-col divide-y divide-amber-950/10 overflow-y-auto border-y border-amber-950/10 px-6">
            <Link
              href="/"
              onClick={() => onOpenChange(false)}
              className="py-4 text-lg font-medium text-neutral-900 transition-colors hover:text-amber-700"
            >
              Home
            </Link>

            <Accordion>
              <AccordionItem value="shop" className="border-0">
                <AccordionTrigger className="py-4 text-lg font-medium text-neutral-900 hover:no-underline [&>svg]:hidden!">
                  Shop

                  <span className="ml-auto grid size-7 place-items-center rounded-full border border-amber-950/15 text-neutral-700">
                    <Plus className="size-4 group-aria-expanded/accordion-trigger:hidden" />
                    <Minus className="hidden size-4 group-aria-expanded/accordion-trigger:block" />
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-3 [&_a]:no-underline">
                  <div className="flex flex-col gap-0.5">
                    {shopCategories.map((category) => (
                      <Link
                        key={category.href}
                        href={category.href}
                        onClick={() => onOpenChange(false)}
                        className="rounded-lg py-2.5 pl-1 text-base text-neutral-600 transition-colors hover:text-neutral-950"
                      >
                        {category.label}
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              href="/collections"
              onClick={() => onOpenChange(false)}
              className="py-4 text-lg font-medium text-neutral-900 transition-colors hover:text-amber-700"
            >
              Collections
            </Link>

            <Link
              href="/contact"
              onClick={() => onOpenChange(false)}
              className="py-4 text-lg font-medium text-neutral-900 transition-colors hover:text-amber-700"
            >
              Contact
            </Link>
          </nav>

          <div className="px-6 py-6">
            <p className="text-sm text-neutral-600">
              Free delivery on orders over $100.
            </p>

            <p className="mt-1 text-[10px] tracking-[0.24em] text-neutral-500 uppercase">
              PizzaHub
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function SearchSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [query, setQuery] = React.useState("")

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextQuery = query.trim()

    onOpenChange(false)

    router.push(
      nextQuery
        ? `/shop?q=${encodeURIComponent(nextQuery)}`
        : "/shop"
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="gap-0 border-b border-amber-950/10 bg-[#FFFDF3] p-0 data-[side=top]:rounded-b-3xl"
      >
        <div className="mx-auto w-full max-w-3xl px-4 pt-5 pb-6 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <SheetTitle className="text-xl font-semibold text-neutral-950">
              Search PizzaHub
            </SheetTitle>

            <SheetClose
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-amber-950/10 bg-white"
                  aria-label="Close search"
                />
              }
            >
              <X />
            </SheetClose>
          </div>

          <SheetDescription className="sr-only">
            Search across every pizza, drink and side on PizzaHub.
          </SheetDescription>

          <form
            onSubmit={handleSearch}
            className="mt-4 flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-500" />

              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pizzas, drinks, sides..."
                autoFocus
                className="h-12 rounded-full border-amber-950/10 bg-white pl-11 text-base shadow-sm focus-visible:ring-amber-400/40"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="h-12 rounded-full bg-neutral-900 px-5 text-white hover:bg-neutral-800"
            >
              Search
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
              Popular
            </span>

            {shopCategories.map((category) => (
              <SheetClose
                key={category.href}
                nativeButton={false}
                render={<Link href={category.href} />}
                className="rounded-full border border-amber-950/10 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-amber-50"
              >
                {category.label}
              </SheetClose>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function CartSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-[calc(100%-1.5rem)] data-[side=right]:w-[calc(100%-1.5rem)] data-[side=right]:max-w-md data-[side=right]:rounded-3xl data-[side=right]:border-amber-950/10 data-[side=right]:bg-[#FFFCF0] data-[side=right]:p-0 data-[side=right]:shadow-2xl data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 pt-6">
            <SheetTitle className="text-2xl font-semibold tracking-tight text-neutral-950">
              Your Cart
            </SheetTitle>

            <SheetClose
              render={
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white shadow-sm"
                  aria-label="Close cart"
                />
              }
            >
              <X />
            </SheetClose>
          </div>

          <SheetDescription className="sr-only">
            Items in your shopping cart.
          </SheetDescription>

          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
            <div className="relative grid size-24 place-items-center rounded-full bg-amber-100/80">
              <ShoppingBag
                className="size-11 text-neutral-800"
                strokeWidth={1.5}
              />

              <span className="absolute -right-1 -bottom-1 grid size-8 place-items-center rounded-full bg-[#FEFCE8] text-neutral-800 ring-1 ring-amber-950/10">
                <X className="size-4" />
              </span>
            </div>

            <p className="text-xl text-neutral-700">
              Your cart is empty
            </p>

            <SheetClose
              nativeButton={false}
              render={
                <Link
                  href="/shop"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-full bg-neutral-900 px-6 text-white hover:bg-neutral-800"
                  )}
                />
              }
            >
              Continue Shopping
              <ArrowUpRight className="size-4" />
            </SheetClose>
          </div>

          <div className="border-t border-amber-950/10 px-6 py-4 text-xs text-neutral-500">
            Free delivery on orders over $100.
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
