import * as React from "react"

import { Footer } from "@/app/components/footer"
import { Navbar } from "@/app/components/navbar"

/** The navbar and footer around every page outside the dashboard. */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mb-20 min-h-[60svh]">{children}</main>
      <Footer />
    </>
  )
}
