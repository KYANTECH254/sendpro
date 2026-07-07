import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function StatCard({
  label,
  value,
  icon: Icon,
  change,
  changeDirection = "up",
  hint,
}: {
  label: string
  value: string
  icon: LucideIcon
  change?: string
  changeDirection?: "up" | "down"
  hint?: string
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-3 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
            <Icon className="size-4" />
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-semibold tracking-tight text-card-foreground">
            {value}
          </span>
          {change ? (
            <span
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                changeDirection === "up" ? "text-success" : "text-destructive",
              )}
            >
              {changeDirection === "up" ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {change}
              {hint && <span className="text-muted-foreground">{hint}</span>}
            </span>
          ) : hint ? (
            <span className="text-xs text-muted-foreground">{hint}</span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}
