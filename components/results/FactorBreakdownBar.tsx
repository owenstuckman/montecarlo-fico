"use client"

import { FICO_WEIGHTS } from "@/lib/fico/constants"
import type { FactorScores } from "@/lib/fico/types"

interface Props {
  factors: FactorScores
}

interface FactorRow {
  key: keyof FactorScores
  label: string
  weight: number
  color: string
}

const FACTORS: FactorRow[] = [
  { key: "paymentHistory", label: "Payment History", weight: FICO_WEIGHTS.paymentHistory, color: "#3b82f6" },
  { key: "amountsOwed",    label: "Amounts Owed",    weight: FICO_WEIGHTS.amountsOwed,    color: "#8b5cf6" },
  { key: "creditHistory",  label: "Credit History",  weight: FICO_WEIGHTS.creditHistory,  color: "#22c55e" },
  { key: "newCredit",      label: "New Credit",      weight: FICO_WEIGHTS.newCredit,      color: "#f97316" },
  { key: "creditMix",      label: "Credit Mix",      weight: FICO_WEIGHTS.creditMix,      color: "#ec4899" },
]

function barColor(raw: number): string {
  if (raw >= 0.8) return "#22c55e"
  if (raw >= 0.6) return "#84cc16"
  if (raw >= 0.4) return "#eab308"
  if (raw >= 0.2) return "#f97316"
  return "#ef4444"
}

export function FactorBreakdownBar({ factors }: Props) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Factor Breakdown</p>
      {FACTORS.map(({ key, label, weight }) => {
        const raw = factors[key]
        const contribution = raw * weight
        const widthPct = raw * 100

        return (
          <div key={key} className="space-y-0.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium tabular-nums">
                {Math.round(widthPct)}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: barColor(raw),
                }}
              />
            </div>
            <div className="text-right text-xs text-muted-foreground">
              {(weight * 100).toFixed(0)}% weight · {(contribution * 550).toFixed(0)} pts
            </div>
          </div>
        )
      })}
    </div>
  )
}
