import Link from "next/link"

const links = [
  { label: "All pizzas", href: "/shop/all-pizzas" },
  { label: "Best sellers", href: "/shop/best-sellers" },
  { label: "Drinks", href: "/shop/drinks" },
]

export function BottomBanner() {
  return (
    <section className="flex flex-col gap-6 rounded-[2rem] bg-[#FCE047] p-7 shadow-[0_30px_70px_-35px_rgba(234,179,8,0.8)] sm:p-10 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-md">
        <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
          Hungry already?
        </h2>
        <p className="mt-2 text-base leading-relaxed text-neutral-800">
          Build your perfect pizza, add a drink and a side — free delivery
          over $30.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-amber-950/10 bg-[#FFFBEB] px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:ring-2 focus-visible:ring-neutral-950/60 focus-visible:outline-none"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  )
}
