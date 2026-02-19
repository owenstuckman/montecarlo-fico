"use client"

import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts"
import { useDarkMode } from "@/hooks/useDarkMode"
import { TIER_BOUNDARIES, SCORE_TIERS } from "@/lib/fico/constants"
import type { SimulationPoint } from "@/lib/fico/types"

interface Props {
  data: SimulationPoint[]
}

// Custom tooltip
function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  const p10 = payload.find(p => p.name === "p10")?.value
  const p50 = payload.find(p => p.name === "p50")?.value
  const p90 = payload.find(p => p.name === "p90")?.value

  return (
    <div className="bg-background border border-border rounded-lg shadow-lg p-3 text-sm space-y-1">
      <p className="font-semibold text-foreground">{label}</p>
      <div className="space-y-0.5">
        <p className="text-muted-foreground">90th pct: <span className="font-medium text-foreground">{p90}</span></p>
        <p className="text-foreground font-semibold">Median: {p50}</p>
        <p className="text-muted-foreground">10th pct: <span className="font-medium text-foreground">{p10}</span></p>
      </div>
    </div>
  )
}

// Transform: for Area stacking we need floor + width
function transformData(data: SimulationPoint[]) {
  return data.map(d => ({
    ...d,
    // Outer band p10–p90: floor=p10, width=p90-p10
    outerFloor: d.p10,
    outerWidth: d.p90 - d.p10,
    // Inner band p25–p75: floor=p25, width=p75-p25
    innerFloor: d.p25,
    innerWidth: d.p75 - d.p25,
  }))
}

export function MonteCarloChart({ data }: Props) {
  const dark = useDarkMode()
  const borderColor = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"
  const mutedColor  = dark ? "#a1a1aa" : "#71717a"

  if (data.length === 0) return null

  const chartData = transformData(data)

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={chartData} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={borderColor} opacity={0.5} />

          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: mutedColor }}
            tickLine={false}
            axisLine={{ stroke: borderColor }}
            interval="preserveStartEnd"
          />

          <YAxis
            domain={[300, 850]}
            tick={{ fontSize: 11, fill: mutedColor }}
            tickLine={false}
            axisLine={false}
            ticks={[300, 400, 500, 580, 670, 740, 800, 850]}
            width={38}
          />

          <Tooltip content={<CustomTooltip />} />

          {/* FICO tier reference lines */}
          {TIER_BOUNDARIES.map((boundary) => {
            const tier = SCORE_TIERS.find(t => t.min === boundary)
            return (
              <ReferenceLine
                key={boundary}
                y={boundary}
                stroke={tier?.color ?? "#999"}
                strokeDasharray="4 4"
                strokeWidth={1}
                label={{ value: boundary.toString(), position: "insideLeft", fontSize: 10, fill: tier?.color }}
              />
            )
          })}

          {/* Outer confidence band p10–p90 (transparent floor, colored width) */}
          <Area
            dataKey="outerFloor"
            stroke="none"
            fill="transparent"
            stackId="outer"
            legendType="none"
            isAnimationActive={false}
          />
          <Area
            dataKey="outerWidth"
            stroke="none"
            fill="#6366f1"
            fillOpacity={0.10}
            stackId="outer"
            name="p10-p90"
            legendType="none"
            isAnimationActive={false}
          />

          {/* Inner confidence band p25–p75 */}
          <Area
            dataKey="innerFloor"
            stroke="none"
            fill="transparent"
            stackId="inner"
            legendType="none"
            isAnimationActive={false}
          />
          <Area
            dataKey="innerWidth"
            stroke="none"
            fill="#6366f1"
            fillOpacity={0.20}
            stackId="inner"
            name="p25-p75"
            legendType="none"
            isAnimationActive={false}
          />

          {/* Bound lines */}
          <Line
            dataKey="p10"
            stroke="#6366f1"
            strokeWidth={1}
            strokeDasharray="4 4"
            dot={false}
            name="p10"
            isAnimationActive={false}
          />
          <Line
            dataKey="p90"
            stroke="#6366f1"
            strokeWidth={1}
            strokeDasharray="4 4"
            dot={false}
            name="p90"
            isAnimationActive={false}
          />

          {/* Median line */}
          <Line
            dataKey="p50"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={false}
            name="p50"
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center mt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-0.5 bg-indigo-500" />
          <span>Median (p50)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-3 bg-indigo-500/20 rounded" />
          <span>25th–75th pct</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-3 bg-indigo-500/10 rounded" />
          <span>10th–90th pct</span>
        </div>
      </div>
    </div>
  )
}
