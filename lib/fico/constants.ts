import type { CreditProfile, ScoreTier } from "./types"

export const FICO_WEIGHTS = {
  paymentHistory: 0.35,
  amountsOwed: 0.30,
  creditHistory: 0.15,
  newCredit: 0.10,
  creditMix: 0.10,
} as const

export const SCORE_TIERS: ScoreTier[] = [
  { label: "Poor",        min: 300, max: 579, color: "#ef4444", bgColor: "bg-red-100",    textColor: "text-red-700"    },
  { label: "Fair",        min: 580, max: 669, color: "#f97316", bgColor: "bg-orange-100", textColor: "text-orange-700" },
  { label: "Good",        min: 670, max: 739, color: "#eab308", bgColor: "bg-yellow-100", textColor: "text-yellow-700" },
  { label: "Very Good",   min: 740, max: 799, color: "#22c55e", bgColor: "bg-green-100",  textColor: "text-green-700"  },
  { label: "Exceptional", min: 800, max: 850, color: "#3b82f6", bgColor: "bg-blue-100",   textColor: "text-blue-700"   },
]

export const TIER_BOUNDARIES = [580, 670, 740, 800]

export function getTier(score: number): ScoreTier {
  return SCORE_TIERS.find(t => score >= t.min && score <= t.max) ?? SCORE_TIERS[0]
}

export const DEFAULT_PROFILE: CreditProfile = {
  paymentHistory: {
    onTimePercent: 97,
    lates30d: 0,
    lates60d: 0,
    lates90dPlus: 0,
    hasBankruptcy: false,
    hasCollections: false,
  },
  amountsOwed: {
    totalLimit: 15000,
    totalBalance: 3000,
    accountsWithBalance: 1,
    totalAccounts: 3,
  },
  creditHistory: {
    oldestAccountMonths: 84,   // 7 years
    averageAccountMonths: 48,  // 4 years
    newestAccountMonths: 18,   // 18 months
  },
  newCredit: {
    hardInquiries: 1,
    newAccountsLast24m: 1,
  },
  creditMix: {
    hasRevolving: true,
    hasInstallment: true,
    hasMortgage: false,
    hasStudentLoan: false,
  },
}

export const SIMULATION_DEFAULTS = {
  iterations: 1000,
  horizon: 24 as const,
}
