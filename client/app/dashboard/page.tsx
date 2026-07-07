import Link from "next/link"
import {
  MessageSquare,
  Mail,
  CheckCircle2,
  XCircle,
  Wallet,
  Activity,
  Megaphone,
  Gauge,
  AlertTriangle,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusBadge } from "@/components/status-badge"
import { UsageBarChart } from "@/components/dashboard/usage-bar-chart"
import {
  overviewStats,
  recentSms,
  recentEmails,
  smsUsageByDay,
} from "@/lib/mock-data"
import { formatKes, formatNumber } from "@/lib/format"

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="A snapshot of your SMS and email activity today."
        actions={
          <>
            <Button variant="outline" render={<Link href="/dashboard/send-email">Send Email</Link>} />
            <Button render={<Link href="/dashboard/send-sms">Send SMS</Link>} />
          </>
        }
      />

      {overviewStats.failedMessages > 100 && (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Elevated delivery failures</AlertTitle>
          <AlertDescription>
            {formatNumber(overviewStats.failedMessages)} messages failed in the
            last hour. Review the delivery logs to investigate affected numbers.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="SMS sent today" value={formatNumber(overviewStats.smsToday)} icon={MessageSquare} change="+8.2%" hint="vs yesterday" />
        <StatCard label="Emails sent today" value={formatNumber(overviewStats.emailsToday)} icon={Mail} change="+3.1%" hint="vs yesterday" />
        <StatCard label="Delivery rate" value={`${overviewStats.deliveryRate}%`} icon={CheckCircle2} change="+0.4%" hint="vs yesterday" />
        <StatCard label="Failed messages" value={formatNumber(overviewStats.failedMessages)} icon={XCircle} change="+12%" changeDirection="down" hint="vs yesterday" />
        <StatCard label="Current balance" value={formatKes(overviewStats.balanceKes)} icon={Wallet} hint="≈ 60,000 SMS remaining" />
        <StatCard label="API requests today" value={formatNumber(overviewStats.apiRequestsToday)} icon={Activity} change="+5.7%" hint="vs yesterday" />
        <StatCard label="Active campaigns" value={String(overviewStats.activeCampaigns)} icon={Megaphone} hint="2 scheduled" />
        <StatCard label="Monthly usage" value={`${overviewStats.monthlyUsagePct}%`} icon={Gauge} hint="of plan allowance" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="shadow-none lg:col-span-2">
          <CardHeader>
            <CardTitle>Usage this week</CardTitle>
            <CardDescription>SMS and email volume over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageBarChart data={smsUsageByDay} xKey="day" />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Account balance</CardTitle>
              <CardDescription>Prepaid credit available</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <span className="text-3xl font-semibold text-card-foreground">
                {formatKes(overviewStats.balanceKes)}
              </span>
              <Progress value={overviewStats.monthlyUsagePct} />
              <p className="text-xs text-muted-foreground">
                {overviewStats.monthlyUsagePct}% of monthly allowance used
              </p>
              <Button size="sm" render={<Link href="/dashboard/payments">Add funds</Link>} />
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">API health</CardTitle>
              <CardDescription>All systems operational</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5">
              <HealthRow label="SMS Gateway" status="Operational" />
              <HealthRow label="Email Delivery" status="Operational" />
              <HealthRow label="API" status="Operational" />
              <HealthRow label="Webhooks" status="Degraded" degraded />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Recent SMS deliveries</CardTitle>
            <CardDescription>Latest outbound text messages</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Sent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentSms.map((sms) => (
                  <TableRow key={sms.id}>
                    <TableCell className="font-mono text-xs">{sms.recipient}</TableCell>
                    <TableCell><StatusBadge status={sms.status} /></TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {sms.sentAt.split(" ")[1]}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Recent email deliveries</CardTitle>
            <CardDescription>Latest outbound emails</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Sent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEmails.map((email) => (
                  <TableRow key={email.id}>
                    <TableCell className="max-w-[180px] truncate text-xs">{email.recipient}</TableCell>
                    <TableCell><StatusBadge status={email.status} /></TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {email.sentAt.split(" ")[1]}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function HealthRow({
  label,
  status,
  degraded,
}: {
  label: string
  status: string
  degraded?: boolean
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex items-center gap-1.5 font-medium">
        <span className={degraded ? "size-2 rounded-full bg-warning" : "size-2 rounded-full bg-success"} />
        {status}
      </span>
    </div>
  )
}
