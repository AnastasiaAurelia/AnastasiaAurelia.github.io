/** UC19 chapter 10 — pure maths for f10-1 … f10-4, i10-1 and i10-2 (measurement error, twins, regression discontinuity). */
import { ols } from './math-ch03'
import { ellipsePoints, gaussStream } from './linalg'

/* ───────── f10-1: noise stretches the cloud sideways ───────── */

export const F101 = { meanX: 12, meanY: 2.2, varTrue: 4, varNoise: 1, covXY: 0.4, varY: 0.29, chi2: 5.991 }

export function f101() {
  const { meanX, meanY, varTrue, varNoise, covXY, varY, chi2 } = F101
  const varObs = varTrue + varNoise
  return {
    reliability: varTrue / varObs,
    trueSlope: covXY / varTrue,
    olsSlope: covXY / varObs,
    trueEllipse: ellipsePoints([meanX, meanY], [[varTrue, covXY], [covXY, varY]], chi2),
    obsEllipse: ellipsePoints([meanX, meanY], [[varObs, covXY], [covXY, varY]], chi2),
    /** Rightmost point of each ellipse: mean + sqrt(chi2 × variance of x). */
    trueRight: meanX + Math.sqrt(chi2 * varTrue),
    obsRight: meanX + Math.sqrt(chi2 * varObs),
  }
}

/* ───────── i10-1: two noisy reports ───────── */

export interface MeParams {
  sT2: number
  s1: number
  s2: number
  c: number
  beta: number
  n: number
}
export const I101_DEFAULT: MeParams = { sT2: 4, s1: 1, s2: 1.5, c: 0, beta: 0.1, n: 1000 }
export const I101_SEED = 2007
export const I101_R = 500
export const I101_RANGE: [number, number] = [-0.05, 0.3]
export const I101_BINS = 40

export interface MeExact {
  /** |c| ≤ sqrt(s1 s2). */
  feasible: boolean
  lambda: number
  plimOls: number
  /** null when sT2 + c ≤ 0.05 (the second report is nearly uncorrelated with the first). */
  plimIv: number | null
  corr: number
  /** Cov(x1, x2)/Var(x1): the slope of x2 on x1. */
  impliedReliability: number
  noError: boolean
}

export function meExact(p: MeParams): MeExact {
  const lambda = p.sT2 / (p.sT2 + p.s1)
  const feasible = Math.abs(p.c) <= Math.sqrt(p.s1 * p.s2) + 1e-12
  const identified = p.sT2 + p.c > 0.05
  return {
    feasible,
    lambda,
    plimOls: p.beta * lambda,
    plimIv: identified ? (p.beta * p.sT2) / (p.sT2 + p.c) : null,
    corr: (p.sT2 + p.c) / Math.sqrt((p.sT2 + p.s1) * (p.sT2 + p.s2)),
    impliedReliability: (p.sT2 + p.c) / (p.sT2 + p.s1),
    noError: p.s1 === 0,
  }
}

export interface MeSim {
  ols: number[]
  /** IV estimates of the samples with a non-zero denominator. */
  iv: number[]
  undefinedCount: number
}

/** R samples of size n from the two-report model; null when infeasible. IV is skipped (empty) when it is not identified. */
export function simulateMe(p: MeParams, seed: number, R = I101_R): MeSim | null {
  const e = meExact(p)
  if (!e.feasible) return null
  const { normal } = gaussStream(seed)
  const sd1 = Math.sqrt(p.s1)
  const a = p.s1 > 0 ? p.c / sd1 : 0
  const b = Math.sqrt(Math.max(0, p.s2 - a * a))
  const sdT = Math.sqrt(p.sT2)
  const ols: number[] = []
  const iv: number[] = []
  let undefinedCount = 0
  const n = p.n
  const x1 = new Float64Array(n)
  const x2 = new Float64Array(n)
  const y = new Float64Array(n)
  for (let r = 0; r < R; r++) {
    for (let i = 0; i < n; i++) {
      const xs = 12 + sdT * normal()
      const z1 = normal()
      const z2 = normal()
      x1[i] = xs + sd1 * z1
      x2[i] = xs + a * z1 + b * z2
      y[i] = 1 + p.beta * xs + 0.5 * normal()
    }
    let m1 = 0
    let m2 = 0
    let my = 0
    for (let i = 0; i < n; i++) {
      m1 += x1[i]
      m2 += x2[i]
      my += y[i]
    }
    m1 /= n
    m2 /= n
    my /= n
    let s11 = 0
    let s1y = 0
    let s21 = 0
    let s2y = 0
    for (let i = 0; i < n; i++) {
      s11 += (x1[i] - m1) ** 2
      s1y += (x1[i] - m1) * (y[i] - my)
      s21 += (x2[i] - m2) * (x1[i] - m1)
      s2y += (x2[i] - m2) * (y[i] - my)
    }
    ols.push(s1y / s11)
    if (e.plimIv === null) continue
    if (s21 === 0 || !Number.isFinite(s21)) undefinedCount++
    else iv.push(s2y / s21)
  }
  return { ols, iv, undefinedCount }
}

/* ───────── f10-2: twins ───────── */

export const F102 = { sigmaT2: 4, rT: 0.9, sigmaE2: 0.3, trueReturn: 0.09 }
export function f102() {
  const { sigmaT2, rT, sigmaE2, trueReturn } = F102
  const relLevels = sigmaT2 / (sigmaT2 + sigmaE2)
  const varDiffTrue = 2 * (1 - rT) * sigmaT2
  const relDiff = varDiffTrue / (varDiffTrue + 2 * sigmaE2)
  return { relLevels, relDiff, olsLevels: trueReturn * relLevels, olsDiff: trueReturn * relDiff, iv: trueReturn }
}

/* ───────── f10-3: a regression discontinuity ───────── */

export const F103_LEFT: [number, number][] = [[-8, 18.2], [-6, 18.9], [-4, 19.0], [-2, 19.7]]
export const F103_RIGHT: [number, number][] = [[0, 25.0], [2, 25.9], [4, 26.4], [6, 27.5]]
const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length
export function f103() {
  const left = ols(F103_LEFT.map(([x, y]) => ({ x, y })))
  const right = ols(F103_RIGHT.map(([x, y]) => ({ x, y })))
  const meanLeft = mean(F103_LEFT.map((p) => p[1]))
  const meanRight = mean(F103_RIGHT.map((p) => p[1]))
  return {
    leftAlpha: left.alpha as number,
    leftBeta: left.beta as number,
    rightAlpha: right.alpha as number,
    rightBeta: right.beta as number,
    jump: (right.alpha as number) - (left.alpha as number),
    meanLeft,
    meanRight,
    naiveGap: meanRight - meanLeft,
  }
}

/* ───────── i10-2: bandwidth and curvature ───────── */

export interface RdParams {
  h: number
  k: number
  tau: number
}
export const I102_DEFAULT: RdParams = { h: 10, k: 0.01, tau: 5 }
export const I102_MIN_H = 2

export interface RdResult {
  leftAlpha: number
  leftBeta: number
  rightAlpha: number
  rightBeta: number
  estimate: number
  bias: number
}

/** y0(s) = 20 + 0.4 s + k s². */
export const y0 = (s: number, k: number): number => 20 + 0.4 * s + k * s * s

/** Separate OLS lines on s = −h…−1 and s = 0…h (noise-free); null when h < 2 or not an integer ≥ 2. */
export function rdEstimate(p: RdParams): RdResult | null {
  if (!Number.isInteger(p.h) || p.h < I102_MIN_H) return null
  const left: { x: number; y: number }[] = []
  const right: { x: number; y: number }[] = []
  for (let s = -p.h; s <= -1; s++) left.push({ x: s, y: y0(s, p.k) })
  for (let s = 0; s <= p.h; s++) right.push({ x: s, y: y0(s, p.k) + p.tau })
  const l = ols(left)
  const r = ols(right)
  const estimate = (r.alpha as number) - (l.alpha as number)
  return { leftAlpha: l.alpha as number, leftBeta: l.beta as number, rightAlpha: r.alpha as number, rightBeta: r.beta as number, estimate, bias: estimate - p.tau }
}

/* ───────── f10-4: Maimonides' rule ───────── */

/** f(e) = e / (floor((e − 1)/40) + 1). */
export const maimonides = (e: number): number => e / (Math.floor((e - 1) / 40) + 1)

/** The five segments 1…40, 41…80, …, 161…200 as (e, f(e)) points. */
export function maimonidesSegments(): [number, number][][] {
  return Array.from({ length: 5 }, (_, k) => Array.from({ length: 40 }, (_, j) => [40 * k + j + 1, maimonides(40 * k + j + 1)] as [number, number]))
}
