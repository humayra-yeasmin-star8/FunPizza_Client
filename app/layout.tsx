import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import Navbar from "@/components/Navbar";
import Footer from "@/components/home/Footer";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${fontMono.variable}`}>
      <body className="bg-background text-neutral-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-background">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
