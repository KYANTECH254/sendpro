import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const plans = [
  {
    name: "Starter",
    price: "KES 0",
    note: "Pay as you go",
    features: ["0.80 / SMS", "0.20 / email", "2 API keys", "Email support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Business",
    price: "KES 9,900",
    note: "per month + usage",
    features: [
      "0.70 / SMS",
      "0.15 / email",
      "Unlimited API keys",
      "Webhooks & priority routing",
      "Priority support",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "Volume pricing",
    features: [
      "Best per-message rates",
      "Dedicated sender IDs",
      "SLA & account manager",
      "SSO & audit logs",
    ],
    cta: "Contact Sales",
    featured: false,
  },
]

export function PricingPreview() {
  return (
    <section id="pricing" className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            No hidden fees. Only pay for the messages you send.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.featured
                  ? "border-primary shadow-sm ring-1 ring-primary"
                  : "shadow-none"
              }
            >
              <CardHeader>
                <CardTitle className="text-base">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-card-foreground">
                    {plan.price}
                  </span>
                </div>
                <CardDescription>{plan.note}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="size-4 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                  render={<Link href="/register">{plan.cta}</Link>}
                />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
