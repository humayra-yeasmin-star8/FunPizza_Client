"use client"

import { useFormStatus } from "react-dom"

import { Button } from "@/components/ui/button"

/** Submits the filters, with a spinner until the list has loaded. */
export function ApplyButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="h-10 rounded-full px-5" loading={pending}>
      Apply
    </Button>
  )
}
