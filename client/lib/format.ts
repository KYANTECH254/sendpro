export function formatKes(amount: number, withDecimals = false): string {
  return `KES ${amount.toLocaleString("en-KE", {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  })}`
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-KE")
}

export function formatCompact(value: number): string {
  return Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value)
}
