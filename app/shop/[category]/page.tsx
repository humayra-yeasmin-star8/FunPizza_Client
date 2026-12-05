import { notFound } from "next/navigation"

const categories: Record<string, string> = {
  "all-pizzas": "All Pizzas",
  "best-sellers": "Best Sellers",
  drinks: "Drinks",
  sides: "Sides",
}

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const title = categories[category]

  if (!title) {
    notFound()
  }

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
        Shop
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-xl text-neutral-600">
        This category page is ready for its products. The catalogue UI is coming
        in a later step.
      </p>
    </section>
  )
}
