import { ShieldCheck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { account, senderIds, teamMembers, verifiedEmails } from "@/lib/mock-data"

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Business profile, sending identity, team, security and API limits." actions={<Button>Save changes</Button>} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Business profile</CardTitle></CardHeader><CardContent className="grid gap-3"><div className="grid gap-2"><Label>Business name</Label><Input defaultValue={account.businessName} /></div><div className="grid gap-2"><Label>Support email</Label><Input defaultValue="support@acmedistributors.co.ke" /></div><div className="grid gap-2"><Label>Branding color</Label><Input defaultValue="#1f3a66" /></div></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">Notification settings</CardTitle></CardHeader><CardContent className="space-y-3"><Toggle label="Low balance alerts" /><Toggle label="Delivery failure digest" /><Toggle label="Payment receipts" /><Toggle label="Weekly usage report" /></CardContent></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ListCard title="Sender IDs" rows={senderIds.map((item) => [item.id, item.status])} />
        <ListCard title="Verified emails" rows={verifiedEmails.map((item) => [item.email, item.status])} />
      </div>
      <Card className="shadow-none">
        <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Users /> Team members</CardTitle><CardDescription>Manage dashboard access.</CardDescription></CardHeader>
        <CardContent className="px-0"><Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead></TableRow></TableHeader><TableBody>{teamMembers.map((member) => <TableRow key={member.email}><TableCell>{member.name}</TableCell><TableCell>{member.email}</TableCell><TableCell>{member.role}</TableCell></TableRow>)}</TableBody></Table></CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-none"><CardHeader><CardTitle className="flex items-center gap-2 text-base"><ShieldCheck /> Security settings</CardTitle></CardHeader><CardContent className="space-y-3"><label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked /> Two-factor authentication</label><label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked /> Require strong passwords</label><label className="flex items-center gap-2 text-sm"><Checkbox /> Restrict by IP address</label></CardContent></Card>
        <Card className="shadow-none"><CardHeader><CardTitle className="text-base">API rate limit settings</CardTitle><CardDescription>Applied to production API keys.</CardDescription></CardHeader><CardContent className="grid gap-3"><div className="grid gap-2"><Label>Requests per minute</Label><Input defaultValue="3000" /></div><div className="grid gap-2"><Label>Webhook retry attempts</Label><Input defaultValue="5" /></div></CardContent></Card>
      </div>
    </>
  )
}

function Toggle({ label }: { label: string }) {
  return <div className="flex items-center justify-between gap-3 text-sm"><span>{label}</span><Switch defaultChecked /></div>
}

function ListCard({ title, rows }: { title: string; rows: string[][] }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader><CardContent className="space-y-2">{rows.map(([label, status]) => <div key={label} className="flex items-center justify-between rounded-lg border p-3 text-sm"><span>{label}</span><StatusBadge status={status} /></div>)}</CardContent></Card>
}
