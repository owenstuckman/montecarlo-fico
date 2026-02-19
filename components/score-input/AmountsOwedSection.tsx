"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { getUtilization } from "@/lib/fico/scoring"
import type { AmountsOwed } from "@/lib/fico/types"

interface Props {
  data: AmountsOwed
  onChange: {
    setTotalLimit: (v: number) => void
    setTotalBalance: (v: number) => void
    setAccountsWithBalance: (v: number) => void
    setTotalAccounts: (v: number) => void
  }
}

function CurrencyInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  const [inputValue, setInputValue] = useState(String(value))
  // Track the last value we committed so we can distinguish external resets
  // from our own onChange updates
  const committedRef = useRef(value)

  useEffect(() => {
    if (value !== committedRef.current) {
      setInputValue(String(value))
      committedRef.current = value
    }
  }, [value])

  return (
    <div className="space-y-1.5">
      <Label className="text-sm">{label}</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
        <Input
          type="text"
          inputMode="numeric"
          value={inputValue}
          onChange={(e) => {
            const raw = e.target.value
            setInputValue(raw)
            const v = parseFloat(raw)
            if (!isNaN(v) && v >= 0) {
              committedRef.current = v
              onChange(v)
            }
          }}
          onBlur={() => {
            const v = parseFloat(inputValue)
            if (isNaN(v) || v < 0) {
              setInputValue(String(committedRef.current))
            } else {
              setInputValue(String(v))
            }
          }}
          className="pl-7"
        />
      </div>
    </div>
  )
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

function utilizationColor(util: number): string {
  if (util <= 0.10) return "bg-blue-100 text-blue-700"
  if (util <= 0.30) return "bg-green-100 text-green-700"
  if (util <= 0.50) return "bg-yellow-100 text-yellow-700"
  if (util <= 0.75) return "bg-orange-100 text-orange-700"
  return "bg-red-100 text-red-700"
}

export function AmountsOwedSection({ data, onChange }: Props) {
  const util = getUtilization(data)
  const utilPct = Math.round(util * 100)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Amounts Owed</CardTitle>
          <Badge variant="secondary" className="text-xs">30% weight</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <CurrencyInput label="Total credit limit" value={data.totalLimit} onChange={onChange.setTotalLimit} />
          <CurrencyInput label="Total balances" value={data.totalBalance} onChange={onChange.setTotalBalance} />
        </div>

        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2">
          <span className="text-sm text-muted-foreground">Credit utilization</span>
          <Badge className={utilizationColor(util)}>
            {utilPct}%
          </Badge>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Account Distribution</p>
          <Stepper
            label="Accounts with balance"
            value={data.accountsWithBalance}
            onChange={onChange.setAccountsWithBalance}
            max={data.totalAccounts}
          />
          <Stepper
            label="Total accounts"
            value={data.totalAccounts}
            onChange={(v) => {
              onChange.setTotalAccounts(v)
              if (data.accountsWithBalance > v) onChange.setAccountsWithBalance(v)
            }}
            min={1}
          />
        </div>
      </CardContent>
    </Card>
  )
}
