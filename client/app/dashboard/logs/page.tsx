import { Download, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { deliveryLogs } from "@/lib/mock-data"
import { formatKes } from "@/lib/format"

export default function LogsPage() {
  return (
    <>
      <PageHeader title="Delivery Logs" description="Message-level delivery status, provider responses and retry actions." actions={<Button variant="outline"><Download /> Export logs</Button>} />
      <Card className="shadow-none">
        <CardHeader><CardTitle>Logs</CardTitle><CardDescription>Filter by channel and status.</CardDescription></CardHeader>
        <CardContent className="space-y-4 px-0">
          <div className="flex flex-wrap gap-2 px-6">
            {["All", "SMS", "Email", "Delivered", "Failed", "Pending"].map((filter) => <Button key={filter} variant="outline" size="sm">{filter}</Button>)}
          </div>
          <Table>
            <TableHeader><TableRow><TableHead>Message ID</TableHead><TableHead>Channel</TableHead><TableHead>Recipient</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Cost</TableHead><TableHead>Provider response</TableHead><TableHead>Sent at</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
            <TableBody>{deliveryLogs.map((log) => (
              <TableRow key={log.id}><TableCell className="font-mono text-xs">{log.id}</TableCell><TableCell className="uppercase">{log.channel}</TableCell><TableCell className="font-mono text-xs">{log.recipient}</TableCell><TableCell><StatusBadge status={log.status} /></TableCell><TableCell className="text-right">{formatKes(log.costKes, true)}</TableCell><TableCell>{log.providerResponse}</TableCell><TableCell>{log.sentAt}</TableCell><TableCell className="text-right"><Button variant="outline" size="sm" disabled={!["failed", "bounced"].includes(log.status)}><RotateCcw /> Retry</Button></TableCell></TableRow>
            ))}</TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
