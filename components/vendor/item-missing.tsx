import { RecordMissing } from "@/components/dashboard/record-missing"

/** Shown when a vendor's item was deleted, isn't theirs, or didn't load. */
export function ItemMissing() {
  return (
    <RecordMissing
      title="We couldn't open this item"
      backTo={{ label: "My menu items", href: "/dashboard/vendor/menu" }}
    />
  )
}
