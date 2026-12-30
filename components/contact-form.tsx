"use client"

import * as React from "react"
import { Check, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const CONTACT_EMAIL = "hello@pizzahub.com"

/** Writes the message in the visitor's own email app, ready to send. */
export function ContactForm() {
  const [sent, setSent] = React.useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const query = new URLSearchParams({
      subject: String(form.get("subject")) || "Message for PizzaHub",
      body: `${form.get("message")}\n\n${form.get("name")}\n${form.get("email")}`,
    })
    // Mail apps show a "+" as it is, so spaces need to be "%20".
    window.location.href = `mailto:${CONTACT_EMAIL}?${query.toString().replace(/\+/g, "%20")}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-border/70 bg-card p-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand">
          <Check className="size-6" strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-xl font-bold">Almost there</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Your message is ready in your email app. Press send there. If
            nothing opened, write to {CONTACT_EMAIL}.
          </p>
        </div>
        <Button
          variant="outline"
          className="rounded-full"
          onClick={() => setSent(false)}
        >
          Write another message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.75rem] border border-border/70 bg-card/80 p-6 backdrop-blur sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className="h-11 rounded-xl bg-background/60"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="h-11 rounded-xl bg-background/60"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          placeholder="What can we help with?"
          className="h-11 rounded-xl bg-background/60"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your order, feedback or question…"
          className="w-full resize-none rounded-xl border border-input bg-background/60 px-3.5 py-3 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-12 w-full gap-2 rounded-full text-base"
      >
        Write email
        <Send className="size-4" />
      </Button>
    </form>
  )
}
