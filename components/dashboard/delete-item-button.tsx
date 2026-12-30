"use client"

import * as React from "react"

import { useApiAction } from "@/components/dashboard/use-api-action"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

type DeleteItemButtonProps = {
  name: string
  /** The item's address on the server. */
  path: string
  /** What to do instead, to only hide the item. */
  hint: string
}

/** Deletes a menu item after asking first. */
export function DeleteItemButton({ name, path, hint }: DeleteItemButtonProps) {
  const { run, pending } = useApiAction()
  const [confirmOpen, setConfirmOpen] = React.useState(false)

  async function deleteItem() {
    if (await run(path, "DELETE")) setConfirmOpen(false)
  }

  return (
    <>
      <Button
        variant="destructive"
        size="sm"
        className="rounded-full px-3"
        disabled={pending}
        onClick={() => setConfirmOpen(true)}
        aria-label={`Delete ${name}`}
      >
        Delete
      </Button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-[1.75rem] p-6 sm:max-w-md">
          <DialogTitle className="pr-8 text-xl leading-tight font-extrabold tracking-tight">
            Delete {name}?
          </DialogTitle>
          <DialogDescription>
            This can&apos;t be undone. {hint}
          </DialogDescription>
          <div className="mt-2 flex justify-end gap-2">
            <DialogClose
              render={
                <Button variant="outline" className="rounded-full px-4" />
              }
            >
              Cancel
            </DialogClose>
            <Button
              className="rounded-full bg-brand-red px-4 text-white hover:bg-brand-red/85"
              disabled={pending}
              onClick={deleteItem}
            >
              Delete item
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
