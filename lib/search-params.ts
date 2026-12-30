export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>

/** One value from the URL. Repeated values like `?a=1&a=2` are ignored. */
export function single(value: string | string[] | undefined) {
  return typeof value === "string" ? value : ""
}

/** Builds "?a=1&b=2" from the values that aren't empty. */
export function toQuery(values: Record<string, string>) {
  const query = new URLSearchParams(
    Object.entries(values).filter(([, value]) => value)
  )
  return query.size > 0 ? `?${query}` : ""
}
