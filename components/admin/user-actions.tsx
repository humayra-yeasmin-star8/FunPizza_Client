"use client"

import * as React from "react"

import type { AdminUser, AdminUserDetails } from "@/lib/admin"
import { formatDate } from "@/lib/dashboard"
import { apiFetch } from "@/lib/api"
import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

export function UserActions({ user }: { user: AdminUser }) {
  const { run, pending } = useApiAction()
  const [open, setOpen] = React.useState(false)
  const [menuItems, setMenuItems] = React.useState<string>("Loading…")

  function showDetails() {
    setOpen(true)
    apiFetch<AdminUserDetails>(`/api/admin/users/${user.id}`)
      .then((details) => setMenuItems(String(details.menuItems)))
      .catch(() => setMenuItems("Couldn't load"))
  }

  const details = [
    { label: "Email", value: user.email },
    { label: "Email verified", value: user.emailVerified ? "Yes" : "No" },
    { label: "Role", value: user.role ?? "None" },
    { label: "Status", value: user.isBlocked ? "Blocked" : "Active" },
    { label: "Joined", value: formatDate(user.createdAt) },
    { label: "Menu items submitted", value: menuItems },
    { label: "User ID", value: user.id },
  ]

  return (
    <div className="flex justify-end gap-2">
      <Button
        variant="outline"
        size="sm"
        className="rounded-full px-3"
        onClick={showDetails}
        aria-label={`View details for ${user.name}`}
      >
        Details
      </Button>
      {user.role !== "admin" ? (
        <Button
          variant={user.isBlocked ? "secondary" : "destructive"}
          size="sm"
          className="rounded-full px-3"
          disabled={pending}
          onClick={() =>
            run(`/api/admin/users/${user.id}`, "PATCH", {
              isBlocked: !user.isBlocked,
            })
          }
          aria-label={`${user.isBlocked ? "Unblock" : "Block"} ${user.name}`}
        >
          {user.isBlocked ? "Unblock" : "Block"}
        </Button>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-[1.75rem] p-6 sm:max-w-md">
          <DialogTitle className="text-xl font-extrabold tracking-tight">
            {user.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Account details
          </DialogDescription>
          <dl className="divide-y divide-border/80">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5"
              >
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="font-semibold break-all">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
    </div>
  )
}
