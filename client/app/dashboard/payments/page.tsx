import { Banknote, CreditCard, Plus, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { payments } from "@/lib/mock-data"
import { formatKes } from "@/lib/format"

export default function PaymentsPage() {
  return (
    <>
      <PageHeader title="Payments" description="Top up balance and review all transaction receipts." actions={<Button><Plus /> Add funds</Button>} />
      <div className="grid gap-4 md:grid-cols-3">
        <Method icon={<Smartphone />} title="M-PESA" detail="STK push or Paybill 123456" />
        <Method icon={<CreditCard />} title="Card payment" detail="Visa and Mastercard" />
        <Method icon={<Banknote />} title="Bank transfer" detail="Manual confirmation in 1 business day" />
      </div>
      <Card className="shadow-none">
        <CardHeader><CardTitle>Payment history</CardTitle><CardDescription>Receipts for successful, pending and failed payments.</CardDescription></CardHeader>
        <CardContent className="px-0">
          <Table><TableHeader><TableRow><TableHead>Transaction ID</TableHead><TableHead>Method</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead><TableHead>Receipt</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody>{payments.map((payment) => <TableRow key={payment.id}><TableCell className="font-mono text-xs">{payment.id}</TableCell><TableCell>{payment.method}</TableCell><TableCell><StatusBadge status={payment.status} /></TableCell><TableCell>{payment.date}</TableCell><TableCell className="font-mono text-xs">{payment.receipt}</TableCell><TableCell className="text-right">{formatKes(payment.amountKes)}</TableCell></TableRow>)}</TableBody></Table>
        </CardContent>
      </Card>
    </>
  )
}

function Method({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="flex items-center gap-2 text-base">{icon}{title}</CardTitle><CardDescription>{detail}</CardDescription></CardHeader><CardContent><Button variant="outline" className="w-full">Select</Button></CardContent></Card>
}
