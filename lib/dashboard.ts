/** One page of a list, as the server sends it. */
export type Page<T> = {
  items: T[]
  total: number
  page: number
  pages: number
}

/** How many things happened on one day (YYYY-MM-DD). */
export type DayCount = { date: string; count: number }

/** Dates are shown as they are in Dhaka, wherever the page is rendered. */
export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    dateStyle: "medium",
    timeZone: "Asia/Dhaka",
  })
}
