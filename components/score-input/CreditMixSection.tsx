"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import type { CreditMix } from "@/lib/fico/types"

interface Props {
  data: CreditMix
  onChange: {
    setHasRevolving: (v: boolean) => void
    setHasInstallment: (v: boolean) => void
    setHasMortgage: (v: boolean) => void
    setHasStudentLoan: (v: boolean) => void
  }
}

interface AccountType {
  key: keyof CreditMix
  label: string
  description: string
  checked: boolean
  setter: (v: boolean) => void
}

function CheckItem({ label, description, checked, onChange }: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <div className="mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
            checked ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"
          }`}
        >
          {checked && (
            <svg className="w-2.5 h-2.5 text-primary-foreground" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium leading-none">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
    </label>
  )
}

const scoreLabels: Record<number, { label: string; color: string }> = {
  0: { label: "0.20 factor", color: "text-red-600" },
  1: { label: "0.40 factor", color: "text-orange-600" },
  2: { label: "0.70 factor", color: "text-yellow-600" },
  3: { label: "0.85 factor", color: "text-green-600" },
  4: { label: "1.00 factor", color: "text-blue-600" },
}

export function CreditMixSection({ data, onChange }: Props) {
  const typeCount = [data.hasRevolving, data.hasInstallment, data.hasMortgage, data.hasStudentLoan].filter(Boolean).length
  const { label, color } = scoreLabels[typeCount]

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Credit Mix</CardTitle>
          <Badge variant="secondary" className="text-xs">10% weight</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <CheckItem
          label="Revolving credit"
          description="Credit cards, HELOCs"
          checked={data.hasRevolving}
          onChange={onChange.setHasRevolving}
        />
        <CheckItem
          label="Installment loans"
          description="Auto loans, personal loans"
          checked={data.hasInstallment}
          onChange={onChange.setHasInstallment}
        />
        <CheckItem
          label="Mortgage"
          description="Home purchase or refinance"
          checked={data.hasMortgage}
          onChange={onChange.setHasMortgage}
        />
        <CheckItem
          label="Student loans"
          description="Federal or private student debt"
          checked={data.hasStudentLoan}
          onChange={onChange.setHasStudentLoan}
        />

        <div className="pt-2 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{typeCount} account type{typeCount !== 1 ? "s" : ""}</span>
          <span className={`text-xs font-semibold ${color}`}>{label}</span>
        </div>
      </CardContent>
    </Card>
  )
}
