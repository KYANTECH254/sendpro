import { Mail, Send, TestTube2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { PageHeader } from "@/components/dashboard/page-header"
import { templates, verifiedEmails } from "@/lib/mock-data"

export default function SendEmailPage() {
  return (
    <>
      <PageHeader
        title="Send Email"
        description="Compose transactional or campaign email with a verified sender."
        actions={<><Button variant="outline"><TestTube2 /> Send test</Button><Button><Send /> Send campaign</Button></>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Email composer</CardTitle>
            <CardDescription>Simple editor for production email sends.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="from">From email</Label>
              <select id="from" className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm">
                {verifiedEmails.map((item) => (
                  <option key={item.email}>{item.email}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email-recipient">Recipient email</Label>
              <Input id="email-recipient" placeholder="customer@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="Your July invoice is ready" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="template">Template</Label>
              <select id="template" className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm">
                {templates.filter((template) => template.type === "email").map((template) => (
                  <option key={template.id}>{template.name}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="body">Message body</Label>
              <Textarea id="body" rows={12} placeholder="Hi {{name}},&#10;&#10;Your invoice is attached and ready for payment." />
              <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
                <Mail className="size-4" /> Rich text toolbar placeholder: bold, links, lists, variables and preview.
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 content-start">
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Schedule</CardTitle>
              <CardDescription>Send now or queue for later.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <label className="flex items-center gap-2 text-sm"><Checkbox /> Schedule campaign</label>
              <Input type="date" defaultValue="2026-07-08" />
              <Input type="time" defaultValue="08:30" />
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Pre-send checks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <CheckLine label="Sender verified" />
              <CheckLine label="Domain SPF passed" />
              <CheckLine label="DKIM signature active" />
              <CheckLine label="Balance available" />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

function CheckLine({ label }: { label: string }) {
  return <div className="flex justify-between"><span>{label}</span><span className="font-medium text-success">Passed</span></div>
}
