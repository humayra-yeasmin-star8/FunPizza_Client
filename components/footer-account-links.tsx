"use client"

import Link from "next/link"

import { accountLinks, guestLinks } from "@/lib/account-links"
import { useSession } from "@/lib/auth-client"

/** The footer's account links, which depend on who is signed in. */
export function FooterAccountLinks() {
  const { data: session } = useSession()
  const links = session ? accountLinks(session.user.role) : guestLinks

  return (
    <ul className="mt-4 space-y-2.5 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-primary-foreground/75 transition-colors hover:text-brand"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
