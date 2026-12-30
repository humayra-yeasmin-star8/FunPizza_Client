import type { MenuItemStatus } from "@/lib/menu-data"
import { StatusBadge } from "@/components/dashboard/status-badge"

type ItemStatusProps = {
  item: { status: MenuItemStatus | null; isActive: boolean }
}

/** Where a menu item stands: waiting for review, rejected, on or off. */
export function ItemStatus({ item }: ItemStatusProps) {
  if (item.status === "pending")
    return <StatusBadge tone="waiting" label="Pending" />
  if (item.status === "rejected")
    return <StatusBadge tone="bad" label="Rejected" />
  if (item.status === "approved")
    return item.isActive ? (
      <StatusBadge tone="good" label="On the menu" />
    ) : (
      <StatusBadge tone="neutral" label="Turned off" />
    )
  return <StatusBadge tone="neutral" label="No status" />
}
