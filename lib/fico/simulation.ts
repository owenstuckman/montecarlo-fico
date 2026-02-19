import { clamp, percentile, formatMonthLabel, deepClone } from "@/lib/utils"
import { computeFicoScore } from "./scoring"
import type { CreditProfile, SimulationPoint } from "./types"

// Mulberry32 PRNG — seedable, fast, browser-safe
function mulberry32(seed: number) {
  return function (): number {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Box-Muller transform for Gaussian random variables
function gaussian(rand: () => number, mean: number, std: number): number {
  const u1 = rand()
  const u2 = rand()
  const z = Math.sqrt(-2 * Math.log(Math.max(u1, 1e-10))) * Math.cos(2 * Math.PI * u2)
  return mean + z * std
}

function evolveProfile(profile: CreditProfile, rand: () => number, month: number): CreditProfile {
  const next = deepClone(profile)
  const ph = next.paymentHistory
  const ao = next.amountsOwed
  const ch = next.creditHistory
  const nc = next.newCredit

  // 1. Payment behavior: Bernoulli trial
  const onTimeProb = ph.onTimePercent / 100
  if (rand() > onTimeProb) {
    // Missed payment
    ph.lates30d += 1
    ph.onTimePercent = Math.max(ph.onTimePercent - 0.5, 0)
  }

  // 2. Late payment aging — 30d lates older than 24m gradually decay
  if (month > 24) {
    ph.lates30d = Math.max(0, ph.lates30d - 0.04)
  }

  // 3. Utilization drift: Gaussian random walk
  const currentUtil = ao.totalLimit > 0 ? ao.totalBalance / ao.totalLimit : 0
  const newUtil = clamp(currentUtil + gaussian(rand, -0.002, 0.03), 0, 1)
  ao.totalBalance = Math.round(newUtil * ao.totalLimit)

  // 4. Hard inquiry decay: inquiries older than 12 months fall off
  if (month > 12) {
    nc.hardInquiries = Math.max(0, nc.hardInquiries - 1 / 12)
  }

  // 5. Account aging: deterministic — all ages +1 per month
  ch.oldestAccountMonths += 1
  ch.averageAccountMonths += 1
  ch.newestAccountMonths += 1

  return next
}

export function runMonteCarlo(
  profile: CreditProfile,
  horizon: number,
  iterations: number = 1000
): SimulationPoint[] {
  // scores[month][iteration]
  const scores: number[][] = Array.from({ length: horizon + 1 }, () => [])

  for (let iter = 0; iter < iterations; iter++) {
    const seed = iter * 9973
    const rand = mulberry32(seed)
    let currentProfile = deepClone(profile)

    // Month 0 = current state
    const month0 = computeFicoScore(currentProfile).score
    scores[0].push(month0)

    for (let month = 1; month <= horizon; month++) {
      currentProfile = evolveProfile(currentProfile, rand, month)
      const result = computeFicoScore(currentProfile)
      scores[month].push(result.score)
    }
  }

  // Compute percentiles for each month
  return scores.map((monthScores, monthIdx) => {
    const sorted = [...monthScores].sort((a, b) => a - b)
    return {
      month: monthIdx,
      label: formatMonthLabel(monthIdx),
      p10: Math.round(percentile(sorted, 10)),
      p25: Math.round(percentile(sorted, 25)),
      p50: Math.round(percentile(sorted, 50)),
      p75: Math.round(percentile(sorted, 75)),
      p90: Math.round(percentile(sorted, 90)),
    }
  })
}
