"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"

/** Shows the messages sent with `toast()`, in PizzaHub colours. */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      closeButton
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "1rem",
          fontFamily: "inherit",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}
