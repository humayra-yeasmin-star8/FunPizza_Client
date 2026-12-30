"use client"

import { ErrorMessage, type ErrorPageProps } from "@/components/error-message"
import { SiteFrame } from "@/components/site-frame"

/** For errors in a layout, which has no frame left to show. */
export default function LayoutError(props: ErrorPageProps) {
  return (
    <SiteFrame>
      <ErrorMessage {...props} />
    </SiteFrame>
  )
}
