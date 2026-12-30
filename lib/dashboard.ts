/** One page of a list, as the server sends it. */
export type Page<T> = {
  items: T[]
  total: number
  page: number
  pages: number
}

/** Dates are shown as they are in Dhaka, wherever the page is rendered. */
export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    dateStyle: "medium",
    timeZone: "Asia/Dhaka",
  })
}
