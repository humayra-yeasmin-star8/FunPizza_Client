import { Clock3, Flame, Truck } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "30-minute delivery",
    text: "Hot, boxed and at your door before the cheese stops stretching.",
  },
  {
    icon: Clock3,
    title: "48-hour dough",
    text: "Slow-risen for a light, airy crust with a proper crunchy base.",
  },
  {
    icon: Flame,
    title: "Stone-baked",
    text: "Baked at 400°C on stone for that blistered, smoky finish.",
  },
]

export function FeaturesStrip() {
  return (
    <section
      aria-label="Why PizzaHub"
      className="grid gap-8 rounded-[2rem] border border-amber-950/10 bg-[#FFFEF6] p-7 shadow-[0_18px_45px_-32px_rgba(120,53,15,0.45)] sm:grid-cols-3 sm:p-9"
    >
      {features.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FCE047] text-neutral-950">
            <Icon className="size-5" strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="font-bold text-neutral-950">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-500">{text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
