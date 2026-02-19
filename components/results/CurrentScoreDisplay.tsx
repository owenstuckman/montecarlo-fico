"use client"

import { getTier } from "@/lib/fico/constants"

interface Props {
  score: number
}

export function CurrentScoreDisplay({ score }: Props) {
  const tier = getTier(score)

  // Gauge: map 300–850 to 0–100%
  const pct = ((score - 300) / 550) * 100

  return (
    <div className="text-center space-y-3">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Estimated FICO Score</p>
        <div
          className="text-6xl font-black tabular-nums"
          style={{ color: tier.color }}
        >
          {score}
        </div>
        <p
          className="text-sm font-semibold mt-1"
          style={{ color: tier.color }}
        >
          {tier.label}
        </p>
      </div>

      {/* Gauge bar */}
      <div className="space-y-1">
        <div className="relative h-3 rounded-full overflow-hidden bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400">
          <div
            className="absolute top-0 left-0 h-full"
            style={{ width: `${pct}%` }}
          />
          {/* Needle */}
          <div
            className="absolute top-0 h-full w-0.5 bg-gray-800 -translate-x-1/2 rounded"
            style={{ left: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>300</span>
          <span>580</span>
          <span>670</span>
          <span>740</span>
          <span>800</span>
          <span>850</span>
        </div>
      </div>
    </div>
  )
}
