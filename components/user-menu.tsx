"use client"

import Link from "next/link"
import { LogIn, LogOut, UserPlus, UserRound } from "lucide-react"

import { accountLinks } from "@/lib/account-links"
import { useSession } from "@/lib/auth-client"
import { RoleIcon } from "@/components/role-icon"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSignOut } from "@/components/use-sign-out"
import { UserAvatar } from "@/components/user-avatar"

export function UserMenu() {
  const { data: session, isPending } = useSession()
  const handleSignOut = useSignOut()

  const user = session?.user

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label="Account menu"
          />
        }
      >
        {user?.image ? (
          <UserAvatar image={user.image} role={user.role} className="size-6" />
        ) : user ? (
          <RoleIcon role={user.role} className="size-[18px]" />
        ) : (
          <UserRound className="size-[18px]" strokeWidth={1.8} />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64! rounded-2xl border border-border/70 bg-card p-2 shadow-xl"
      >
        {user ? (
          <>
            <div className="flex items-center gap-3 rounded-xl px-2 py-2">
              <UserAvatar image={user.image} role={user.role} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 pt-1">
                Signed in as{" "}
                <span className="capitalize">{user.role ?? "customer"}</span>
              </DropdownMenuLabel>
              {accountLinks(user.role).map((link) => (
                <DropdownMenuItem
                  key={link.href}
                  render={<Link href={link.href} />}
                  className="gap-2 rounded-xl px-2 py-2"
                >
                  {link.label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem
                variant="destructive"
                className="gap-2 rounded-xl px-2 py-2"
                onClick={handleSignOut}
              >
                <LogOut className="size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </>
        ) : (
          <>
            <div className="px-2 py-2">
              <p className="text-sm font-semibold">Welcome to PizzaHub</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {isPending
                  ? "Checking your account…"
                  : "Sign in to reorder your favourites."}
              </p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                render={<Link href="/sign-in" />}
                className="gap-2 rounded-xl px-2 py-2"
              >
                <LogIn className="size-4" />
                Sign in
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<Link href="/sign-up" />}
                className="gap-2 rounded-xl px-2 py-2"
              >
                <UserPlus className="size-4" />
                Create account
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
