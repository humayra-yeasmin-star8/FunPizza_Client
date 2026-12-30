"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { signOut } from "@/lib/auth-client"

/** Signs the user out and takes them to the home page. */
export function useSignOut() {
  const router = useRouter()

  return async function handleSignOut() {
    const { error } = await signOut().catch(() => ({ error: true }))
    if (error) {
      toast.error("We couldn't sign you out. Please try again.")
      return
    }
    toast.success("You're signed out")
    router.push("/")
    router.refresh()
  }
}
