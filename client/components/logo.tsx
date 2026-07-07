import { Send } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({
  className,
  showText = true,
}: {
  className?: string
  showText?: boolean
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Send className="size-4" />
      </span>
      {showText && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          SendPro
        </span>
      )}
    </span>
  )
}
