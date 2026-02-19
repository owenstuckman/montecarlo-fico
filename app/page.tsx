"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PaymentHistorySection } from "@/components/score-input/PaymentHistorySection"
import { AmountsOwedSection } from "@/components/score-input/AmountsOwedSection"
import { CreditHistorySection } from "@/components/score-input/CreditHistorySection"
import { NewCreditSection } from "@/components/score-input/NewCreditSection"
import { CreditMixSection } from "@/components/score-input/CreditMixSection"
import { CurrentScoreDisplay } from "@/components/results/CurrentScoreDisplay"
import { FactorBreakdownBar } from "@/components/results/FactorBreakdownBar"
import { MonteCarloChart } from "@/components/results/MonteCarloChart"
import { ScoreInsightCards } from "@/components/results/ScoreInsightCards"
import { useCreditProfile } from "@/hooks/useCreditProfile"
import { useMonteCarloSimulation } from "@/hooks/useMonteCarloSimulation"
import { computeFicoScore } from "@/lib/fico/scoring"
import type { SimulationHorizon } from "@/lib/fico/types"

const HORIZONS: SimulationHorizon[] = [12, 24, 36]

export default function Home() {
  const { profile, actions } = useCreditProfile()
  const [horizon, setHorizon] = useState<SimulationHorizon>(24)

  const { score, factors } = computeFicoScore(profile)
  const simulationData = useMonteCarloSimulation(profile, horizon)
  const finalPoint = simulationData[simulationData.length - 1]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">FICO Score Simulator</h1>
            <p className="text-xs text-muted-foreground">
              Estimate your credit score and project it with Monte Carlo simulation
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={actions.reset}>
            Reset to defaults
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">

          {/* Left: input sections */}
          <div className="space-y-4">
            <PaymentHistorySection
              data={profile.paymentHistory}
              onChange={{
                setOnTimePercent: actions.setOnTimePercent,
                setLates30d: actions.setLates30d,
                setLates60d: actions.setLates60d,
                setLates90dPlus: actions.setLates90dPlus,
                setBankruptcy: actions.setBankruptcy,
                setCollections: actions.setCollections,
              }}
            />
            <AmountsOwedSection
              data={profile.amountsOwed}
              onChange={{
                setTotalLimit: actions.setTotalLimit,
                setTotalBalance: actions.setTotalBalance,
                setAccountsWithBalance: actions.setAccountsWithBalance,
                setTotalAccounts: actions.setTotalAccounts,
              }}
            />
            <CreditHistorySection
              data={profile.creditHistory}
              onChange={{
                setOldestAccount: actions.setOldestAccount,
                setAverageAccount: actions.setAverageAccount,
                setNewestAccount: actions.setNewestAccount,
              }}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NewCreditSection
                data={profile.newCredit}
                onChange={{
                  setHardInquiries: actions.setHardInquiries,
                  setNewAccounts: actions.setNewAccounts,
                }}
              />
              <CreditMixSection
                data={profile.creditMix}
                onChange={{
                  setHasRevolving: actions.setHasRevolving,
                  setHasInstallment: actions.setHasInstallment,
                  setHasMortgage: actions.setHasMortgage,
                  setHasStudentLoan: actions.setHasStudentLoan,
                }}
              />
            </div>
          </div>

          {/* Right: live score panel (sticky) */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <CurrentScoreDisplay score={score} />
                <div className="border-t border-border pt-4">
                  <FactorBreakdownBar factors={factors} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Monte Carlo section (full width below) */}
        <div className="mt-8 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle>Monte Carlo Simulation</CardTitle>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    1,000 simulated paths · {horizon}-month horizon
                  </p>
                </div>
                {/* Horizon selector */}
                <div className="flex gap-1">
                  {HORIZONS.map((h) => (
                    <Button
                      key={h}
                      variant={horizon === h ? "default" : "outline"}
                      size="sm"
                      onClick={() => setHorizon(h)}
                      className="w-16"
                    >
                      {h}mo
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <MonteCarloChart data={simulationData} />
              {finalPoint && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    Projected score at month {horizon}
                  </p>
                  <ScoreInsightCards
                    finalPoint={finalPoint}
                    currentScore={score}
                    horizon={horizon}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center pb-4">
            This is an educational estimate only. Actual FICO scores depend on your full credit report and
            FICO&apos;s proprietary algorithms. All computation runs in your browser — no data is sent to any server.
          </p>
        </div>
      </main>
    </div>
  )
}
