import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  "99.9% uptime SLA",
  "Delivery across 200+ networks",
  "Pay-as-you-go pricing",
]

export function Hero() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            Trusted by 4,000+ businesses across Africa
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl">
            Reliable SMS and Email Delivery for Businesses
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            SendPro is a premium communication platform for bulk and
            transactional messaging. Send SMS and email, manage contacts, and
            integrate in minutes with a simple, well-documented API.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" render={<Link href="/register">Start Sending</Link>}>
              Start Sending
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/dashboard/documentation">View API Docs</Link>}
            />
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="size-4 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-sm font-semibold text-card-foreground">Delivery summary</span>
            <span className="text-xs text-muted-foreground">Last 24 hours</span>
          </div>
          <div className="grid grid-cols-2 gap-4 py-4">
            <SummaryStat label="SMS sent" value="12,480" />
            <SummaryStat label="Emails sent" value="8,342" />
            <SummaryStat label="Delivery rate" value="97.4%" tone="success" />
            <SummaryStat label="Failed" value="214" tone="danger" />
          </div>
          <div className="flex items-end gap-1.5 border-t border-border pt-4">
            {[42, 55, 60, 48, 72, 66, 80, 58, 90, 74, 62, 85].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-primary/80"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SummaryStat({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone?: "success" | "danger"
}) {
  return (
    <div className="rounded-md border border-border bg-background p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={
          tone === "success"
            ? "text-xl font-semibold text-success"
            : tone === "danger"
              ? "text-xl font-semibold text-destructive"
              : "text-xl font-semibold text-card-foreground"
        }
      >
        {value}
      </p>
    </div>
  )
}
