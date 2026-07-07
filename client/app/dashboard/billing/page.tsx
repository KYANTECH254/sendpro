import { CreditCard, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { account, emailPricing, invoices, smsPricing } from "@/lib/mock-data"
import { formatKes } from "@/lib/format"

export default function BillingPage() {
  return (
    <>
      <PageHeader title="Billing" description="Plan, balance, pricing, invoices and payment method." actions={<><Button variant="outline"><CreditCard /> Upgrade plan</Button><Button><Wallet /> Buy credits</Button></>} />
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Current plan</CardTitle><CardDescription>{account.plan} plan</CardDescription></CardHeader><CardContent><p className="text-3xl font-semibold">KES 15,000</p><p className="text-sm text-muted-foreground">Monthly platform fee</p></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Account balance</CardTitle><CardDescription>Prepaid sending credit</CardDescription></CardHeader><CardContent><p className="text-3xl font-semibold">{formatKes(account.balanceKes)}</p><p className="text-sm text-muted-foreground">Insufficient balance state appears below KES 1,000.</p></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Usage this month</CardTitle><CardDescription>Plan allowance consumed</CardDescription></CardHeader><CardContent className="space-y-2"><p className="text-3xl font-semibold">68%</p><Progress value={68} /></CardContent></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Pricing title="SMS pricing" rows={smsPricing} />
        <Pricing title="Email pricing" rows={emailPricing} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card className="shadow-none">
          <CardHeader><CardTitle className="text-base">Invoices</CardTitle><CardDescription>Monthly invoices for platform and usage charges.</CardDescription></CardHeader>
          <CardContent className="px-0"><Table><TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Period</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody>{invoices.map((invoice) => <TableRow key={invoice.id}><TableCell>{invoice.id}</TableCell><TableCell>{invoice.period}</TableCell><TableCell><StatusBadge status={invoice.status} /></TableCell><TableCell>{invoice.date}</TableCell><TableCell className="text-right">{formatKes(invoice.amountKes)}</TableCell></TableRow>)}</TableBody></Table></CardContent>
        </Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Payment method</CardTitle><CardDescription>Primary card ending 4242</CardDescription></CardHeader><CardContent className="space-y-3 text-sm"><div className="rounded-lg border p-3"><strong>Visa card</strong><p className="text-muted-foreground">Expires 09/29</p></div><div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive">Failed payment state: card declined on May 12, 2026.</div></CardContent></Card>
      </div>
    </>
  )
}

function Pricing({ title, rows }: { title: string; rows: { volume: string; priceKes: number }[] }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="text-base">{title}</CardTitle><CardDescription>Volume based unit pricing.</CardDescription></CardHeader><CardContent className="px-0"><Table><TableHeader><TableRow><TableHead>Monthly volume</TableHead><TableHead className="text-right">Unit price</TableHead></TableRow></TableHeader><TableBody>{rows.map((row) => <TableRow key={row.volume}><TableCell>{row.volume}</TableCell><TableCell className="text-right">{formatKes(row.priceKes, true)}</TableCell></TableRow>)}</TableBody></Table></CardContent></Card>
}
