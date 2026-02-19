"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTier } from "@/lib/fico/constants"
import type { SimulationPoint } from "@/lib/fico/types"

interface Props {
  finalPoint: SimulationPoint
  currentScore: number
  horizon: number
}

interface InsightCard {
  label: string
  percentile: string
  score: number
  description: string
}

export function ScoreInsightCards({ finalPoint, currentScore, horizon }: Props) {
  const cards: InsightCard[] = [
    {
      label: "Pessimistic",
      percentile: "10th percentile",
      score: finalPoint.p10,
      description: "Worst 10% of simulated outcomes",
    },
    {
      label: "Expected",
      percentile: "50th percentile",
      score: finalPoint.p50,
      description: "Median of all simulated outcomes",
    },
    {
      label: "Optimistic",
      percentile: "90th percentile",
      score: finalPoint.p90,
      description: "Best 10% of simulated outcomes",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const tier = getTier(card.score)
        const delta = card.score - currentScore
        const deltaStr = delta >= 0 ? `+${delta}` : `${delta}`

        return (
          <Card key={card.label} className="text-center">
            <CardContent className="pt-5 pb-4 space-y-2">
              <p className="text-xs text-muted-foreground font-medium">{card.label}</p>
              <div
                className="text-4xl font-black tabular-nums"
                style={{ color: tier.color }}
              >
                {card.score}
              </div>
              <Badge
                className={`text-xs ${tier.bgColor} ${tier.textColor} border-0`}
              >
                {tier.label}
              </Badge>
              <p className="text-xs text-muted-foreground">{card.percentile}</p>
              <p className="text-xs text-muted-foreground">
                {deltaStr} pts in {horizon}mo
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
