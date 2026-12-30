import type { Metadata } from "next"

import type { AdminUser } from "@/lib/admin"
import { formatDate, type Page } from "@/lib/dashboard"
import { single, toQuery, type SearchParams } from "@/lib/search-params"
import { serverApi } from "@/lib/server-api"
import { requireRole } from "@/lib/session"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { DataTable } from "@/components/dashboard/data-table"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { UserActions } from "@/components/admin/user-actions"

export const metadata: Metadata = { title: "Manage users" }

const path = "/dashboard/admin/users"

type AdminUsersPageProps = { searchParams: SearchParams }

export default async function AdminUsersPage({
  searchParams,
}: AdminUsersPageProps) {
  await requireRole("admin", path)

  const params = await searchParams
  const filters = { search: single(params.search), role: single(params.role) }
  const data = await serverApi<Page<AdminUser>>(
    `/api/admin/users${toQuery({ ...filters, page: single(params.page) })}`
  )

  return (
    <DashboardPage
      title="Manage users"
      description="Find any customer or vendor, see their details, and block accounts that break the rules."
    >
      <FilterBar
        action={path}
        search={{ value: filters.search, placeholder: "Search name or email" }}
        selects={[
          {
            name: "role",
            label: "Role",
            value: filters.role,
            options: [
              { value: "customer", label: "Customers" },
              { value: "vendor", label: "Vendors" },
              { value: "admin", label: "Admins" },
            ],
          },
        ]}
      />
      <DataTable
        data={data}
        columns={["Name", "Email", "Role", "Status", "Joined", ""]}
        emptyMessage="No users match your search."
        path={path}
        filters={filters}
      >
        {(user) => (
          <tr key={user.id}>
            <td>
              <p className="font-semibold">{user.name}</p>
              {user.businessName ? (
                <p className="text-xs text-muted-foreground">
                  {user.businessName}
                </p>
              ) : null}
            </td>
            <td>{user.email}</td>
            <td className="capitalize">{user.role ?? "None"}</td>
            <td>
              <StatusBadge
                tone={user.isBlocked ? "bad" : "good"}
                label={user.isBlocked ? "Blocked" : "Active"}
              />
            </td>
            <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
            <td>
              <UserActions user={user} />
            </td>
          </tr>
        )}
      </DataTable>
    </DashboardPage>
  )
}
