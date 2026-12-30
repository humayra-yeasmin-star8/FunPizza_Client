type SectionHeadingProps = { label: string; title: string }

/** The heading above each section of the home page. */
export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div>
      <p className="text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
