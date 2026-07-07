import { Download, Plus, Search, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusBadge } from "@/components/status-badge"
import { contactGroups, contacts } from "@/lib/mock-data"

export default function ContactsPage() {
  return (
    <>
      <PageHeader title="Contacts" description="Manage recipients, groups, imports and subscription state." actions={<><Button variant="outline"><Upload /> Import CSV</Button><Button><Plus /> Add contact</Button></>} />
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Contact groups</CardTitle>
            <CardDescription>Saved business segments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {contactGroups.map((group) => (
              <button key={group.name} className="flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm hover:bg-muted">
                <span>{group.name}</span><span className="text-muted-foreground">{group.count.toLocaleString("en-KE")}</span>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Contact list</CardTitle>
            <CardDescription>Bulk select contacts for export, group assignment or unsubscribe.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-0">
            <div className="flex flex-col gap-2 px-6 sm:flex-row">
              <div className="relative flex-1"><Search className="absolute left-2.5 top-2 size-4 text-muted-foreground" /><Input className="pl-8" placeholder="Search name, phone or email" /></div>
              <select className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm"><option>All statuses</option><option>Active</option><option>Unsubscribed</option><option>Bounced</option></select>
              <Button variant="outline"><Download /> Export</Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow><TableHead className="w-10"><Checkbox /></TableHead><TableHead>Name</TableHead><TableHead>Phone</TableHead><TableHead>Email</TableHead><TableHead>Group</TableHead><TableHead>Status</TableHead><TableHead>Created</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell><Checkbox /></TableCell>
                    <TableCell className="font-medium">{contact.name}</TableCell>
                    <TableCell className="font-mono text-xs">{contact.phone}</TableCell>
                    <TableCell className="text-xs">{contact.email}</TableCell>
                    <TableCell>{contact.group}</TableCell>
                    <TableCell><StatusBadge status={contact.status} /></TableCell>
                    <TableCell>{contact.createdAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mx-6 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">Empty contacts state: after a new workspace signup, this area shows CSV import and add contact actions.</div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
