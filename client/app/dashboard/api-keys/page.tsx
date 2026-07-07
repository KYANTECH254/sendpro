import { Copy, KeyRound, RefreshCcw, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { PageHeader } from "@/components/dashboard/page-header"
import { apiKeys, apiPermissions } from "@/lib/mock-data"
import { formatNumber } from "@/lib/format"

export default function ApiKeysPage() {
  return (
    <>
      <PageHeader title="API Keys" description="Create, rotate and permission API credentials." actions={<Button><KeyRound /> Create API key</Button>} />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-4">
          {apiKeys.map((key) => (
            <Card key={key.id} className="shadow-none">
              <CardHeader>
                <CardTitle className="text-base">{key.name}</CardTitle>
                <CardDescription>Created {key.created}. Last used {key.lastUsed}.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="break-all font-mono text-xs">{key.key.slice(0, 8)}••••••••••••••••••••••••{key.key.slice(-4)}</code>
                  <Button variant="outline" size="sm"><Copy /> Copy</Button>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  {key.permissions.map((permission) => <span key={permission} className="rounded-md border px-2 py-1">{permission}</span>)}
                </div>
                <div className="flex flex-wrap gap-2"><Button variant="outline" size="sm"><RefreshCcw /> Regenerate</Button><Button variant="destructive" size="sm"><Trash2 /> Delete</Button></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="shadow-none">
          <CardHeader><CardTitle className="text-base">Permissions</CardTitle><CardDescription>Default permissions for the next key.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {apiPermissions.map((permission, index) => <label key={permission} className="flex items-center gap-2 text-sm"><Checkbox defaultChecked={index < 3} /> {permission}</label>)}
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <p className="text-muted-foreground">API usage this month</p>
              <p className="text-2xl font-semibold">{formatNumber(1372450)}</p>
              <p className="text-xs text-muted-foreground">API key copied state: show a compact success toast after copy.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
