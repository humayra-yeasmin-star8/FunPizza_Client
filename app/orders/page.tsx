export default function OrdersPage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
        Account
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        My orders
      </h1>
      <p className="max-w-xl text-neutral-600">
        Order history will appear here once checkout and accounts are wired up.
      </p>
    </section>
  )
}
