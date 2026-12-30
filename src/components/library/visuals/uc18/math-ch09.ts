/** UC18 chapter 9 — labor market and the natural rate: pure maths for f9-1 … i9-2 (parity in __tests__/uc18-ch09-math.test.ts). */

/* ───────── f9-1: 2010 US population, labor force, employment (millions) ───────── */

export const US2010 = { population: 308.7, surveyed: 237.8, outOfLaborForce: 84.0, laborForce: 153.8, employed: 139.0, unemployed: 14.8 } as const

export function us2010Derived() {
  const d = US2010
  return {
    unemploymentRate: d.unemployed / d.laborForce,
    participation: d.laborForce / d.surveyed,
    employmentPopulation: d.employed / d.surveyed,
    notSurveyed: d.population - d.surveyed,
  }
}

/* ───────── i9-1: flows into and out of unemployment ───────── */

export interface Flows {
  /** Monthly separation rate s. */
  s: number
  /** Monthly job-finding rate f. */
  f: number
  /** Initial unemployment rate (fraction). */
  u0: number
}
export const BASE_FLOWS: Flows = { s: 0.02, f: 0.25, u0: 0.05 }

/** Steady state s/(s + f). */
export const steadyState = (s: number, f: number): number => s / (s + f)
/** Monthly factor 1 − s − f of the gap's decay. */
export const shrinkFactor = (s: number, f: number): number => 1 - s - f
/** Path u(0..months) of u(t+1) = s + (1 − s − f)·u(t). */
export function unemploymentPath({ s, f, u0 }: Flows, months = 24): number[] {
  const out = [u0]
  for (let t = 0; t < months; t++) out.push(s + (1 - s - f) * out[t])
  return out
}
/** Closed form u* + (1 − s − f)^t (u0 − u*). */
export const gapForm = ({ s, f, u0 }: Flows, t: number): number => steadyState(s, f) + shrinkFactor(s, f) ** t * (u0 - steadyState(s, f))

/* ───────── f9-2, f9-3, i9-2: wage setting and price setting ───────── */

export const ALPHA = 0.8
export const LABOR_FORCE = 150
export interface WsPs {
  z: number
  m: number
  q: number
}
export const BASE_WSPS: WsPs = { z: 0.05, m: 0.25, q: 1 }

/** Natural rate u_n = z(1 + m) q^(1 − α). */
export const naturalRate = ({ z, m, q }: WsPs): number => z * (1 + m) * q ** (1 - ALPHA)
/** Real wage w = 1/((1 + m) q^(1 − α)) (price side only). */
export const psWage = ({ m, q }: WsPs): number => 1 / ((1 + m) * q ** (1 - ALPHA))
/** WS curve W/P = z/u. */
export const wsWage = (z: number, u: number): number => z / u
/** Natural employment (1 − u_n)·L, millions. */
export const naturalEmployment = (p: WsPs): number => (1 - naturalRate(p)) * LABOR_FORCE
/** Price pressure P/P^e = u_n/u. */
export const pricePressure = (p: WsPs, u: number): number => naturalRate(p) / u
