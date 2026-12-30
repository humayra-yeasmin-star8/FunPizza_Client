import { cn } from "@/lib/utils"
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons"

// Replace these with PizzaHub's own pages.
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: FacebookIcon },
  { label: "X", href: "https://x.com/", icon: XIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: InstagramIcon,
  },
  { label: "YouTube", href: "https://www.youtube.com/", icon: YoutubeIcon },
]

type SocialLinksProps = {
  className?: string
  linkClassName?: string
}

export function SocialLinks({ className, linkClassName }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            className={cn(
              "flex size-7 items-center justify-center rounded-full transition-colors",
              linkClassName
            )}
          >
            <link.icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}
