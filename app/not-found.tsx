import type { Metadata } from "next"

import { PageNotFound } from "@/components/page-not-found"
import { SiteFrame } from "@/components/site-frame"

export const metadata: Metadata = { title: "Page not found" }

/** For addresses that don't exist. They have no layout, so it adds the frame. */
export default function NotFound() {
  return (
    <SiteFrame>
      <PageNotFound />
    </SiteFrame>
  )
}
