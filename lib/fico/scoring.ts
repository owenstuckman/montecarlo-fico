import { clamp } from "@/lib/utils"
import { FICO_WEIGHTS } from "./constants"
import type { CreditProfile, FactorScores, ScoreResult } from "./types"

// Factor 1: Payment History (35%)
function scorePaymentHistory(ph: CreditProfile["paymentHistory"]): number {
  let raw = ph.onTimePercent / 100

  // Late payment penalties
  raw -= ph.lates30d * 0.08
  raw -= ph.lates60d * 0.13
  raw -= ph.lates90dPlus * 0.18

  // Major derogatory marks
  if (ph.hasBankruptcy) raw -= 0.40
  if (ph.hasCollections) raw -= 0.20

  return clamp(raw, 0, 1)
}

// Factor 2: Amounts Owed (30%)
function scoreAmountsOwed(ao: CreditProfile["amountsOwed"]): number {
  const util = ao.totalLimit > 0 ? ao.totalBalance / ao.totalLimit : 1

  // Piecewise linear utilization score
  let utilizationScore: number
  if (util <= 0.10) {
    utilizationScore = 0.90 + (1.00 - 0.90) * (1 - util / 0.10)
  } else if (util <= 0.30) {
    utilizationScore = 0.70 + (0.90 - 0.70) * (1 - (util - 0.10) / 0.20)
  } else if (util <= 0.50) {
    utilizationScore = 0.40 + (0.70 - 0.40) * (1 - (util - 0.30) / 0.20)
  } else if (util <= 0.75) {
    utilizationScore = 0.15 + (0.40 - 0.15) * (1 - (util - 0.50) / 0.25)
  } else {
    utilizationScore = 0 + 0.15 * (1 - clamp((util - 0.75) / 0.25, 0, 1))
  }

  // Secondary penalty: proportion of accounts with balances
  const accountBalanceProportion =
    ao.totalAccounts > 0 ? ao.accountsWithBalance / ao.totalAccounts : 0
  const balancePenalty = accountBalanceProportion * 0.10

  return clamp(utilizationScore - balancePenalty, 0, 1)
}

// Factor 3: Credit History Length (15%)
function scoreCreditHistory(ch: CreditProfile["creditHistory"]): number {
  const oldestScore = Math.min(ch.oldestAccountMonths / 240, 1.0)
  const averageScore = Math.min(ch.averageAccountMonths / 84, 1.0)

  let combined = 0.40 * oldestScore + 0.60 * averageScore

  // Penalty if newest account is very recent
  if (ch.newestAccountMonths < 6) {
    combined -= 0.10
  }

  return clamp(combined, 0, 1)
}

// Factor 4: New Credit (10%)
function scoreNewCredit(nc: CreditProfile["newCredit"]): number {
  const inquiryPenalty = Math.min(nc.hardInquiries, 5) * 0.09
  const newAccountPenalty = Math.min(nc.newAccountsLast24m, 6) * 0.03

  return clamp(1 - inquiryPenalty - newAccountPenalty, 0, 1)
}

// Factor 5: Credit Mix (10%)
function scoreCreditMix(cm: CreditProfile["creditMix"]): number {
  const types = [cm.hasRevolving, cm.hasInstallment, cm.hasMortgage, cm.hasStudentLoan].filter(Boolean).length
  const scores: Record<number, number> = { 0: 0.20, 1: 0.40, 2: 0.70, 3: 0.85, 4: 1.00 }
  return scores[types] ?? 0.20
}

export function computeFicoScore(profile: CreditProfile): ScoreResult {
  const factors: FactorScores = {
    paymentHistory: scorePaymentHistory(profile.paymentHistory),
    amountsOwed: scoreAmountsOwed(profile.amountsOwed),
    creditHistory: scoreCreditHistory(profile.creditHistory),
    newCredit: scoreNewCredit(profile.newCredit),
    creditMix: scoreCreditMix(profile.creditMix),
  }

  const weightedSum =
    factors.paymentHistory * FICO_WEIGHTS.paymentHistory +
    factors.amountsOwed * FICO_WEIGHTS.amountsOwed +
    factors.creditHistory * FICO_WEIGHTS.creditHistory +
    factors.newCredit * FICO_WEIGHTS.newCredit +
    factors.creditMix * FICO_WEIGHTS.creditMix

  const score = clamp(300 + Math.round(weightedSum * 550), 300, 850)

  return { score, factors }
}

export function getUtilization(ao: CreditProfile["amountsOwed"]): number {
  return ao.totalLimit > 0 ? ao.totalBalance / ao.totalLimit : 0
}
