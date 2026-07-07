import { Activity, CircleDollarSign, Mail, MessageSquare } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { UsageBarChart } from "@/components/dashboard/usage-bar-chart"
import { failureReasons, smsUsageByDay, topCampaigns, usageByMonth } from "@/lib/mock-data"
import { formatKes, formatNumber } from "@/lib/format"

export default function UsagePage() {
  return (
    <>
      <PageHeader title="Usage Stats" description="Simple operational charts for delivery, failures, API requests and cost." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="SMS this month" value={formatNumber(198000)} icon={MessageSquare} />
        <StatCard label="Email this month" value={formatNumber(121000)} icon={Mail} />
        <StatCard label="API requests" value={formatNumber(1372450)} icon={Activity} />
        <StatCard label="Cost breakdown" value={formatKes(31200)} icon={CircleDollarSign} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">SMS and email usage by day</CardTitle><CardDescription>Last 7 days.</CardDescription></CardHeader><CardContent><UsageBarChart data={smsUsageByDay} xKey="day" /></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Monthly usage</CardTitle><CardDescription>SMS and email volume.</CardDescription></CardHeader><CardContent><UsageBarChart data={usageByMonth} xKey="month" /></CardContent></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Delivery rate</CardTitle></CardHeader><CardContent className="space-y-3"><p className="text-3xl font-semibold">97.4%</p><Progress value={97.4} /><p className="text-sm text-muted-foreground">Across SMS and email channels.</p></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Failure reasons</CardTitle></CardHeader><CardContent className="space-y-3">{failureReasons.map((item) => <div key={item.reason} className="space-y-1"><div className="flex justify-between text-sm"><span>{item.reason}</span><span>{item.count}</span></div><Progress value={Math.min(item.count, 100)} /></div>)}</CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Top campaigns</CardTitle></CardHeader><CardContent className="space-y-3">{topCampaigns.map((campaign) => <div key={campaign.name} className="rounded-lg border p-3 text-sm"><div className="flex justify-between gap-3"><span className="font-medium">{campaign.name}</span><span>{campaign.rate}%</span></div><p className="text-muted-foreground">{formatNumber(campaign.delivered)} delivered</p></div>)}</CardContent></Card>
      </div>
      <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Cost breakdown</CardTitle><CardDescription>Channel cost summary.</CardDescription></CardHeader><CardContent className="px-0"><Table><TableHeader><TableRow><TableHead>Channel</TableHead><TableHead className="text-right">Messages</TableHead><TableHead className="text-right">Cost</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>SMS</TableCell><TableCell className="text-right">198,000</TableCell><TableCell className="text-right">KES 158,400</TableCell></TableRow><TableRow><TableCell>Email</TableCell><TableCell className="text-right">121,000</TableCell><TableCell className="text-right">KES 24,200</TableCell></TableRow></TableBody></Table></CardContent></Card>
    </>
  )
}
