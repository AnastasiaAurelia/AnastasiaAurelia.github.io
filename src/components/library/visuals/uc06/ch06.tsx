import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton } from '@/components/library/viz-kit'
import { Fig, HAxis, HaloText, INK, Key, LINE, LegendList, Lines, PanelGrid, Panel, PxArrow, SelectField, colour, type Col } from './shared'
import { Dots, HLine, PolyLine, VLine, XYPlot } from './seqplot'
import {
  F62,
  LN2,
  POWER_ROWS,
  SERIES61,
  altPartial,
  blockRange,
  blockRect,
  blockSum,
  envelope62,
  factorialTerms,
  fixed,
  fracText,
  harmonic,
  rearrStats,
  rearrange,
  run61,
  verdict61,
  type EndKind,
  type Series61,
} from './math-ch06'
import { sig6 } from './math-ch05'

const M = (s: string | number): string => String(s).replace('-', '−')
const ints = (a: number, b: number): number[] => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const BLOCK_COL: Col[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4']

/* ───────────────────────── f6-1 ───────────────────────── */

export function F61Fig() {
  const ns = ints(1, 16)
  const s16 = harmonic(16)
  const blockOf = (n: number): number => (n === 1 ? 0 : Math.ceil(Math.log2(n)))
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Each dyadic block of the harmonic series contributes at least one half, so the partial sums grow without bound."
      note="Each bar is a term 1/n of the harmonic series; colours mark the dyadic blocks λ = 1, 2, 3, 4. Each dashed rectangle has the width of its block and the height of the block’s smallest term, so it lies under the bars and has area exactly 1/2. Doubling the block length while halving the height keeps the area fixed, which is why the partial sums s_(2^ℓ) ≥ 1 + ℓ/2 grow without bound."
    >
      <XYPlot
        label="Bars of height 1/n over [n − 1, n] for n = 1 to 16. The first bar (height 1) is grey. Blocks: λ = 1 is bar 2; λ = 2 is bars 3 and 4; λ = 3 is bars 5 to 8; λ = 4 is bars 9 to 16. Under each block a dashed rectangle of the block's width and of height 1/2^λ has area exactly 1/2. Partial sum s_16 ≈ 3.381 is at least 1 + 4/2 = 3."
        x={[0, 16.5]}
        y={[0, 1.05]}
        xTicks={[0, 1, 2, 4, 8, 16]}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xLabel="n (bar n covers [n − 1, n])"
        bottom={26}
        height={(w) => Math.min(430, Math.max(330, w * 0.8))}
      >
        {(c) => {
          const labelX = c.sx(8.6)
          return (
            <g>
              {ns.map((n) => {
                const b = blockOf(n)
                const col: Col = b === 0 ? 'muted' : BLOCK_COL[b - 1]
                return <rect key={n} x={c.sx(n - 1)} y={c.sy(1 / n)} width={c.sx(n) - c.sx(n - 1)} height={c.sy(0) - c.sy(1 / n)} style={{ fill: colour(col), stroke: colour(col) }} fillOpacity={b === 0 ? 0.3 : 0.4} strokeWidth={1.25} />
              })}
              {[1, 2, 3, 4].map((l) => {
                const r = blockRect(l)
                const col = BLOCK_COL[l - 1]
                const ly = c.sy(0.93 - (l - 1) * 0.12)
                return (
                  <g key={l}>
                    <rect x={c.sx(r.x0)} y={c.sy(r.h)} width={c.sx(r.x1) - c.sx(r.x0)} height={c.sy(0) - c.sy(r.h)} fill="none" style={{ stroke: colour(col) }} strokeWidth={2} strokeDasharray="5 3" />
                    <line x1={labelX - 4} y1={ly - 4} x2={(c.sx(r.x0) + c.sx(r.x1)) / 2} y2={c.sy(r.h)} style={{ stroke: colour(col) }} strokeWidth={0.9} />
                    <HaloText x={labelX} y={ly} series={col} bold>
                      λ = {l}: area 1/2
                    </HaloText>
                    <path d={`M${c.sx(r.x0) + 1},${c.B + 30} v5 H${c.sx(r.x1) - 1} v-5`} fill="none" style={{ stroke: colour(col) }} strokeWidth={1.75} />
                    <text x={(c.sx(r.x0) + c.sx(r.x1)) / 2} y={c.B + 51} textAnchor="middle" className="fill-ink text-[12px]">
                      {l}
                    </text>
                  </g>
                )
              })}
              <text x={c.L - 6} y={c.B + 51} textAnchor="end" className="fill-ink-muted text-[12px]">
                block λ
              </text>
              <HaloText x={c.R - 4} y={c.T + 14} anchor="end" bold>
                s_16 ≈ {s16.toFixed(3)} ≥ 1 + 4/2 = 3
              </HaloText>
            </g>
          )
        }}
      </XYPlot>
      <LegendList>
        <Key c="muted" box>
          n = 1 (height 1): the leading term, not in any block
        </Key>
        {[1, 2, 3, 4].map((l) => {
          const [a, b] = blockRange(l)
          return (
            <Key key={l} c={BLOCK_COL[l - 1]} box>
              block λ = {l} (n = {a === b ? a : `${a} … ${b}`}): {2 ** (l - 1)} {l === 1 ? 'term' : 'terms'} ≥ 1/{2 ** l}; actual sum {blockSum(l).toFixed(4)} ≥ 0.5
            </Key>
          )
        })}
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

export function F62Fig() {
  const xs = useMemo(() => factorialTerms(F62.a, F62.N), [])
  const x10 = xs[10]
  const head = xs.slice(0, 10).reduce((s, v) => s + v, 0)
  const bound = head + 2 * x10
  const ns = ints(0, 30)
  const decades = ints(-13, 2).map((e) => 10 ** e)
  const lab: Record<number, string> = { [-12]: '1e−12', [-9]: '1e−9', [-6]: '1e−6', [-3]: '1e−3', 0: '1', 2: '1e2' }
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="The terms of the series of 5^n/n! first grow, then fall under a geometric envelope from n = 10 onwards, exactly as in the proof of the ratio test."
      note="The vertical axis is logarithmic, so a geometric sequence appears as a straight line. The terms 5^n/n! rise until n = 5, but from n = 10 every ratio 5/(n+1) is below 1/2, and the terms stay under the dashed geometric line. Summing that geometric line bounds the whole tail, which is the proof of the ratio test with α = 1/2."
    >
      <XYPlot
        label="Logarithmic plot of x_n = 5^n/n! for n = 0 to 30: 1, 5, 12.5, 20.8, 26.04, 26.04, 21.7, … rising to n = 5 and then falling to about 3.5e−12 at n = 30. A dashed straight line E_n = x_10 (1/2)^(n − 10) lies above the terms from n = 10 on. A dotted vertical line marks M_0 = 10."
        x={[0, 30]}
        y={[1e-13, 1e2]}
        yLog
        xTicks={[0, 5, 10, 15, 20, 25, 30]}
        yTicks={decades}
        yFormat={(v) => lab[Math.round(Math.log10(v))] ?? ''}
        xLabel="n"
        left={50}
        height={(w) => Math.min(460, Math.max(340, w * 0.85))}
      >
        {(c) => (
          <g>
            <VLine c={c} px={c.sx(10)} col="lib-c3" dotted width={2} />
            <PolyLine pts={ints(10, 30).map((n) => [c.sx(n), c.sy(envelope62(x10, n))])} c="lib-c2" dashed width={2} />
            <PolyLine pts={ns.map((n) => [c.sx(n), c.sy(xs[n])])} c="muted" width={1} opacity={0.7} />
            <Dots pts={ns.map((n) => [c.sx(n), c.sy(xs[n])])} c="lib-c1" r={3.4} />
            {[4, 5].map((n) => (
              <circle key={n} cx={c.sx(n)} cy={c.sy(xs[n])} r={8} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
            ))}
            <line x1={c.sx(4.5)} y1={c.sy(xs[4]) + 10} x2={c.sx(2.5)} y2={c.sy(1e-1) - 12} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={0.9} />
            <HaloText x={c.L + 6} y={c.sy(1e-1)} series="lib-c4" bold>
              ratio = 1 at n = 4
            </HaloText>
            <HaloText x={c.sx(10) + 6} y={c.T + 14} series="lib-c3" bold>
              M_0 = 10: ratio 5/(n+1)
            </HaloText>
            <HaloText x={c.sx(10) + 6} y={c.T + 29} series="lib-c3" bold>
              &lt; 1/2 from here
            </HaloText>
            <HaloText x={c.R - 4} y={c.sy(envelope62(x10, 20)) - 10} anchor="end" series="lib-c2" bold>
              x_10 · (1/2)^(n−10)
            </HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">x_n = 5^n/n! (x_0 = 1, x_5 ≈ 26.042, x_10 ≈ 2.6911, x_20 ≈ 3.919e−5, x_30 ≈ 3.511e−12)</Key>
        <Key c="lib-c2" dashed>
          envelope E_n = x_10 (1/2)^(n−10), n ≥ 10 (E_20 ≈ 2.628e−3, E_30 ≈ 2.566e−6)
        </Key>
        <Key c="lib-c4">equal maximum terms x_4 = x_5 (ratio x_5/x_4 = 1)</Key>
      </LegendList>
      <p className="mt-3 rounded-sm px-3 py-2 text-sm text-ink" style={{ border: `1px solid ${LINE}` }}>
        Σ x_n ≤ {head.toFixed(3)} + 2({x10.toFixed(3)}) ≈ {bound.toFixed(2)}; true sum e^5 ≈ {Math.exp(5).toFixed(2)}
      </p>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const I61_DEFAULT = { k: 'A' as Series61, N: 30, p: 2 }

const compact = (v: number): string => {
  const a = Math.abs(v)
  if (a >= 1e5 || (a > 0 && a < 1e-3)) return v.toExponential(0).replace('e+', 'e').replace('-', '−')
  return M(Number(v.toFixed(2)))
}

export function I61Fig() {
  const [k, setK] = useState<Series61>(I61_DEFAULT.k)
  const [N, setN] = useState(I61_DEFAULT.N)
  const [p, setP] = useState(I61_DEFAULT.p)
  const reset = () => {
    setK(I61_DEFAULT.k)
    setN(I61_DEFAULT.N)
    setP(I61_DEFAULT.p)
  }
  const def = SERIES61.find((d) => d.id === k)!
  const run = useMemo(() => run61(k, N, p), [k, N, p])
  const rN = run.r[run.r.length - 1]
  const rhoN = run.rho[run.rho.length - 1]
  const sN = run.s[run.s.length - 1]
  const CAP = 2.5
  const clipped = [...run.r, ...run.rho].filter((v) => v > CAP).length
  const sumLine = k === 'E' && p === 2 ? null : def.sum
  const xT = niceTicks(run.n0, N, 5).filter((t) => Number.isInteger(t))
  const sMax = Math.max(...run.s, sumLine ?? 0)
  const sPad = (sMax || 1) * 0.1
  const xDom: [number, number] = [run.n0 - 0.5, N + 0.5]
  return (
    <Fig
      id="i6-1"
      number="6.3"
      kind="Interactive"
      title="Compute the ratios and the n-th roots of a series’ terms, and see when each test gives a verdict."
      note="Left: the ratios of consecutive terms (one colour) and the n-th roots of the terms (other colour), with the critical line at 1. Right: the partial sums. A series converges absolutely when these sequences settle below 1 and diverges when they settle above 1; for p-series both creep up to 1 and the tests say nothing."
    >
      <ControlGrid max={2}>
        <SelectField label="Series" value={k} onChange={(v) => setK(v as Series61)} options={SERIES61.map((d) => ({ value: d.id, label: `(${d.id}) ${d.label}` }))} />
        <SliderField label="Last index N" value={N} min={5} max={60} step={1} onChange={setN} format={(v) => String(v)} />
        {/* Only series E has an exponent; for the others the slider is not rendered (a disabled slider cannot be reached by keyboard). */}
        {k === 'E' ? <SliderField label="Exponent p (series E only)" value={p} min={0.5} max={3} step={0.1} onChange={setP} format={(v) => v.toFixed(1)} /> : null}
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <PanelGrid cols={2}>
          <Panel title="Ratios r_n and roots ρ_n">
            <XYPlot
              label={`Plot of the ratios r_n = |x_(n+1)/x_n| and the n-th roots ρ_n = |x_n|^(1/n) for n = ${run.n0} to ${N} on a vertical range 0 to 2.5, with the critical value 1. At n = ${N}: r = ${fixed(rN, 5)}, ρ = ${fixed(rhoN, 5)}.`}
              x={xDom}
              y={[0, CAP]}
              xTicks={xT}
              yTicks={[0, 0.5, 1, 1.5, 2, 2.5]}
              xLabel="n"
              height={(w) => Math.min(340, Math.max(250, w * 0.7))}
            >
              {(c) => (
                <g>
                  <HLine c={c} py={c.sy(1)} col="muted" width={1.5} />
                  {def.L !== null ? <HLine c={c} py={c.sy(def.L)} col="lib-c3" width={1.5} dashed /> : null}
                  {run.n.map((n, i) => {
                    const v = run.r[i]
                    return v > CAP ? (
                      <polygon key={`r${n}`} points={`${c.sx(n)},${c.T + 1} ${c.sx(n) - 5},${c.T + 11} ${c.sx(n) + 5},${c.T + 11}`} style={{ fill: 'var(--lib-c1)' }}>
                        <title>{`r_${n} = ${fixed(v, 5)}`}</title>
                      </polygon>
                    ) : (
                      <circle key={`r${n}`} cx={c.sx(n)} cy={c.sy(v)} r={3.6} style={{ fill: 'var(--lib-c1)' }} />
                    )
                  })}
                  {run.rhoN.map((n, i) => {
                    const v = run.rho[i]
                    return v > CAP ? (
                      <polygon key={`q${n}`} points={`${c.sx(n)},${c.T + 1} ${c.sx(n) - 5},${c.T + 11} ${c.sx(n) + 5},${c.T + 11}`} style={{ fill: 'var(--lib-c2)' }}>
                        <title>{`ρ_${n} = ${fixed(v, 5)}`}</title>
                      </polygon>
                    ) : (
                      <rect key={`q${n}`} x={c.sx(n) - 3} y={c.sy(v) - 3} width={6} height={6} style={{ fill: 'var(--lib-c2)' }} />
                    )
                  })}
                  <HaloText x={c.L + 6} y={c.sy(1) - 6}>
                    critical value 1
                  </HaloText>
                  {def.L !== null && def.Ltext ? (
                    <HaloText x={c.R - 4} y={c.sy(def.L) + (def.L > 0.9 ? 16 : -6)} anchor="end" series="lib-c3" bold>
                      {def.Ltext}
                    </HaloText>
                  ) : null}
                </g>
              )}
            </XYPlot>
          </Panel>
          <Panel title="Partial sums s_n">
            <XYPlot
              label={`Plot of the partial sums s_n for n = ${run.n0} to ${N}; the last is ${sig6(sN)}.${sumLine !== null ? ` A dashed line marks the known sum ${sumLine}.` : ''}`}
              x={xDom}
              y={[0, sMax + sPad]}
              xTicks={xT}
              yTicks={niceTicks(0, sMax + sPad, 4)}
              yFormat={compact}
              xLabel="n"
              left={54}
              height={(w) => Math.min(340, Math.max(250, w * 0.7))}
            >
              {(c) => (
                <g>
                  {sumLine !== null ? (
                    <g>
                      <HLine c={c} py={c.sy(sumLine)} col="lib-c3" width={1.5} dashed />
                      <HaloText x={c.R - 4} y={c.sy(sumLine) - 6} anchor="end" series="lib-c3" bold>
                        sum ≈ {sig6(sumLine)}
                      </HaloText>
                    </g>
                  ) : null}
                  <g clipPath={c.clip}>
                    <PolyLine pts={run.n.map((n, i) => [c.sx(n), c.sy(run.s[i])])} c="muted" width={1} opacity={0.6} />
                    <Dots pts={run.n.map((n, i) => [c.sx(n), c.sy(run.s[i])])} c="lib-c4" r={3.2} />
                  </g>
                </g>
              )}
            </XYPlot>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <Key c="lib-c1">circles: ratios r_n = |x_(n+1)/x_n|</Key>
        <Key c="lib-c2">squares: roots ρ_n = |x_n|^(1/n)</Key>
        <Key c="lib-c3" dashed>
          known limit L (or known sum, right panel)
        </Key>
        <Key c="lib-c4">partial sums s_n</Key>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label={`r_${N}`} value={fixed(rN, 5)} />
        <Stat label={`ρ_${N}`} value={fixed(rhoN, 5)} />
        <Stat label={`s_${N}`} value={sig6(sN)} />
      </StatGrid>
      <Lines>
        <p>Ratio limit: {def.ratioLimit}</p>
        <p>Root limit: {def.rootLimit}</p>
        <p role="status" className="font-semibold">
          Verdict: {verdict61(k, p)}
        </p>
        {k === 'D' ? <p>Ratio test does not apply; the verdict comes from the root test only.</p> : null}
        {clipped > 0 ? <p className="text-ink-muted">{clipped} value(s) above 2.5 are drawn as arrows at the top edge (hover for the true value); the readouts above show the true values.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

export function F63Fig() {
  const ms = ints(1, 20)
  const t = useMemo(() => ms.map(altPartial), []) // eslint-disable-line react-hooks/exhaustive-deps
  const odd = ms.filter((m) => m % 2 === 1)
  const even = ms.filter((m) => m % 2 === 0)
  const t10 = t[9]
  const t11 = t[10]
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="The partial sums of 1 − 1/2 + 1/3 − ... zigzag around ln 2, and each one is within the next term of the sum."
      note="Each dot is a partial sum of the alternating harmonic series. Odd partial sums lie above the limit ln 2 and decrease; even ones lie below and increase. The sum is always trapped between two neighbouring partial sums, so the error of t_m is at most the next term 1/(m+1)."
    >
      <XYPlot
        label="Plot of the partial sums t_m of 1 − 1/2 + 1/3 − … for m = 1 to 20 zigzagging around the line y = ln 2 ≈ 0.6931. Odd-indexed sums 1, 0.833, 0.783, … lie above and decrease; even-indexed sums 0.5, 0.583, 0.617, … lie below and increase. A bracket between t_10 ≈ 0.6456 and t_11 ≈ 0.7365 has length 1/11 ≈ 0.0909, at least the error |ln 2 − t_10| ≈ 0.0475."
        x={[0, 21]}
        y={[0.45, 1.05]}
        xTicks={ints(0, 10).map((i) => 2 * i)}
        yTicks={[0.5, 0.6, 0.7, 0.8, 0.9, 1]}
        xLabel="m"
        right={92}
        height={(w) => Math.min(430, Math.max(320, w * 0.78))}
      >
        {(c) => (
          <g>
            <HLine c={c} py={c.sy(LN2)} col="lib-c3" width={1.75} />
            <PolyLine pts={ms.map((m, i) => [c.sx(m), c.sy(t[i])])} c="muted" width={1} opacity={0.7} />
            <PolyLine pts={odd.map((m) => [c.sx(m), c.sy(t[m - 1])])} c="lib-c1" width={1} opacity={0.4} />
            <PolyLine pts={even.map((m) => [c.sx(m), c.sy(t[m - 1])])} c="lib-c2" width={1} opacity={0.4} />
            <Dots pts={ms.map((m, i) => [c.sx(m), c.sy(t[i])])} c={(i) => ((i + 1) % 2 === 1 ? 'lib-c1' : 'lib-c2')} r={4} />
            <path d={`M${c.sx(10.5) - 5},${c.sy(t10)} H${c.sx(10.5)} V${c.sy(t11)} H${c.sx(10.5) - 5}`} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
            <line x1={c.sx(10.5)} y1={c.sy(t11) - 3} x2={c.sx(10.5)} y2={c.sy(0.93) + 4} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={0.9} />
            <HaloText x={c.R - 4} y={c.sy(0.93)} anchor="end" series="lib-c4" bold>
              gap = 1/11 ≈ 0.0909
            </HaloText>
            <HaloText x={c.R - 4} y={c.sy(0.93) + 16} anchor="end" series="lib-c4" bold>
              ≥ error |ln 2 − t_10| ≈ 0.0475
            </HaloText>
            <HaloText x={c.R + 6} y={c.sy(LN2) + 4} series="lib-c3" bold>
              ln 2 ≈ 0.6931
            </HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">odd m: t_m above ln 2, decreasing (t_1 = 1, t_3 ≈ 0.83333, t_11 ≈ 0.73654, t_19 ≈ 0.71877)</Key>
        <Key c="lib-c2">even m: t_m below ln 2, increasing (t_2 = 0.5, t_4 ≈ 0.58333, t_10 ≈ 0.64563, t_20 ≈ 0.66877)</Key>
        <Key c="lib-c4">bracket from t_10 to t_11</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

const I62_DEFAULT = { L: 0.5, N: 10 }
const I62_MAX = 500

export function I62Fig() {
  const [L, setL] = useState(I62_DEFAULT.L)
  const [N, setN] = useState(I62_DEFAULT.N)
  const [playing, setPlaying] = useState(false)
  const reset = () => {
    setPlaying(false)
    setL(I62_DEFAULT.L)
    setN(I62_DEFAULT.N)
  }
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setN((n) => {
        if (n >= I62_MAX) {
          setPlaying(false)
          return n
        }
        return Math.min(I62_MAX, n + 1)
      })
    }, 100)
    return () => window.clearInterval(id)
  }, [playing])
  const r = useMemo(() => rearrange(L, I62_MAX), [L])
  const st = rearrStats(r, N, L)
  const S = r.S.slice(0, N)
  const SN = S[N - 1]
  const lo = Math.min(L, 0.3) - 0.2
  const hi = Math.max(L, 1) + 0.2
  const xT = niceTicks(0, N + 1, 6).filter((t) => Number.isInteger(t))
  const shown = r.terms.slice(Math.max(0, N - 80), N)
  const dotR = N > 250 ? 1.6 : N > 80 ? 2.2 : 3.4
  return (
    <Fig
      id="i6-2"
      number="6.5"
      kind="Interactive"
      title="Rearrange the alternating harmonic series greedily so that its partial sums converge to any target you choose."
      note="The dots are the partial sums of the alternating harmonic series taken in a rearranged order: positive terms while the sum is at or below the target, negative terms while it is above. The same terms that sum to ln 2 in their original order now converge to the chosen target, with overshoots shrinking like the terms themselves."
    >
      <ControlGrid max={2}>
        <SliderField label="Target L" value={L} min={-2} max={3} step={0.05} onChange={setL} format={(v) => M(v.toFixed(2))} />
        <SliderField label="Number of terms N" value={N} min={1} max={I62_MAX} step={1} onChange={(v) => setN(v)} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ActionButton onClick={() => setN((n) => Math.min(I62_MAX, n + 1))} disabled={N >= I62_MAX}>
          Step (+1 term)
        </ActionButton>
        <ActionButton onClick={() => setPlaying((p) => !p)} pressed={playing} disabled={N >= I62_MAX && !playing}>
          {playing ? 'Pause' : 'Play'}
        </ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Partial sums S_1 to S_${N} of the alternating harmonic series rearranged greedily towards the target L = ${M(L.toFixed(2))}. The last partial sum is ${fixed(SN, 6)}. The original order would converge to ln 2 ≈ 0.6931.`}
          x={[0, N + 1]}
          y={[lo, hi]}
          xTicks={xT}
          yTicks={niceTicks(lo, hi, 5)}
          xLabel="N"
          right={96}
        >
          {(c) => (
            <g>
              <HLine c={c} py={c.sy(LN2)} col="muted" width={1} dashed opacity={0.8} />
              <HLine c={c} py={c.sy(L)} col="lib-c2" width={1.75} />
              <g clipPath={c.clip}>
                {S.map((v, i) => {
                  if (i === 0) return null
                  const up = r.terms[i].sign === 1
                  return <line key={i} x1={c.sx(i)} y1={c.sy(S[i - 1])} x2={c.sx(i + 1)} y2={c.sy(v)} style={{ stroke: up ? 'var(--lib-c3)' : 'var(--lib-c4)' }} strokeWidth={1.5} />
                })}
                <Dots pts={S.map((v, i) => [c.sx(i + 1), c.sy(v)])} c="lib-c1" r={dotR} />
              </g>
              <HaloText x={c.R + 6} y={c.sy(L) + 4} series="lib-c2" bold>
                target L
              </HaloText>
              <HaloText x={c.R + 6} y={c.sy(LN2) + (Math.abs(c.sy(LN2) - c.sy(L)) < 16 ? 20 : 4)}>
                ln 2 (original)
              </HaloText>
            </g>
          )}
        </XYPlot>
      </div>
      <LegendList>
        <Key c="lib-c1">partial sums S_n of the rearranged series</Key>
        <Key c="lib-c3">step up: a positive term 1/(2k−1) was added</Key>
        <Key c="lib-c4">step down: a negative term −1/(2k) was added</Key>
        <Key c="lib-c2">target L (the faint dashed line is the original sum ln 2)</Key>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label={`S_${N}`} value={fixed(SN, 6)} />
        <Stat label={`|S_${N} − L|`} value={fixed(Math.abs(SN - L), 6)} />
        <Stat label="Last term used" value={fracText(st.last)} />
        <Stat label="Positive terms used" value={String(st.posCount)} sub={st.posMaxDenom !== null ? `up to 1/${st.posMaxDenom}` : 'none yet'} />
        <Stat label="Negative terms used" value={String(st.negCount)} sub={st.negMaxDenom !== null ? `up to 1/${st.negMaxDenom}` : 'none yet'} />
      </StatGrid>
      <Lines>
        {!st.crossed ? (
          <p role="status" className="font-semibold">
            approaching target: first crossing not yet reached
          </p>
        ) : null}
        {N >= I62_MAX ? <p role="status">maximum 500 terms</p> : null}
        <div>
          <p className="label-mono mb-1 text-ink-muted">Terms used so far{N > 80 ? ` (last 80 of ${N})` : ''}</p>
          <p tabIndex={0} aria-label="Terms used so far" className="max-h-24 overflow-y-auto font-mono text-xs leading-relaxed text-ink [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-focus">
            {N > 80 ? '… ' : ''}
            {shown.map(fracText).join(', ')}
          </p>
        </div>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function Mark({ x, y, kind }: { x: number; y: number; kind: EndKind }) {
  const r = 6.5
  if (kind === 'abs') return <circle cx={x} cy={y} r={r} style={{ fill: 'var(--lib-c1)', stroke: INK }} strokeWidth={1.5} />
  if (kind === 'div') return <circle cx={x} cy={y} r={r} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={2} />
  return (
    <g>
      <circle cx={x} cy={y} r={r} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={1.5} />
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`} style={{ fill: 'var(--lib-c2)' }} />
    </g>
  )
}

const Sym = ({ kind }: { kind: EndKind }) => {
  const style: CSSProperties =
    kind === 'abs'
      ? { background: 'var(--lib-c1)' }
      : kind === 'cond'
        ? { background: 'linear-gradient(to bottom, var(--lib-c2) 50%, var(--color-paper) 50%)' }
        : { background: 'var(--color-paper)' }
  return <span aria-hidden="true" className="mr-2 inline-block h-3.5 w-3.5 shrink-0 rounded-full align-middle" style={{ ...style, border: `1.5px solid ${INK}` }} />
}

export function F64Fig() {
  const ROW = 92
  return (
    <Fig
      id="f6-4"
      number="6.6"
      title="The sets where five power-type series converge are intervals about their centres, with every possible behaviour at the endpoints."
      note="Each line shows the real x for which one series converges. Thick segments: absolute convergence, found by the ratio or root test. Endpoint symbols: decided by hand with p-series, comparison or the alternating series theorem."
    >
      <ChartFrame
        label={POWER_ROWS.map((r) => `Series ${r.id}, ${r.series}, ${r.rho}: ${r.set}.`).join(' ')}
        height={() => POWER_ROWS.length * ROW + 8}
      >
        {(W) => {
          const L = 26
          const R = W - 26
          return (
            <g>
              {POWER_ROWS.map((row, i) => {
                const top = 6 + i * ROW
                const ay = top + 56
                const [a0, a1] = row.axis
                const sx = (v: number) => L + ((v - a0) / (a1 - a0)) * (R - L)
                const from = row.radius === Infinity ? a0 : row.centre - row.radius
                const to = row.radius === Infinity ? a1 : row.centre + row.radius
                const tickVals = ints(Math.ceil(a0), Math.floor(a1))
                const labelled = a1 - a0 > 8 ? tickVals.filter((t) => t % 2 === 0) : tickVals.filter((t) => Math.abs(t) <= 2 || t === Math.round(a0))
                return (
                  <g key={row.id}>
                    <HaloText x={8} y={top + 14} bold>
                      {row.series}
                    </HaloText>
                    <HaloText x={W - 8} y={top + 14} anchor="end" series="lib-c1" bold>
                      {row.rho}
                    </HaloText>
                    <HAxis sx={sx} y={ay} from={a0} to={a1} ticks={tickVals} labelled={labelled} fmtLabel={(v) => M(v)} />
                    {row.radius > 0 ? (
                      row.radius === Infinity ? (
                        <g>
                          <line x1={sx(a0) + 9} y1={ay} x2={sx(a1) - 9} y2={ay} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={7} />
                          <PxArrow x1={sx(a0) + 16} y1={ay} x2={sx(a0) + 2} y2={ay} c="lib-c1" width={3} head={12} />
                          <PxArrow x1={sx(a1) - 16} y1={ay} x2={sx(a1) - 2} y2={ay} c="lib-c1" width={3} head={12} />
                        </g>
                      ) : (
                        <line x1={sx(from)} y1={ay} x2={sx(to)} y2={ay} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={7} />
                      )
                    ) : null}
                    {row.left ? <Mark x={sx(from)} y={ay} kind={row.left} /> : null}
                    {row.right ? <Mark x={sx(to)} y={ay} kind={row.right} /> : null}
                    {row.radius === 0 ? <Mark x={sx(0)} y={ay} kind="abs" /> : null}
                    <line x1={sx(row.centre)} y1={ay - 16} x2={sx(row.centre)} y2={ay - 9} style={{ stroke: INK }} strokeWidth={1.5} />
                    <HaloText x={sx(row.centre)} y={ay - 21} anchor="middle" size={12}>
                      c = {M(row.centre)}
                    </HaloText>
                  </g>
                )
              })}
            </g>
          )
        }}
      </ChartFrame>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-center">
          <Sym kind="abs" />
          filled: converges absolutely
        </li>
        <li className="flex items-center">
          <Sym kind="cond" />
          half-filled: converges conditionally
        </li>
        <li className="flex items-center">
          <Sym kind="div" />
          open: diverges
        </li>
      </ul>
      <ol className="mt-3 space-y-1 text-sm leading-snug text-ink">
        {POWER_ROWS.map((row) => (
          <li key={row.id}>
            {row.id}. {row.series}: {row.set}.
          </li>
        ))}
      </ol>
    </Fig>
  )
}

/* ───────────────────────── f6-5 ───────────────────────── */

const HEX = 'polygon(0 50%, 5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%)'

function Question({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-full" style={{ clipPath: HEX, background: INK, padding: 2 }}>
      <div className="px-7 py-3 text-center text-sm font-semibold leading-snug text-ink" style={{ clipPath: HEX, background: 'var(--color-paper)' }}>
        {children}
      </div>
    </div>
  )
}
function Action({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-sm bg-paper px-3 py-2 text-sm leading-snug text-ink" style={{ border: `1.5px solid ${INK}` }}>
      {children}
    </div>
  )
}
function Terminal({ children, tone }: { children: ReactNode; tone: 'lib-c4' | 'lib-c1' | 'lib-c2' | 'grey' }) {
  return (
    <div className="rounded-full px-4 py-2 text-center text-sm font-semibold leading-snug text-ink" style={{ border: `3px solid ${tone === 'grey' ? LINE : `var(--${tone})`}`, background: 'var(--color-paper)' }}>
      {children}
    </div>
  )
}
function Edge({ label }: { label: string }) {
  return (
    <p aria-hidden="true" className="my-1 text-center text-sm leading-none text-ink">
      ↓ <span className="text-xs text-ink-muted">{label}</span>
    </p>
  )
}
function Branch({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="shrink-0 text-sm text-ink">
        <span aria-hidden="true">→ </span>
        <span className="text-xs text-ink-muted">{label}</span>
      </span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
function Step({ q, branch }: { q: ReactNode; branch: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-center gap-2 @min-[34rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Question>{q}</Question>
      {branch}
    </div>
  )
}

export function F65Fig() {
  return (
    <Fig
      id="f6-5"
      number="6.7"
      title="A decision procedure for deciding whether a series converges."
      note="An order in which to try the chapter’s tools. Diamonds are questions, rectangles are tests to apply, coloured boxes are conclusions. It summarises the midterm review checklists; it does not replace thinking about the particular series."
      evidence={['SYNTHESIS']}
    >
      <div role="group" aria-label="Flowchart: start with the series; ask whether the terms tend to 0 (no: diverges by the term test); is it geometric, a p-series or telescoping (yes: decide directly); does it involve factorials or n-th powers (yes: ratio or root test); are all terms nonnegative (yes: compare); otherwise test the absolute values and then the alternating series theorem; the fallback is first principles." className="@container">
        <div className="mx-auto max-w-xl">
          <Action>Series Σ x_n</Action>
          <Edge label="start" />
          <Step q="1. Do the terms tend to 0?" branch={<Branch label="no"><Terminal tone="lib-c4">Diverges (term test)</Terminal></Branch>} />
          <Edge label="yes" />
          <Step q="2. Geometric, p-series or telescoping?" branch={<Branch label="yes"><Action>Decide directly (|r| &lt; 1; p &gt; 1; partial sums)</Action></Branch>} />
          <Edge label="no" />
          <Step q="3. Factorials or n-th powers?" branch={<Branch label="yes"><Action>Ratio or root test: L &lt; 1 converges absolutely; L &gt; 1 diverges; L = 1 go on</Action></Branch>} />
          <Edge label="no (or L = 1)" />
          <Step q="4. All terms ≥ 0?" branch={<Branch label="yes"><Action>Compare or limit-compare with geometric / p-series</Action></Branch>} />
          <Edge label="no" />
          <Step q="5. Does Σ |x_n| converge? (apply nodes 2–4 to |x_n|)" branch={<Branch label="yes"><Terminal tone="lib-c1">Converges absolutely</Terminal></Branch>} />
          <Edge label="no" />
          <Step q="6. Alternating with |x_n| decreasing to 0?" branch={<Branch label="yes"><Terminal tone="lib-c2">Converges conditionally</Terminal></Branch>} />
          <Edge label="no" />
          <Terminal tone="grey">First principles: bounded partial sums or Cauchy criterion</Terminal>
        </div>
      </div>
      <LegendList>
        <Key c="lib-c4">conclusion: divergence</Key>
        <Key c="lib-c1">conclusion: absolute convergence</Key>
        <Key c="lib-c2">conclusion: conditional convergence</Key>
        <Key c="muted">grey: fallback</Key>
      </LegendList>
      <p className="mt-3 text-sm text-ink-muted">A habit, not a theorem: some series need a clever estimate.</p>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-4':
      return <F64Fig />
    case 'f6-5':
      return <F65Fig />
    default:
      return null
  }
}
