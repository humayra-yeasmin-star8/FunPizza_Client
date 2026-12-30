/** A vendor's plan, as the server sends it. */
export type VendorPlan = {
  isPremium: boolean
  /** Stripe's status, or null if they never subscribed. */
  status: string | null
  currentPeriodEnd: string | null
  /** Cancelled, but still Premium until `currentPeriodEnd`. */
  cancelsAtPeriodEnd: boolean
  activeItems: number
  freeActiveItems: number
  /** Dollars a month, or null if Stripe couldn't be reached. */
  price: number | null
  lastPayment: { amount: number; createdAt: string } | null
}
