"use client"

import * as React from "react"
import Image from "next/image"

import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"
import { RoleIcon } from "@/components/role-icon"

type UserAvatarProps = {
  image: string | null | undefined
  role: Role | null | undefined
  /** Sizes and rounds the box; the photo fills it. */
  className?: string
}

/** Someone's photo, or their role's icon if there's none or it won't load. */
export function UserAvatar({ image, role, className }: UserAvatarProps) {
  const [failedImage, setFailedImage] = React.useState<string | null>(null)

  return (
    <span
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand text-foreground",
        className
      )}
    >
      {image && image !== failedImage ? (
        <Image
          src={image}
          alt=""
          fill
          // Photos come from any site, so Next.js can't resize them.
          unoptimized
          referrerPolicy="no-referrer"
          className="object-cover"
          onError={() => setFailedImage(image)}
        />
      ) : (
        <RoleIcon role={role} className="size-1/2" />
      )}
    </span>
  )
}
