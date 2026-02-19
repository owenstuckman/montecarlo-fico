"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import type { CreditHistory } from "@/lib/fico/types"

interface Props {
  data: CreditHistory
  onChange: {
    setOldestAccount: (v: number) => void
    setAverageAccount: (v: number) => void
    setNewestAccount: (v: number) => void
  }
}

function monthsToYearsLabel(months: number): string {
  const years = Math.floor(months / 12)
  const mo = months % 12
  if (years === 0) return `${mo}mo`
  if (mo === 0) return `${years}yr`
  return `${years}yr ${mo}mo`
}

function AgeSlider({
  label,
  months,
  onChange,
  max = 360,
}: {
  label: string
  months: number
  onChange: (v: number) => void
  max?: number
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label className="text-sm">{label}</Label>
        <span className="text-sm font-semibold">{monthsToYearsLabel(months)}</span>
      </div>
      <Slider
        min={0}
        max={max}
        step={1}
        value={[months]}
        onValueChange={([v]) => onChange(v)}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>0</span>
        <span>{monthsToYearsLabel(max)}</span>
      </div>
    </div>
  )
}

export function CreditHistorySection({ data, onChange }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Credit History Length</CardTitle>
          <Badge variant="secondary" className="text-xs">15% weight</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <AgeSlider
          label="Oldest account age"
          months={data.oldestAccountMonths}
          onChange={onChange.setOldestAccount}
          max={360}
        />
        <AgeSlider
          label="Average account age"
          months={data.averageAccountMonths}
          onChange={onChange.setAverageAccount}
          max={240}
        />
        <AgeSlider
          label="Newest account age"
          months={data.newestAccountMonths}
          onChange={onChange.setNewestAccount}
          max={120}
        />
        {data.newestAccountMonths < 6 && (
          <p className="text-xs text-orange-600 bg-orange-50 rounded px-2 py-1.5">
            Accounts opened in the last 6 months reduce your score.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
