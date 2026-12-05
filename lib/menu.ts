export type MenuCategory = "pizzas" | "drinks" | "sides"

export type MenuItem = {
  name: string
  category: MenuCategory
  price: number
  ingredients: string[]
  image: string
  createdAt: string
}

export const menuCategoryOrder: MenuCategory[] = [
  "pizzas",
  "drinks",
  "sides",
]

export const menuCategoryMeta: Record<
  MenuCategory,
  { label: string; slug: string; blurb: string }
> = {
  pizzas: {
    label: "Pizzas",
    slug: "all-pizzas",
    blurb: "Hand-tossed dough, rich sauce and generous toppings.",
  },
  drinks: {
    label: "Drinks",
    slug: "drinks",
    blurb: "Cold, refreshing and ready to sip.",
  },
  sides: {
    label: "Sides",
    slug: "sides",
    blurb: "The perfect supporting act.",
  },
}
