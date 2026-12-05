export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = Array.isArray(q) ? q[0] : q

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
        Shop
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        {query ? `Results for “${query}”` : "Shop all"}
      </h1>
      <p className="max-w-xl text-neutral-600">
        The product catalogue will be built here in a later step.
      </p>
    </section>
  )
}
