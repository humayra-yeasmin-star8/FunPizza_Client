"use client"

import "./globals.css"
import { ErrorMessage, type ErrorPageProps } from "@/components/error-message"

/** The last resort, for when the whole site's layout fails. */
export default function GlobalError(props: ErrorPageProps) {
  return (
    <html lang="en">
      <body
        className="min-h-svh antialiased"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        <title>Something went wrong · PizzaHub</title>
        <main>
          <ErrorMessage {...props} />
        </main>
      </body>
    </html>
  )
}
