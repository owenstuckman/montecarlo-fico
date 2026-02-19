"use client"

import { useMemo } from "react"
import { runMonteCarlo } from "@/lib/fico/simulation"
import type { CreditProfile, SimulationHorizon, SimulationPoint } from "@/lib/fico/types"

export function useMonteCarloSimulation(
  profile: CreditProfile,
  horizon: SimulationHorizon
): SimulationPoint[] {
  // Memoize by serialized profile + horizon to avoid re-running 1,000 iterations
  // on every render. JSON.stringify is acceptable here since profile is small.
  const profileKey = JSON.stringify(profile)

  return useMemo(
    () => runMonteCarlo(profile, horizon, 1000),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profileKey, horizon]
  )
}
