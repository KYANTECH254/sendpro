import { Edit, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/dashboard/page-header"
import { templates } from "@/lib/mock-data"

export default function TemplatesPage() {
  return (
    <>
      <PageHeader title="Templates" description="Reusable SMS and email content for teams and API sends." actions={<Button><Plus /> Create template</Button>} />
      <div className="flex flex-wrap gap-2">
        {["All", "Transactional", "Marketing", "Onboarding"].map((item) => <Button key={item} variant="outline" size="sm">{item}</Button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((template) => (
          <Card key={template.id} className="shadow-none">
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div><CardTitle className="text-base">{template.name}</CardTitle><CardDescription>Updated {template.updatedAt}</CardDescription></div>
                <Badge variant="outline" className="uppercase">{template.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="min-h-16 rounded-lg border bg-muted/30 p-3 text-sm text-muted-foreground">{template.preview}</p>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{template.category}</Badge>
                <div className="flex gap-2"><Button variant="outline" size="icon-sm"><Edit /></Button><Button variant="destructive" size="icon-sm"><Trash2 /></Button></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}
