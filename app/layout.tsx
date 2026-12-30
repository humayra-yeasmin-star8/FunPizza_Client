import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/components/cart/cart-provider"
import { Toaster } from "@/components/ui/sonner"
import { Navbar } from "@/app/components/navbar"
import { Footer } from "@/app/components/footer"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "PizzaHub — Fresh from our oven",
    template: "%s · PizzaHub",
  },
  description:
    "Hand-stretched pizza, ice-cold drinks and sides, baked fresh and delivered hot in 30 minutes.",
  icons: {
    icon: "/logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body className="min-h-svh">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <CartProvider>
            <Navbar />
            <main className="min-h-[60svh]">{children}</main>
            <Footer />
          </CartProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
