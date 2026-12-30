export type MenuCategory =
  "classic" | "vegetarian" | "meat-lovers" | "specialty" | "sides" | "beverages"

export const categoryLabels: Record<MenuCategory, string> = {
  classic: "Classic Pizzas",
  vegetarian: "Vegetarian Pizzas",
  "meat-lovers": "Meat Lovers",
  specialty: "Specialty / Gourmet Pizzas",
  sides: "Sides & Appetizers",
  beverages: "Beverages & Desserts",
}

export const menuCategories = Object.keys(categoryLabels) as MenuCategory[]

export const categoryOptions = menuCategories.map((value) => ({
  value,
  label: categoryLabels[value],
}))

/** "approved" items are on the menu. "inactive" ones are switched off. */
export type MenuItemStatus = "pending" | "approved" | "rejected" | "inactive"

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
  /** Null if nobody can take orders for it right now. */
  vendor: { id: string; name: string } | null
}

/** Everything the details page shows. */
export type ProductDetails = Product & {
  images: string[]
  ingredients: string[]
}

/** The menu's filters, as links. */
export const menuLinks = [
  { id: "best-sellers", label: "Best sellers" },
  ...menuCategories.map((id) => ({ id, label: categoryLabels[id] })),
].map((link) => ({ ...link, href: `/menu?category=${link.id}` }))

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Menu", href: "/menu" },
  { label: "Collections", href: "/collections" },
  { label: "Contact", href: "/contact" },
] as const

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`
}
