import type { MenuItem } from "@/lib/menu"

const createdAt = new Date().toISOString()

export const sampleMenuItems: MenuItem[] = [
  {
    name: "Classic Margherita",
    category: "pizzas",
    price: 10.99,
    ingredients: [
      "Hand-tossed dough",
      "San Marzano tomato sauce",
      "Fresh mozzarella",
      "Sweet basil leaves",
      "Extra virgin olive oil",
    ],
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Crispy Pepperoni Feast",
    category: "pizzas",
    price: 13.49,
    ingredients: [
      "Hand-tossed dough",
      "Spiced tomato sauce",
      "Mozzarella cheese",
      "Crispy beef/pork pepperoni",
      "Oregano",
    ],
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "BBQ Chicken & Red Onion",
    category: "pizzas",
    price: 14.29,
    ingredients: [
      "Hand-tossed dough",
      "Smoky BBQ sauce",
      "Grilled chicken strips",
      "Red onions",
      "Mozzarella and cheddar blend",
      "Fresh cilantro",
    ],
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Garden Veggie Supreme",
    category: "pizzas",
    price: 12.49,
    ingredients: [
      "Hand-tossed dough",
      "Tomato herb sauce",
      "Mozzarella cheese",
      "Bell peppers",
      "Black olives",
      "Mushrooms",
      "Sweet corn",
    ],
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Four Cheese Truffle",
    category: "pizzas",
    price: 14.99,
    ingredients: [
      "Hand-tossed dough",
      "Creamy garlic base",
      "Mozzarella",
      "Parmesan",
      "Gorgonzola",
      "Fontina",
      "Truffle oil drizzle",
    ],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvAN9Z7xMwxYSp2W7hQYwwvZrPoLgH87Pm4oumaxY4hA&s=10",
    createdAt,
  },
  {
    name: "Chilled Cola",
    category: "drinks",
    price: 2.49,
    ingredients: ["Carbonated water", "Cola syrup", "Caramel color", "Ice"],
    image:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Sparkling Lemon Lime Soda",
    category: "drinks",
    price: 2.49,
    ingredients: [
      "Carbonated water",
      "Lemon and lime citrus extract",
      "Natural sweetness",
      "Lime wedge",
    ],
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Iced Peach Tea",
    category: "drinks",
    price: 3.29,
    ingredients: [
      "Brewed black tea",
      "Peach infusion",
      "Light cane sugar",
      "Ice cubes",
    ],
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Fresh Mint Lemonade",
    category: "drinks",
    price: 3.49,
    ingredients: [
      "Fresh lemon juice",
      "Cold water",
      "Crushed mint leaves",
      "Sugar syrup",
      "Ice",
    ],
    image:
      "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Cold Brew Vanilla Latte",
    category: "drinks",
    price: 4.29,
    ingredients: [
      "Slow-steeped cold brew coffee",
      "Chilled milk",
      "Vanilla bean syrup",
      "Ice",
    ],
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Garlic Herb Breadsticks",
    category: "sides",
    price: 5.49,
    ingredients: [
      "Baked pizza dough",
      "Roasted garlic butter",
      "Parsley",
      "Grated parmesan",
      "Marinara dip",
    ],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCArV-rFIu3uhS2lPjzExEnH6_kGV9csn0uTX-mEw0xw&s=10",
    createdAt,
  },
  {
    name: "Crispy Seasoned Fries",
    category: "sides",
    price: 4.49,
    ingredients: [
      "Russet potatoes",
      "Sea salt",
      "Paprika seasoning",
      "Vegetable frying oil",
    ],
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Honey Glazed Chicken Wings",
    category: "sides",
    price: 8.99,
    ingredients: [
      "Chicken wings",
      "Wildflower honey",
      "Garlic glaze",
      "Sesame seeds",
      "Black pepper",
    ],
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Cheesy Mozzarella Sticks",
    category: "sides",
    price: 6.49,
    ingredients: [
      "Mozzarella cheese batons",
      "Italian seasoned breadcrumbs",
      "Egg wash",
      "Warm marinara sauce",
    ],
    image:
      "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
  {
    name: "Caesar Crunch Salad",
    category: "sides",
    price: 6.99,
    ingredients: [
      "Crisp romaine lettuce",
      "Garlic croutons",
      "Shaved parmesan",
      "Creamy Caesar dressing",
      "Cracked black pepper",
    ],
    image:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80",
    createdAt,
  },
]
