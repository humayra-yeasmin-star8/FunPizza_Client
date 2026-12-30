import * as React from "react"

import { getUser } from "@/lib/session"
import { Footer } from "@/app/components/footer"
import { Navbar } from "@/app/components/navbar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

/**
 * The navbar, sidebar and footer around every dashboard page. Each page checks
 * the role itself, because layouts don't run again when moving between pages.
 */
export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getUser()
  // The page sends signed-out and blocked visitors to the right place.
  if (!user || user.isBlocked) return children

  return (
    <>
      <Navbar />
      <div className="lg:flex">
        <DashboardSidebar
          role={user.role ?? "customer"}
          name={user.name}
          email={user.email}
          image={user.image ?? null}
        />
        <main className="mx-auto min-h-[60svh] w-full max-w-7xl min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
      <Footer />
    </>
  )
}
