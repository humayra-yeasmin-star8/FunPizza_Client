/** Where the PizzaHub server (Express) runs. No trailing slash. */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "")
