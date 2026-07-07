import { cn } from "@/lib/utils"

type Tone = "success" | "warning" | "danger" | "info" | "neutral"

const toneClasses: Record<Tone, string> = {
  success: "bg-success/12 text-success border-success/25",
  warning: "bg-warning/15 text-warning-foreground border-warning/40",
  danger: "bg-destructive/12 text-destructive border-destructive/25",
  info: "bg-primary/10 text-primary border-primary/25",
  neutral: "bg-muted text-muted-foreground border-border",
}

const statusToTone: Record<string, Tone> = {
  delivered: "success",
  sent: "success",
  completed: "success",
  active: "success",
  approved: "success",
  verified: "success",
  paid: "success",
  success: "success",

  pending: "warning",
  scheduled: "warning",
  sending: "warning",
  queued: "warning",
  due: "warning",

  failed: "danger",
  bounced: "danger",
  unsubscribed: "danger",
  disabled: "danger",

  draft: "neutral",
}

export function StatusBadge({
  status,
  className,
}: {
  status: string
  className?: string
}) {
  const tone = statusToTone[status.toLowerCase()] ?? "neutral"
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1.5 rounded-full border px-2 text-xs font-medium capitalize",
        toneClasses[tone],
        className,
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", {
          "bg-success": tone === "success",
          "bg-warning": tone === "warning",
          "bg-destructive": tone === "danger",
          "bg-primary": tone === "info",
          "bg-muted-foreground": tone === "neutral",
        })}
      />
      {status}
    </span>
  )
}
