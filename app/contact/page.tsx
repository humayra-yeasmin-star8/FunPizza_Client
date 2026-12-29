import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the PizzaHub team.",
}

const details = [
  {
    icon: MapPin,
    label: "Visit us",
    value: "14 Oven Street, Dhaka 1207",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+880 1700 000 000",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "hello@pizzahub.com",
  },
  {
    icon: Clock,
    label: "Opening hours",
    value: "Daily, 11:00 AM – 11:00 PM",
  },
] as const

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
          Contact
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Say hello 👋
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Questions about an order, a big catering job or just want to tell us
          the garlic bread was perfect? We&apos;re all ears.
        </p>
      </div>

      <div className="mt-9 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-start gap-4 rounded-[1.5rem] border border-border/70 bg-card/70 p-5 backdrop-blur"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand/60">
                  <detail.icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {detail.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{detail.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[1.5rem] bg-brand p-6">
            <p className="text-lg font-extrabold tracking-tight">
              Ordering for a crowd?
            </p>
            <p className="mt-1 text-sm text-foreground/70">
              We cater parties, offices and everything in between. Call us at
              least 24 hours ahead and we&apos;ll take care of the rest.
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  )
}
