import * as React from "react"

type PaymentResultProps = {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  actions: React.ReactNode
}

/** The centred message on the pages Stripe sends vendors back to. */
export function PaymentResult({
  icon,
  title,
  children,
  actions,
}: PaymentResultProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
      <span className="flex size-16 items-center justify-center rounded-full bg-brand">
        {icon}
      </span>
      <div role="status">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">{children}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">{actions}</div>
    </div>
  )
}
