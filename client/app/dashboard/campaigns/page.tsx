import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { campaigns } from "@/lib/mock-data"
import { formatNumber } from "@/lib/format"

export default function CampaignsPage() {
  const selected = campaigns[0]
  return (
    <>
      <PageHeader title="Campaigns" description="Track broadcast performance from draft to completion." actions={<Button><Plus /> Create campaign</Button>} />
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <Card className="shadow-none">
          <CardHeader><CardTitle>Campaign list</CardTitle><CardDescription>SMS and email campaigns with delivery totals.</CardDescription></CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader><TableRow><TableHead>Campaign name</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Recipients</TableHead><TableHead className="text-right">Sent</TableHead><TableHead className="text-right">Delivered</TableHead><TableHead className="text-right">Failed</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
              <TableBody>{campaigns.map((campaign) => (
                <TableRow key={campaign.id}><TableCell className="font-medium">{campaign.name}</TableCell><TableCell className="uppercase">{campaign.type}</TableCell><TableCell><StatusBadge status={campaign.status} /></TableCell><TableCell className="text-right">{formatNumber(campaign.recipients)}</TableCell><TableCell className="text-right">{formatNumber(campaign.sent)}</TableCell><TableCell className="text-right">{formatNumber(campaign.delivered)}</TableCell><TableCell className="text-right">{formatNumber(campaign.failed)}</TableCell><TableCell>{campaign.date}</TableCell></TableRow>
              ))}</TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader><CardTitle className="text-base">Campaign detail</CardTitle><CardDescription>{selected.name}</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Metric label="Recipients" value={formatNumber(selected.recipients)} />
              <Metric label="Delivered" value={formatNumber(selected.delivered)} />
              <Metric label="Failed" value={formatNumber(selected.failed)} />
              <Metric label="Rate" value="97.7%" />
            </div>
            <Progress value={97.7} />
            <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">No campaigns yet state: show a create campaign button and template shortcut here for new accounts.</div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg border p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="text-lg font-semibold">{value}</p></div>
}
