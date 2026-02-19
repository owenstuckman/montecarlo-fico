"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import type { PaymentHistory } from "@/lib/fico/types"

interface Props {
  data: PaymentHistory
  onChange: {
    setOnTimePercent: (v: number) => void
    setLates30d: (v: number) => void
    setLates60d: (v: number) => void
    setLates90dPlus: (v: number) => void
    setBankruptcy: (v: boolean) => void
    setCollections: (v: boolean) => void
  }
}

function Stepper({
  label,
  value,
  onChange,
  min = 0,
  max = 20,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label className="text-sm">{label}</Label>
      <div className="flex items-center gap-2">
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
  )
}

function Toggle({
  label,
  checked,
  onChange,
  dangerous = false,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  dangerous?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <Label className="text-sm">{label}</Label>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
          checked ? (dangerous ? "bg-red-500" : "bg-primary") : "bg-muted"
        }`}
      >
        <span
          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  )
}

export function PaymentHistorySection({ data, onChange }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Payment History</CardTitle>
          <Badge variant="secondary" className="text-xs">35% weight</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm">On-time payments</Label>
            <span className="text-sm font-semibold">{data.onTimePercent}%</span>
          </div>
          <Slider
            min={50}
            max={100}
            step={1}
            value={[data.onTimePercent]}
            onValueChange={([v]) => onChange.setOnTimePercent(v)}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Late Payments</p>
          <Stepper label="30-day lates" value={data.lates30d} onChange={onChange.setLates30d} />
          <Stepper label="60-day lates" value={data.lates60d} onChange={onChange.setLates60d} />
          <Stepper label="90+ day lates" value={data.lates90dPlus} onChange={onChange.setLates90dPlus} />
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Derogatory Marks</p>
          <Toggle label="Bankruptcy" checked={data.hasBankruptcy} onChange={onChange.setBankruptcy} dangerous />
          <Toggle label="Collections" checked={data.hasCollections} onChange={onChange.setCollections} dangerous />
        </div>
      </CardContent>
    </Card>
  )
}
