export interface PaymentHistory {
  onTimePercent: number        // 0–100
  lates30d: number             // count
  lates60d: number             // count
  lates90dPlus: number         // count
  hasBankruptcy: boolean
  hasCollections: boolean
}

export interface AmountsOwed {
  totalLimit: number           // dollars
  totalBalance: number         // dollars
  accountsWithBalance: number  // count
  totalAccounts: number        // count
}

export interface CreditHistory {
  oldestAccountMonths: number  // months
  averageAccountMonths: number // months
  newestAccountMonths: number  // months
}

export interface NewCredit {
  hardInquiries: number        // in last 24 months
  newAccountsLast24m: number   // count
}

export interface CreditMix {
  hasRevolving: boolean
  hasInstallment: boolean
  hasMortgage: boolean
  hasStudentLoan: boolean
}

export interface CreditProfile {
  paymentHistory: PaymentHistory
  amountsOwed: AmountsOwed
  creditHistory: CreditHistory
  newCredit: NewCredit
  creditMix: CreditMix
}

export interface FactorScores {
  paymentHistory: number       // 0.0–1.0
  amountsOwed: number          // 0.0–1.0
  creditHistory: number        // 0.0–1.0
  newCredit: number            // 0.0–1.0
  creditMix: number            // 0.0–1.0
}

export interface ScoreResult {
  score: number                // 300–850
  factors: FactorScores
}

export interface SimulationPoint {
  month: number
  label: string
  p10: number
  p25: number
  p50: number
  p75: number
  p90: number
}

export type SimulationHorizon = 12 | 24 | 36

export interface SimulationConfig {
  horizon: SimulationHorizon
  iterations: number
}

export interface ScoreTier {
  label: string
  min: number
  max: number
  color: string
  bgColor: string
  textColor: string
}
