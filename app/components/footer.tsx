import Image from "next/image"
import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { navLinks, shopCategories } from "@/lib/menu-data"
import { FooterAccountLinks } from "@/components/footer-account-links"
import { SocialLinks } from "@/components/social-links"

/**
 * Site-wide footer: brand blurb and social links, page links, menu links,
 * account links and contact details.
 */
export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr] lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/"
            className="inline-flex rounded-2xl bg-brand px-4 py-2"
            aria-label="PizzaHub home"
          >
            <Image
              src="/logo.png"
              alt="PizzaHub"
              width={704}
              height={280}
              className="h-9 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Hand-stretched dough, slow-risen for 48 hours and baked fresh in our
            stone oven. Delivered hot in 30 minutes.
          </p>
          <SocialLinks
            className="mt-4 -ml-1.5"
            linkClassName="text-primary-foreground/70 hover:text-brand"
          />
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/50 uppercase">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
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
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/50 uppercase">
            The menu
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {shopCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  className="text-primary-foreground/75 transition-colors hover:text-brand"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/50 uppercase">
            Account
          </h3>
          <FooterAccountLinks />
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/50 uppercase">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
              14 Oven Street, Dhaka 1207
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-brand" />
              +880 1700 000 000
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-brand" />
              hello@pizzahub.com
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-brand" />
              Daily, 11:00 AM – 11:00 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
          <p>Made with love, flour and a little extra cheese.</p>
        </div>
      </div>
    </footer>
  )
}
