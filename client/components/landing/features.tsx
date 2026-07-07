import {
  MessageSquare,
  Mail,
  Code2,
  Webhook,
  BarChart3,
  CreditCard,
} from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: MessageSquare,
    title: "Bulk & Transactional SMS",
    description:
      "Send OTPs, alerts and marketing campaigns with high-priority routing and per-message delivery reports.",
  },
  {
    icon: Mail,
    title: "Email Delivery",
    description:
      "Transactional and marketing email with template management, bounce handling and reputation monitoring.",
  },
  {
    icon: Code2,
    title: "Developer API",
    description:
      "A clean REST API with predictable responses. Integrate SMS and email in minutes with any language.",
  },
  {
    icon: Webhook,
    title: "Webhooks",
    description:
      "Receive real-time delivery, bounce and payment events at your own endpoints with signed payloads.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Track delivery rates, failures and spend with usage dashboards and exportable delivery logs.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description:
      "Top up with M-PESA, card or bank transfer. Pay only for what you send with volume discounts.",
  },
]

export function Features() {
  return (
    <section id="features" className="border-b border-border bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-balance">
            Everything you need to reach your customers
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            One platform for messaging, developer tooling, analytics and
            billing — built for teams that send at scale.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="shadow-none">
              <CardHeader>
                <span className="mb-1 flex size-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                  <feature.icon className="size-5" />
                </span>
                <CardTitle className="text-base">{feature.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
