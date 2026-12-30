"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

/** Switches between light and dark. The choice is remembered. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="rounded-full"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
    >
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.8} />
      <Sun className="hidden size-[18px] dark:block" strokeWidth={1.8} />
    </Button>
  )
}
