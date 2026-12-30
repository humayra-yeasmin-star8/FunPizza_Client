export type MenuCategory = "pizzas" | "drinks" | "sides"

export const categoryOptions: { value: MenuCategory; label: string }[] = [
  { value: "pizzas", label: "Pizzas" },
  { value: "drinks", label: "Drinks" },
  { value: "sides", label: "Sides" },
]

export type MenuItemStatus = "pending" | "approved" | "rejected"

/** A menu item, as the server sends it. */
export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string | null
  location: string | null
  bestSeller: boolean
  spicy: boolean
  veg: boolean
  /** Sold by a Premium vendor, so it's listed first. */
  featured: boolean
}

/** Everything the details page shows. */
export type ProductDetails = Product & {
  ingredients: string[]
  /** Null if nobody can take orders for it right now. */
  vendor: { id: string; name: string } | null
}

export const shopCategories = [
  { id: "pizzas", label: "All pizzas", href: "/shop?category=pizzas" },
  {
    id: "best-sellers",
    label: "Best sellers",
    href: "/shop?category=best-sellers",
  },
  { id: "drinks", label: "Drinks", href: "/shop?category=drinks" },
  { id: "sides", label: "Sides", href: "/shop?category=sides" },
] as const

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Contact", href: "/contact" },
] as const

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`
}
