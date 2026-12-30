import Form from "next/form"
import Link from "next/link"

import { ApplyButton } from "@/components/dashboard/apply-button"
import { LinkSpinner } from "@/components/link-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type FilterBarProps = {
  action: string
  /** Leave out for lists that can't be searched. */
  search?: { value: string; placeholder: string }
  selects: {
    name: string
    label: string
    value: string
    options: { value: string; label: string }[]
  }[]
}

/** Search and filters for a list. They're kept in the page's URL. */
export function FilterBar({ action, search, selects }: FilterBarProps) {
  const values = [search?.value, ...selects.map((select) => select.value)]

  return (
    <Form
      // Starts fresh when the URL changes, so "Clear" empties the fields.
      key={values.join("|")}
      action={action}
      className="flex flex-wrap items-center gap-2"
    >
      {search ? (
        <Input
          type="search"
          name="search"
          aria-label={search.placeholder}
          placeholder={search.placeholder}
          defaultValue={search.value}
          className="h-10 rounded-full bg-card/60 px-4 sm:w-72"
        />
      ) : null}
      {selects.map((select) => (
        <select
          key={select.name}
          name={select.name}
          aria-label={select.label}
          defaultValue={select.value}
          className="h-10 rounded-full border border-border bg-card/60 px-4 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">{select.label}: all</option>
          {select.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ))}
      <ApplyButton />
      {values.some(Boolean) ? (
        <Button
          variant="ghost"
          className="h-10 rounded-full px-4"
          nativeButton={false}
          render={<Link href={action} />}
        >
          Clear
          <LinkSpinner />
        </Button>
      ) : null}
    </Form>
  )
}
