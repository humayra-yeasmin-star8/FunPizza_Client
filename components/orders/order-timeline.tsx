import { Check, Clock, Truck, X } from "lucide-react"

import { formatDate } from "@/lib/dashboard"
import type { Order } from "@/lib/orders"
import { cn } from "@/lib/utils"

type Step = {
  title: string
  note: string
  state: "done" | "waiting" | "stopped"
  icon: typeof Check
}

function getSteps(order: Order): Step[] {
  const deliveryDate = formatDate(order.deliveryDate)
  const placed: Step = {
    title: "Order placed",
    note: formatDate(order.createdAt),
    state: "done",
    icon: Check,
  }

  if (order.status === "rejected")
    return [
      placed,
      {
        title: "Rejected",
        note: "The vendor couldn't take this order.",
        state: "stopped",
        icon: X,
      },
    ]
  if (order.status === "cancelled")
    return [
      placed,
      {
        title: "Cancelled",
        note: "You cancelled before the vendor answered.",
        state: "stopped",
        icon: X,
      },
    ]

  const accepted = order.status === "accepted"
  return [
    placed,
    {
      title: accepted ? "Accepted by the vendor" : "Waiting for the vendor",
      note: accepted
        ? "Your order is confirmed."
        : "They can accept or reject it.",
      state: accepted ? "done" : "waiting",
      icon: accepted ? Check : Clock,
    },
    {
      title: "Delivery",
      note: accepted
        ? `Planned for ${deliveryDate}`
        : `Planned for ${deliveryDate}, if they accept`,
      state: "waiting",
      icon: Truck,
    },
  ]
}

const stateClass = {
  done: "bg-brand",
  waiting: "bg-muted text-muted-foreground",
  stopped: "bg-destructive/10 text-destructive",
}

/** Where an order stands, step by step. */
export function OrderTimeline({ order }: { order: Order }) {
  const steps = getSteps(order)

  return (
    <ol
      aria-label="Order progress"
      className="rounded-[1.75rem] border border-border/70 bg-card/80 p-6"
    >
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
          {index < steps.length - 1 ? (
            <span
              className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-border"
              aria-hidden="true"
            />
          ) : null}
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-full",
              stateClass[step.state]
            )}
          >
            <step.icon className="size-4" aria-hidden="true" />
          </span>
          <div className="pt-1">
            <p className="text-sm font-semibold">{step.title}</p>
            <p className="text-sm text-muted-foreground">{step.note}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
