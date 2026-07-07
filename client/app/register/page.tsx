"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/components/ui/field"
import { AuthShell } from "@/components/auth/auth-shell"

export default function RegisterPage() {
  const router = useRouter()

  return (
    <AuthShell
      title="Create your account"
      description="Start sending SMS and email in minutes"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <Card>
        <CardContent className="pt-6">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push("/dashboard")
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="business">Business name</FieldLabel>
                <Input id="business" placeholder="Acme Distributors Ltd" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Work email</FieldLabel>
                <Input id="email" type="email" placeholder="you@company.co.ke" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input id="password" type="password" placeholder="••••••••" required />
                <FieldDescription>
                  Use at least 8 characters with a number and a symbol.
                </FieldDescription>
              </Field>
              <Button type="submit" className="w-full">
                Create account
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  )
}
