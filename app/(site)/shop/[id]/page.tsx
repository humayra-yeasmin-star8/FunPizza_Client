import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Flame, Leaf, MapPin, Store } from "lucide-react"

import { getMenuItem } from "@/lib/menu"
import {
  formatPrice,
  shopCategories,
  type ProductDetails,
} from "@/lib/menu-data"
import { deliveryDates } from "@/lib/orders"
import { getUser } from "@/lib/session"
import { OrderForm } from "@/components/orders/order-form"
import { PremiumBadge } from "@/components/premium-badge"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"

type ItemPageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({
  params,
}: ItemPageProps): Promise<Metadata> {
  const item = await getMenuItem((await params).id)
  if (!item || item === "not-found") return { title: "Menu item" }
  return { title: item.name, description: item.description }
}

/** The Order button, or the reason this visitor can't order the item. */
async function OrderSection({ item }: { item: ProductDetails }) {
  const user = await getUser()

  if (!item.vendor)
    return <OrderNote>This item can&apos;t be ordered right now.</OrderNote>
  if (!user) {
    return (
      <Button
        size="lg"
        className="h-12 rounded-full px-8 text-base"
        nativeButton={false}
        render={
          <Link
            href={`/sign-in?redirect=${encodeURIComponent(`/shop/${item.id}`)}`}
          />
        }
      >
        Sign in to order
      </Button>
    )
  }
  if (user.isBlocked)
    return (
      <OrderNote>
        Your account has been blocked, so you can&apos;t place orders.
      </OrderNote>
    )
  if (user.role === "admin")
    return <OrderNote>Admin accounts can&apos;t place orders.</OrderNote>
  if (user.id === item.vendor.id)
    return (
      <OrderNote>This is your own item, so you can&apos;t order it.</OrderNote>
    )

  const { min, max } = deliveryDates()
  return (
    <OrderForm
      item={{ id: item.id, name: item.name, price: item.price }}
      vendorName={item.vendor.name}
      minDate={min}
      maxDate={max}
      ordersHref={
        user.role === "vendor"
          ? "/dashboard/vendor/my-orders"
          : "/dashboard/customer/orders"
      }
    />
  )
}

function OrderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-border bg-card/50 px-5 py-4 text-sm text-muted-foreground">
      {children}
    </p>
  )
}

export default async function ItemPage({ params }: ItemPageProps) {
  const item = await getMenuItem((await params).id)
  if (item === "not-found") notFound()

  const category = shopCategories.find(({ id }) => id === item?.category)

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to the menu
      </Link>

      {item ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductImage
            product={item}
            className="aspect-[4/3] h-fit w-full rounded-[2rem] text-9xl"
          />
          <div>
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
              {category?.label}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {item.name}
            </h1>
            <p className="mt-4 text-3xl font-extrabold tabular-nums">
              {formatPrice(item.price)}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {item.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              {item.vendor ? (
                <li className="flex items-center gap-1.5">
                  <Store className="size-4" aria-hidden="true" />
                  Sold by {item.vendor.name}
                  {item.featured ? (
                    <PremiumBadge label="Premium vendor" />
                  ) : null}
                </li>
              ) : null}
              {item.location ? (
                <li className="flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden="true" />
                  {item.location}
                </li>
              ) : null}
              {item.spicy ? (
                <li className="flex items-center gap-1.5">
                  <Flame className="size-4" aria-hidden="true" />
                  Spicy
                </li>
              ) : null}
              {item.veg ? (
                <li className="flex items-center gap-1.5">
                  <Leaf className="size-4" aria-hidden="true" />
                  Vegetarian
                </li>
              ) : null}
            </ul>

            {item.ingredients.length > 0 ? (
              <>
                <h2 className="mt-8 text-lg font-bold tracking-tight">
                  Ingredients
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.ingredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-sm"
                    >
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="mt-8">
              <OrderSection item={item} />
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-[2rem] border border-dashed border-border bg-card/50 px-6 py-20 text-center text-sm text-muted-foreground">
          We couldn&apos;t load this item. Please refresh the page in a moment.
        </p>
      )}
    </div>
  )
}
