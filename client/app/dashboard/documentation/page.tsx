import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { errorCodes } from "@/lib/mock-data"

const curlExample = `curl -X POST https://api.sendpro.co.ke/api/v1/sms/send \\
  -H "Authorization: Bearer sk_live_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{"to":"+254712345678","message":"Your OTP is 480912","sender_id":"ACMEDIST"}'`

const jsExample = `await fetch("https://api.sendpro.co.ke/api/v1/email/send", {
  method: "POST",
  headers: { Authorization: "Bearer sk_live_xxx", "Content-Type": "application/json" },
  body: JSON.stringify({ to: "customer@example.com", subject: "Invoice ready", html: "<p>Hello</p>" })
})`

const phpExample = `$client = new GuzzleHttp\\Client();
$client->post("https://api.sendpro.co.ke/api/v1/messages/MSG-A1B2C3", [
  "headers" => ["Authorization" => "Bearer sk_live_xxx"]
]);`

export default function DocumentationPage() {
  return (
    <>
      <PageHeader title="API Documentation" description="Developer reference for SendPro REST APIs and webhook payloads." />
      <div className="grid gap-4 xl:grid-cols-[260px_1fr]">
        <Card className="shadow-none">
          <CardHeader><CardTitle className="text-base">Endpoints</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {["POST /api/v1/sms/send", "POST /api/v1/email/send", "GET /api/v1/messages/{id}", "GET /api/v1/balance", "POST /api/v1/contacts", "POST /api/v1/webhooks"].map((endpoint) => <div key={endpoint} className="rounded-md border px-2 py-1 font-mono text-xs">{endpoint}</div>)}
          </CardContent>
        </Card>
        <div className="grid gap-4">
          <DocCard title="Authentication" description="Send your API key as a bearer token on every request.">
            <p className="text-sm">Base URL: <code className="font-mono">https://api.sendpro.co.ke</code></p>
            <Code>{`Authorization: Bearer sk_live_xxx`}</Code>
          </DocCard>
          <DocCard title="Send SMS endpoint"><Code>{curlExample}</Code></DocCard>
          <DocCard title="Send Email endpoint"><Code>{jsExample}</Code></DocCard>
          <DocCard title="Get delivery status endpoint"><Code>{phpExample}</Code></DocCard>
          <DocCard title="Webhook payload example"><Code>{`{
  "event": "sms.delivered",
  "message_id": "MSG-A1B2C3",
  "recipient": "+254712345678",
  "status": "delivered",
  "delivered_at": "2026-07-06T09:42:11+03:00"
}`}</Code></DocCard>
          <Card className="shadow-none">
            <CardHeader><CardTitle className="text-base">Error codes</CardTitle><CardDescription>Common API responses.</CardDescription></CardHeader>
            <CardContent className="px-0">
              <Table><TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Meaning</TableHead><TableHead>Description</TableHead></TableRow></TableHeader><TableBody>{errorCodes.map((error) => <TableRow key={error.code}><TableCell className="font-mono">{error.code}</TableCell><TableCell>{error.meaning}</TableCell><TableCell>{error.description}</TableCell></TableRow>)}</TableBody></Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

function DocCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="text-base">{title}</CardTitle>{description && <CardDescription>{description}</CardDescription>}</CardHeader><CardContent className="space-y-3">{children}</CardContent></Card>
}

function Code({ children }: { children: string }) {
  return <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100"><code>{children}</code></pre>
}
