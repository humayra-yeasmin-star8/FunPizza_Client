import type { Metadata } from "next"

import type { AdminTransaction } from "@/lib/admin"
import { formatDate, type Page } from "@/lib/dashboard"
import { formatPrice } from "@/lib/menu-data"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"

export const metadata: Metadata = { title: "Transactions" }

const path = "/dashboard/admin/transactions"

const statusBadges = {
  paid: { tone: "good", label: "Paid" },
  pending: { tone: "waiting", label: "Pending" },
  failed: { tone: "bad", label: "Failed" },
} as const

type AdminTransactionsPageProps = { searchParams: SearchParams }

export default async function AdminTransactionsPage({
  searchParams,
}: AdminTransactionsPageProps) {
  await requireRole("admin", path)

  const params = await searchParams
  const filters = { status: single(params.status) }
  const data = await serverApi<Page<AdminTransaction>>(
    `/api/admin/transactions${toQuery({ ...filters, page: single(params.page) })}`
  )

  return (
    <DashboardPage
      title="Transactions"
      description="Vendors' subscription payments. These records are view-only and can't be edited."
    >
      <FilterBar
        action={path}
        selects={[
          {
            name: "status",
            label: "Payment status",
            value: filters.status,
            options: [
              { value: "paid", label: "Paid" },
              { value: "pending", label: "Pending" },
              { value: "failed", label: "Failed" },
            ],
          },
        ]}
      />
      <DataTable
        data={data}
        columns={["Vendor", "Plan", "Amount", "Payment status", "Date"]}
        emptyMessage="No transactions yet."
        path={path}
        filters={filters}
      >
        {(transaction) => (
          <tr key={transaction.id}>
            <td>
              <p className="font-semibold">
                {transaction.vendor?.name ?? "Deleted account"}
              </p>
              <p className="text-xs text-muted-foreground">
                {transaction.vendor?.email}
              </p>
            </td>
            <td className="capitalize">{transaction.plan}</td>
            <td className="font-semibold tabular-nums">
              {formatPrice(transaction.amount)}{" "}
              <span className="text-xs font-normal text-muted-foreground uppercase">
                {transaction.currency}
              </span>
            </td>
            <td>
              <StatusBadge {...statusBadges[transaction.status]} />
            </td>
            <td className="whitespace-nowrap">
              {formatDate(transaction.createdAt)}
            </td>
          </tr>
        )}
      </DataTable>
    </DashboardPage>
  )
}
