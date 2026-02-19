# FICO Score Simulator

An interactive browser-based tool for estimating your FICO score and projecting it forward using Monte Carlo simulation. All computation runs locally — no data leaves your browser.

## What it does

Enter your credit profile across the five standard FICO factors:

| Factor | Weight |
|---|---|
| Payment History | 35% |
| Amounts Owed | 30% |
| Credit History Length | 15% |
| New Credit | 10% |
| Credit Mix | 10% |

The app computes an estimated score in real time and runs 1,000 simulated paths over a 12, 24, or 36-month horizon to show a range of likely score outcomes.

## Stack

- [Next.js 16](https://nextjs.org) / React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) components
- [Recharts](https://recharts.org) for the simulation chart
- TypeScript throughout

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
lib/fico/
  types.ts        # CreditProfile shape and simulation types
  constants.ts    # Default profile values
  scoring.ts      # FICO score computation
  simulation.ts   # Monte Carlo engine

hooks/
  useCreditProfile.ts       # Profile state (useReducer)
  useMonteCarloSimulation.ts # Memoized simulation runner
  useDebounce.ts            # Debounces profile changes before score recalculation

components/
  score-input/   # Input sections (one per FICO factor)
  results/       # Score display, factor breakdown, chart, insight cards
```
