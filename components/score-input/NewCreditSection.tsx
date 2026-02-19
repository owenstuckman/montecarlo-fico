"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import type { NewCredit } from "@/lib/fico/types"

interface Props {
  data: NewCredit
  onChange: {
    setHardInquiries: (v: number) => void
    setNewAccounts: (v: number) => void
  }
}

function Stepper({
  label,
  description,
  value,
  onChange,
  min = 0,
  max,
}: {
  label: string
  description?: string
  value: number
  onChange: (v: number) => void
  min?: number
  max: number
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Label className="text-sm">{label}</Label>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onChange(Math.max(min, value - 1))}
            className="w-7 h-7 rounded border border-border flex items-center justify-center text-sm hover:bg-muted transition-colors"
          >
            −
          </button>
          <span className="w-6 text-center text-sm font-medium">{value}</span>
          <button
            onClick={() => onChange(Math.min(max, value + 1))}
            className="w-7 h-7 rounded border border-border flex items-center justify-center text-sm hover:bg-muted transition-colors"
          >
            +
          </button>
        </div>
      </div>
      {value >= max && (
        <p className="text-xs text-muted-foreground">Max reached — further inquiries don&apos;t add more penalty</p>
      )}
    </div>
  )
}

export function NewCreditSection({ data, onChange }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">New Credit</CardTitle>
          <Badge variant="secondary" className="text-xs">10% weight</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Stepper
          label="Hard inquiries"
          description="In the last 24 months"
          value={data.hardInquiries}
          onChange={onChange.setHardInquiries}
          max={10}
        />
        <Stepper
          label="New accounts opened"
          description="In the last 24 months"
          value={data.newAccountsLast24m}
          onChange={onChange.setNewAccounts}
          max={10}
        />
        <p className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1.5">
          FICO caps the penalty at 5 hard inquiries and 6 new accounts.
        </p>
      </CardContent>
    </Card>
  )
}
