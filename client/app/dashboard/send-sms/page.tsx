import { CalendarClock, FileUp, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { recentSms, senderIds } from "@/lib/mock-data"
import { formatKes } from "@/lib/format"

export default function SendSmsPage() {
  return (
    <>
      <PageHeader
        title="Send SMS"
        description="Send a single transactional SMS or prepare a bulk upload."
        actions={<Button><Send /> Send message</Button>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Single SMS</CardTitle>
            <CardDescription>Message queued after balance and sender ID checks.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="recipient">Recipient phone number</Label>
              <Input id="recipient" placeholder="+254712345678" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sender">Sender ID</Label>
              <select id="sender" className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm">
                {senderIds.map((sender) => (
                  <option key={sender.id}>{sender.id}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="message">Message</Label>
                <span className="text-xs text-muted-foreground">74 / 160 characters</span>
              </div>
              <Textarea id="message" rows={6} placeholder="Your order #4821 has shipped and will arrive tomorrow." />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox /> Schedule for later
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              <Input type="date" defaultValue="2026-07-07" />
              <Input type="time" defaultValue="09:00" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><FileUp /> Bulk SMS upload</CardTitle>
              <CardDescription>CSV columns: phone, message, sender_id.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 p-5 text-center">
                <FileUp className="mb-2 size-7 text-muted-foreground" />
                <p className="text-sm font-medium">Drop CSV file here</p>
                <p className="text-xs text-muted-foreground">Maximum 50,000 recipients per upload</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Estimated cost</CardTitle>
              <CardDescription>Based on one SMS segment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Recipients</span><strong>1</strong></div>
              <div className="flex justify-between"><span>Rate</span><strong>{formatKes(0.8, true)}</strong></div>
              <div className="flex justify-between border-t pt-3 text-base"><span>Total</span><strong>{formatKes(0.8, true)}</strong></div>
              <Button className="w-full"><MessageSquare /> Send SMS</Button>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarClock className="size-3.5" /> Scheduled messages reserve balance immediately.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="shadow-none">
        <CardHeader>
          <CardTitle className="text-base">Recent SMS</CardTitle>
          <CardDescription>Latest outbound SMS deliveries.</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Message ID</TableHead>
                <TableHead>Recipient</TableHead>
                <TableHead>Sender ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSms.map((sms) => (
                <TableRow key={sms.id}>
                  <TableCell className="font-mono text-xs">{sms.id}</TableCell>
                  <TableCell className="font-mono text-xs">{sms.recipient}</TableCell>
                  <TableCell>{sms.senderId}</TableCell>
                  <TableCell><StatusBadge status={sms.status} /></TableCell>
                  <TableCell className="text-right">{formatKes(sms.costKes, true)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
