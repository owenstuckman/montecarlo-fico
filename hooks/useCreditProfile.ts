"use client"

import { useReducer } from "react"
import { DEFAULT_PROFILE } from "@/lib/fico/constants"
import type { CreditProfile } from "@/lib/fico/types"

type Action =
  | { type: "SET_ON_TIME_PERCENT"; value: number }
  | { type: "SET_LATES_30D"; value: number }
  | { type: "SET_LATES_60D"; value: number }
  | { type: "SET_LATES_90D_PLUS"; value: number }
  | { type: "SET_BANKRUPTCY"; value: boolean }
  | { type: "SET_COLLECTIONS"; value: boolean }
  | { type: "SET_TOTAL_LIMIT"; value: number }
  | { type: "SET_TOTAL_BALANCE"; value: number }
  | { type: "SET_ACCOUNTS_WITH_BALANCE"; value: number }
  | { type: "SET_TOTAL_ACCOUNTS"; value: number }
  | { type: "SET_OLDEST_ACCOUNT"; value: number }
  | { type: "SET_AVERAGE_ACCOUNT"; value: number }
  | { type: "SET_NEWEST_ACCOUNT"; value: number }
  | { type: "SET_HARD_INQUIRIES"; value: number }
  | { type: "SET_NEW_ACCOUNTS"; value: number }
  | { type: "SET_HAS_REVOLVING"; value: boolean }
  | { type: "SET_HAS_INSTALLMENT"; value: boolean }
  | { type: "SET_HAS_MORTGAGE"; value: boolean }
  | { type: "SET_HAS_STUDENT_LOAN"; value: boolean }
  | { type: "RESET" }

function reducer(state: CreditProfile, action: Action): CreditProfile {
  switch (action.type) {
    case "SET_ON_TIME_PERCENT":
      return { ...state, paymentHistory: { ...state.paymentHistory, onTimePercent: action.value } }
    case "SET_LATES_30D":
      return { ...state, paymentHistory: { ...state.paymentHistory, lates30d: action.value } }
    case "SET_LATES_60D":
      return { ...state, paymentHistory: { ...state.paymentHistory, lates60d: action.value } }
    case "SET_LATES_90D_PLUS":
      return { ...state, paymentHistory: { ...state.paymentHistory, lates90dPlus: action.value } }
    case "SET_BANKRUPTCY":
      return { ...state, paymentHistory: { ...state.paymentHistory, hasBankruptcy: action.value } }
    case "SET_COLLECTIONS":
      return { ...state, paymentHistory: { ...state.paymentHistory, hasCollections: action.value } }
    case "SET_TOTAL_LIMIT":
      return { ...state, amountsOwed: { ...state.amountsOwed, totalLimit: action.value } }
    case "SET_TOTAL_BALANCE":
      return { ...state, amountsOwed: { ...state.amountsOwed, totalBalance: action.value } }
    case "SET_ACCOUNTS_WITH_BALANCE":
      return { ...state, amountsOwed: { ...state.amountsOwed, accountsWithBalance: action.value } }
    case "SET_TOTAL_ACCOUNTS":
      return { ...state, amountsOwed: { ...state.amountsOwed, totalAccounts: action.value } }
    case "SET_OLDEST_ACCOUNT":
      return { ...state, creditHistory: { ...state.creditHistory, oldestAccountMonths: action.value } }
    case "SET_AVERAGE_ACCOUNT":
      return { ...state, creditHistory: { ...state.creditHistory, averageAccountMonths: action.value } }
    case "SET_NEWEST_ACCOUNT":
      return { ...state, creditHistory: { ...state.creditHistory, newestAccountMonths: action.value } }
    case "SET_HARD_INQUIRIES":
      return { ...state, newCredit: { ...state.newCredit, hardInquiries: action.value } }
    case "SET_NEW_ACCOUNTS":
      return { ...state, newCredit: { ...state.newCredit, newAccountsLast24m: action.value } }
    case "SET_HAS_REVOLVING":
      return { ...state, creditMix: { ...state.creditMix, hasRevolving: action.value } }
    case "SET_HAS_INSTALLMENT":
      return { ...state, creditMix: { ...state.creditMix, hasInstallment: action.value } }
    case "SET_HAS_MORTGAGE":
      return { ...state, creditMix: { ...state.creditMix, hasMortgage: action.value } }
    case "SET_HAS_STUDENT_LOAN":
      return { ...state, creditMix: { ...state.creditMix, hasStudentLoan: action.value } }
    case "RESET":
      return DEFAULT_PROFILE
    default:
      return state
  }
}

export function useCreditProfile() {
  const [profile, dispatch] = useReducer(reducer, DEFAULT_PROFILE)

  return {
    profile,
    dispatch,
    actions: {
      setOnTimePercent: (v: number) => dispatch({ type: "SET_ON_TIME_PERCENT", value: v }),
      setLates30d: (v: number) => dispatch({ type: "SET_LATES_30D", value: v }),
      setLates60d: (v: number) => dispatch({ type: "SET_LATES_60D", value: v }),
      setLates90dPlus: (v: number) => dispatch({ type: "SET_LATES_90D_PLUS", value: v }),
      setBankruptcy: (v: boolean) => dispatch({ type: "SET_BANKRUPTCY", value: v }),
      setCollections: (v: boolean) => dispatch({ type: "SET_COLLECTIONS", value: v }),
      setTotalLimit: (v: number) => dispatch({ type: "SET_TOTAL_LIMIT", value: v }),
      setTotalBalance: (v: number) => dispatch({ type: "SET_TOTAL_BALANCE", value: v }),
      setAccountsWithBalance: (v: number) => dispatch({ type: "SET_ACCOUNTS_WITH_BALANCE", value: v }),
      setTotalAccounts: (v: number) => dispatch({ type: "SET_TOTAL_ACCOUNTS", value: v }),
      setOldestAccount: (v: number) => dispatch({ type: "SET_OLDEST_ACCOUNT", value: v }),
      setAverageAccount: (v: number) => dispatch({ type: "SET_AVERAGE_ACCOUNT", value: v }),
      setNewestAccount: (v: number) => dispatch({ type: "SET_NEWEST_ACCOUNT", value: v }),
      setHardInquiries: (v: number) => dispatch({ type: "SET_HARD_INQUIRIES", value: v }),
      setNewAccounts: (v: number) => dispatch({ type: "SET_NEW_ACCOUNTS", value: v }),
      setHasRevolving: (v: boolean) => dispatch({ type: "SET_HAS_REVOLVING", value: v }),
      setHasInstallment: (v: boolean) => dispatch({ type: "SET_HAS_INSTALLMENT", value: v }),
      setHasMortgage: (v: boolean) => dispatch({ type: "SET_HAS_MORTGAGE", value: v }),
      setHasStudentLoan: (v: boolean) => dispatch({ type: "SET_HAS_STUDENT_LOAN", value: v }),
      reset: () => dispatch({ type: "RESET" }),
    },
  }
}
