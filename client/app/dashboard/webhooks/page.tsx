import { Plus, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { webhookAttempts, webhookEvents, webhooks } from "@/lib/mock-data"

export default function WebhooksPage() {
  return (
    <>
      <PageHeader title="Webhooks" description="Notify your systems when messages and payments change status." actions={<Button><Plus /> Add endpoint</Button>} />
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          {webhooks.map((webhook) => (
            <Card key={webhook.id} className="shadow-none">
              <CardHeader><CardTitle className="text-base">{webhook.url}</CardTitle><CardDescription>Secret: <code className="font-mono">{webhook.secret}</code></CardDescription></CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">{webhook.events.map((event) => <span key={event} className="rounded-md border px-2 py-1 text-xs">{event}</span>)}</div>
                <StatusBadge status={webhook.status} />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="shadow-none">
          <CardHeader><CardTitle className="text-base">Add webhook endpoint</CardTitle><CardDescription>Use HTTPS endpoints that return 2xx quickly.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2"><Label htmlFor="webhook-url">Endpoint URL</Label><Input id="webhook-url" placeholder="https://example.com/webhooks/sendpro" /></div>
            <div className="space-y-3">{webhookEvents.map((event) => <label key={event} className="flex items-center gap-2 text-sm"><Checkbox /> {event}</label>)}</div>
          </CardContent>
        </Card>
      </div>
      <Card className="shadow-none">
        <CardHeader><CardTitle className="text-base">Recent webhook attempts</CardTitle><CardDescription>Retries use exponential backoff for failed deliveries.</CardDescription></CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Event</TableHead><TableHead>Status</TableHead><TableHead>Response</TableHead><TableHead>Attempted</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
            <TableBody>{webhookAttempts.map((attempt) => <TableRow key={attempt.id}><TableCell className="font-mono text-xs">{attempt.id}</TableCell><TableCell>{attempt.event}</TableCell><TableCell><StatusBadge status={attempt.status} /></TableCell><TableCell>{attempt.responseCode}</TableCell><TableCell>{attempt.attemptedAt}</TableCell><TableCell className="text-right"><Button variant="outline" size="sm"><RotateCcw /> Retry</Button></TableCell></TableRow>)}</TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
