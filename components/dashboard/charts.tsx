import type { DayCount } from "@/lib/dashboard"

const panelClass =
  "flex flex-col rounded-[1.75rem] border border-border/70 bg-card/80 p-6"

function formatDay(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

type OrdersChartProps = { title: string; days: DayCount[] }

/** One column per day. Point at a column, or tab to it, for its number. */
export function OrdersChart({ title, days }: OrdersChartProps) {
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const highest = Math.max(1, ...days.map((day) => day.count))

  return (
    <section className={panelClass}>
      <h2 className="text-base font-bold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {total} in the last {days.length} days
      </p>
      <ul className="mt-10 flex h-40 items-end gap-0.5 border-b border-border">
        {days.map((day) => {
          const label = `${formatDay(day.date)}: ${day.count} order${day.count === 1 ? "" : "s"}`
          return (
            <li
              key={day.date}
              tabIndex={0}
              aria-label={label}
              className="group relative flex h-full flex-1 items-end justify-center rounded-t-md outline-none hover:bg-muted/60 focus-visible:bg-muted"
            >
              <span
                className="w-full max-w-6 rounded-t bg-brand-red"
                style={{ height: `${(day.count / highest) * 100}%` }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 z-10 hidden rounded-lg bg-foreground px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-background group-first:left-0 group-last:right-0 group-hover:block group-focus-visible:block"
              >
                {label}
              </span>
            </li>
          )
        })}
      </ul>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>{days[0] ? formatDay(days[0].date) : null}</span>
        <span>Today</span>
      </div>
    </section>
  )
}

type BarListProps = {
  title: string
  rows: { label: string; count: number }[]
}

/** Compares a few groups, with each number written beside its bar. */
export function BarList({ title, rows }: BarListProps) {
  const highest = Math.max(1, ...rows.map((row) => row.count))

  return (
    <section className={panelClass}>
      <h2 className="text-base font-bold">{title}</h2>
      <dl className="mt-5 flex flex-1 flex-col justify-around gap-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex justify-between gap-3 text-sm">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-semibold tabular-nums">{row.count}</dd>
            </div>
            <div className="mt-1.5 h-2 rounded-r bg-muted" aria-hidden="true">
              <div
                className="h-full rounded-r bg-brand-red"
                style={{ width: `${(row.count / highest) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
