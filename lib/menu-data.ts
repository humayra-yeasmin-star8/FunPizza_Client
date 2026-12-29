export type MenuCategory = "pizzas" | "drinks" | "sides"

export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  bestSeller?: boolean
  spicy?: boolean
  veggie?: boolean
}

export const products: Product[] = [
  {
    id: "margherita",
    name: "Margherita Classic",
    description: "San Marzano tomato, fresh mozzarella, basil",
    price: 12.9,
    category: "pizzas",
    veggie: true,
  },
  {
    id: "pepperoni",
    name: "Pepperoni Feast",
    description: "Double pepperoni, mozzarella, oregano",
    price: 15.9,
    category: "pizzas",
    bestSeller: true,
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    description: "Grilled chicken, red onion, smoky BBQ sauce",
    price: 16.5,
    category: "pizzas",
  },
  {
    id: "veggie-garden",
    name: "Veggie Garden",
    description: "Peppers, olives, mushroom, red onion, tomato",
    price: 14.2,
    category: "pizzas",
    veggie: true,
  },
  {
    id: "spicy-diavola",
    name: "Spicy Diavola",
    description: "Spicy salami, chilli flakes, mozzarella",
    price: 15.5,
    category: "pizzas",
    bestSeller: true,
    spicy: true,
  },
  {
    id: "four-cheese",
    name: "Four Cheese",
    description: "Mozzarella, cheddar, parmesan, blue cheese",
    price: 17,
    category: "pizzas",
    veggie: true,
  },
  {
    id: "cola",
    name: "Classic Cola",
    description: "Ice-cold 500ml bottle",
    price: 2.5,
    category: "drinks",
    bestSeller: true,
  },
  {
    id: "iced-tea",
    name: "Lemon Iced Tea",
    description: "Freshly brewed, lightly sweetened",
    price: 3.2,
    category: "drinks",
  },
  {
    id: "sparkling-water",
    name: "Sparkling Water",
    description: "Chilled 330ml can with lime",
    price: 2.8,
    category: "drinks",
  },
  {
    id: "mango-juice",
    name: "Mango Juice",
    description: "100% fruit, no added sugar",
    price: 3.5,
    category: "drinks",
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    description: "Baked fresh with garlic butter and parsley",
    price: 4.9,
    category: "sides",
    bestSeller: true,
    veggie: true,
  },
  {
    id: "cheesy-garlic-bread",
    name: "Cheesy Garlic Bread",
    description: "Garlic bread loaded with melted mozzarella",
    price: 5.9,
    category: "sides",
    veggie: true,
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    description: "Six pieces, house rub, dipping sauce",
    price: 8.5,
    category: "sides",
    bestSeller: true,
  },
  {
    id: "caesar-salad",
    name: "Caesar Salad",
    description: "Crisp romaine, parmesan, croutons",
    price: 6.9,
    category: "sides",
    veggie: true,
  },
  {
    id: "truffle-fries",
    name: "Truffle Fries",
    description: "Skin-on fries, truffle oil, grated cheese",
    price: 5.5,
    category: "sides",
    veggie: true,
  },
]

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

export function filterProducts(category?: string) {
  if (!category || category === "all") return products
  if (category === "best-sellers") return products.filter((p) => p.bestSeller)
  if (category === "pizzas" || category === "drinks" || category === "sides") {
    return products.filter((p) => p.category === category)
  }
  return products
}
