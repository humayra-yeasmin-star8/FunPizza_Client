type DetailListProps = {
  details: { label: string; value: string | null; className?: string }[]
}

/** Labels with their values, such as one item's or order's details. */
export function DetailList({ details }: DetailListProps) {
  return (
    <dl className="divide-y divide-border/80 rounded-[1.75rem] border border-border/70 bg-card/80 px-6">
      {details.map((detail) => (
        <div
          key={detail.label}
          className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5 text-sm"
        >
          <dt className="text-muted-foreground">{detail.label}</dt>
          <dd
            className={`min-w-0 font-semibold break-words whitespace-pre-line ${detail.className ?? ""}`}
          >
            {detail.value || "Not set"}
          </dd>
        </div>
      ))}
    </dl>
  )
}
