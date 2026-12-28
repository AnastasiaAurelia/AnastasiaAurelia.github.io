import { useMemo, useState } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { LogRealSliderField } from '@/components/library/visuals/uc03/shared'
import { Fig, HAxis, HaloText, INK_MUTED, Key, LegendList, Lines, Panel, SelectField } from './shared'
import { BandBox, Dots, HLine, PolyLine, VLine, XYPlot } from './seqplot'
import {
  F41,
  SEQ41,
  SEQ42,
  SUP43,
  dist41,
  dist42,
  elemE,
  envHigh,
  envLow,
  findWitness,
  insideBand,
  isInside41,
  limit41,
  minM41,
  outsideBefore,
  partialSquares,
  proofM41,
  countIn,
  sig4,
  status42,
  term41,
  term42,
  xA,
  xD,
  type Seq41,
  type Seq42,
} from './math-ch04'

const M = (s: string | number): string => String(s).replace('-', '−')
const ints = (a: number, b: number): number[] => Array.from({ length: b - a + 1 }, (_, i) => a + i)

/* ───────────────────────── f4-1 ───────────────────────── */

export function F41Fig() {
  const { eps, M: Mi, N } = F41
  const ns = ints(1, N)
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The terms of x_n = 1 + (−1)^n / n enter the band 1 ± 0.15 at n = 7 and never leave it."
      note="Each dot is a term x_n plotted above its index n. The shaded band holds the numbers within ε = 0.15 of the limit 1; from n = 7 on every term stays inside, although the terms keep alternating above and below 1. A smaller ε gives a thinner band and a later M."
    >
      <XYPlot
        label="Plot of x_n = 1 + (−1)^n/n for n = 1 to 30 against n. The limit 1 is a horizontal line with a shaded band from 0.85 to 1.15. Terms 1 to 6 (0, 1.5, 0.667, 1.25, 0.8, 1.167) lie outside the band; from n = 7 (0.857) on all terms lie inside. A dashed vertical line marks M = 7."
        x={[0, 31]}
        y={[-0.1, 1.6]}
        xTicks={[0, 5, 10, 15, 20, 25, 30]}
        yTicks={[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5]}
        xLabel="n"
        right={66}
        height={(w) => Math.min(380, Math.max(280, w * 0.7))}
      >
        {(c) => (
          <g>
            <BandBox c={c} y1={c.sy(1 + eps)} y2={c.sy(1 - eps)} />
            <HLine c={c} py={c.sy(1 + eps)} col="lib-c1" width={1} dashed />
            <HLine c={c} py={c.sy(1 - eps)} col="lib-c1" width={1} dashed />
            <HLine c={c} py={c.sy(1)} col="muted" width={1.5} />
            <g clipPath={c.clip}>
              {ns
                .filter((n) => n <= 10)
                .map((n) => (
                  <line key={n} x1={c.sx(n)} y1={c.sy(xA(n))} x2={c.sx(n)} y2={c.sy(1)} style={{ stroke: INK_MUTED }} strokeWidth={0.9} opacity={0.7} />
                ))}
              <VLine c={c} px={c.sx(Mi)} col="lib-c3" dashed />
              <Dots pts={ns.map((n) => [c.sx(n), c.sy(xA(n))])} c={(i) => (i + 1 < Mi ? 'lib-c2' : 'lib-c1')} r={4} />
            </g>
            <HaloText x={c.R + 6} y={c.sy(1 + eps) + 4} size={12}>
              1 + ε
            </HaloText>
            <HaloText x={c.R + 6} y={c.sy(1) + 4} size={12}>
              limit x = 1
            </HaloText>
            <HaloText x={c.R + 6} y={c.sy(1 - eps) + 4} size={12}>
              1 − ε
            </HaloText>
            <HaloText x={c.sx(Mi) + 5} y={c.T + 12} size={12} series="lib-c3" bold>
              M = 7
            </HaloText>
            <HaloText x={c.sx(6) + 8} y={c.sy(1.36)} size={12} series="lib-c2">
              n = 6: 1/6 ≈ 0.167 &gt; 0.15
            </HaloText>
            <HaloText x={c.sx(7) + 8} y={c.sy(0.62)} size={12} series="lib-c1">
              n = 7: 1/7 ≈ 0.143 &lt; 0.15
            </HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-c2">terms n ≤ 6: outside the band (distance 1/n ≥ 0.15)</Key>
        <Key c="lib-c1">terms n ≥ 7: inside the band; thin segments show the distance 1/n to the limit for n ≤ 10</Key>
        <Key c="lib-c3" dashed>
          M = 7, the smallest valid index
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const I41_DEFAULT = { seq: 'A' as Seq41, eps: 0.15, L: 0, N: 30 }

export function I41Fig() {
  const [seq, setSeq] = useState<Seq41>(I41_DEFAULT.seq)
  const [eps, setEps] = useState(I41_DEFAULT.eps)
  const [Lc, setLc] = useState(I41_DEFAULT.L)
  const [N, setN] = useState(I41_DEFAULT.N)
  const reset = () => {
    setSeq(I41_DEFAULT.seq)
    setEps(I41_DEFAULT.eps)
    setLc(I41_DEFAULT.L)
    setN(I41_DEFAULT.N)
  }
  const lim = limit41(seq, Lc)
  const min = useMemo(() => minM41(seq, eps, Lc), [seq, eps, Lc])
  const proof = proofM41(seq, eps)
  const outside = useMemo(() => (min.status === 'ok' ? outsideBefore(seq, min.M, eps, Lc) : null), [seq, min, eps, Lc])
  const terms = useMemo(() => ints(1, N).map((n) => term41(seq, n)), [seq, N])
  const [y0, y1] = useMemo(() => {
    const lo = Math.min(...terms, lim - eps)
    const hi = Math.max(...terms, lim + eps)
    const pad = (hi - lo) * 0.1 || 0.5
    return [lo - pad, hi + pad] as [number, number]
  }, [terms, lim, eps])
  const yTicks = niceTicks(y0, y1, 5)
  const xTicks = niceTicks(0, N + 1, 6).filter((t) => Number.isInteger(t))
  const meaning = seq === 'E' ? 'The candidate limit L is editable for this sequence.' : `Proposed limit L = ${M(lim)}.`
  return (
    <Fig
      id="i4-1"
      number="4.2"
      kind="Interactive"
      title="Choose a sequence and a tolerance, and find the index M from which every term stays within the tolerance."
      note="Pick a sequence and a tolerance ε. The dashed line marks the first index from which every term stays in the band; the dotted line marks the index produced by the proof in the text, which is valid but often later. For x_n = (−1)^n no index works once ε is small."
    >
      <ControlGrid max={2}>
        <SelectField label="Sequence" value={seq} onChange={(v) => setSeq(v as Seq41)} options={SEQ41.map((s) => ({ value: s.id, label: `(${s.id}) ${s.label}` }))} />
        <LogRealSliderField label="Tolerance ε" value={eps} min={0.001} max={2} step={0.001} onChange={setEps} format={(v) => String(Number(v.toFixed(3)))} hint="Logarithmic slider; type any value from 0.001 to 2." />
        {/* Only sequence E has an editable candidate limit; for the others the slider is not rendered (a disabled slider cannot be reached by keyboard). */}
        {seq === 'E' ? <SliderField label="Candidate limit L (sequence E only)" value={Lc} min={-2} max={2} step={0.01} onChange={setLc} format={(v) => M(v.toFixed(2))} hint={meaning} /> : null}
        <SliderField label="Terms plotted N_plot" value={N} min={10} max={2000} step={10} onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Plot of ${SEQ41.find((s) => s.id === seq)?.label} for n = 1 to ${N} with the limit L = ${M(lim)} and the band L ± ε with ε = ${eps}. ${min.status === 'ok' ? `The smallest valid index is M = ${min.M}.` : 'No index M works: terms at distance at least ε from L occur beyond every index.'}`}
          x={[0, N + 1]}
          y={[y0, y1]}
          xTicks={xTicks}
          yTicks={yTicks}
          xLabel="n"
          right={64}
        >
          {(c) => {
            const sepOk = Math.abs(c.sy(lim + eps) - c.sy(lim - eps)) >= 28
            const Mx = min.status === 'ok' && min.M <= N ? c.sx(min.M) : null
            const Px = proof !== null && proof <= N ? c.sx(proof) : null
            const near = Mx !== null && Px !== null && Math.abs(Mx - Px) < 70
            return (
              <g>
                <g clipPath={c.clip}>
                  <BandBox c={c} y1={c.sy(lim + eps)} y2={c.sy(lim - eps)} />
                  <HLine c={c} py={c.sy(lim + eps)} col="lib-c1" width={1} dashed />
                  <HLine c={c} py={c.sy(lim - eps)} col="lib-c1" width={1} dashed />
                  <HLine c={c} py={c.sy(lim)} col="muted" width={1.5} />
                  {Mx !== null ? <VLine c={c} px={Mx} col="lib-c3" dashed /> : null}
                  {Px !== null ? <VLine c={c} px={Px} col="lib-c4" dotted width={2} /> : null}
                  <Dots pts={terms.map((v, i) => [c.sx(i + 1), c.sy(v)])} c={(i) => (isInside41(seq, i + 1, eps, Lc) ? 'lib-c1' : 'lib-c2')} r={N > 400 ? 1.8 : N > 120 ? 2.5 : 3.8} />
                </g>
                {sepOk ? (
                  <>
                    <HaloText x={c.R + 6} y={c.sy(lim + eps) + 4}>
                      L + ε
                    </HaloText>
                    <HaloText x={c.R + 6} y={c.sy(lim - eps) + 4}>
                      L − ε
                    </HaloText>
                  </>
                ) : (
                  <HaloText x={c.R + 6} y={c.sy(lim) + 4}>
                    L ± ε
                  </HaloText>
                )}
                {Mx !== null ? (
                  <HaloText x={Mx + (Mx > c.R - 90 ? -5 : 5)} y={c.T + 12} anchor={Mx > c.R - 90 ? 'end' : 'start'} series="lib-c3" bold>
                    M = {min.status === 'ok' ? min.M : ''}
                  </HaloText>
                ) : null}
                {Px !== null ? (
                  <HaloText x={Px + (Px > c.R - 120 ? -5 : 5)} y={c.T + (near ? 28 : 12)} anchor={Px > c.R - 120 ? 'end' : 'start'} series="lib-c4" bold>
                    M from proof = {proof}
                  </HaloText>
                ) : null}
              </g>
            )
          }}
        </XYPlot>
      </div>
      <LegendList>
        <Key c="lib-c1">inside the band</Key>
        <Key c="lib-c2">outside the band</Key>
        <Key c="lib-c3" dashed>
          smallest M
        </Key>
        <Key c="lib-c4" dashed>
          M from the proof
        </Key>
      </LegendList>
      <StatGrid cols={4}>
        <Stat label="Smallest M" value={min.status === 'ok' ? String(min.M) : '—'} />
        <Stat label="M from the proof" value={proof === null ? '—' : String(proof)} />
        <Stat label="Terms outside the band before M" value={outside === null ? '—' : String(outside)} />
        <Stat label="d(M) = |x_M − L|" value={min.status === 'ok' ? sig4(dist41(seq, min.M, Lc)) : '—'} />
      </StatGrid>
      <Lines>
        {min.status === 'none' ? (
          <p role="status" className="font-semibold">
            No M exists: terms at distance at least ε from L occur beyond every index
          </p>
        ) : min.M > N ? (
          <p role="status" className="font-semibold">
            M = {min.M} (beyond the plotted window; increase N_plot)
          </p>
        ) : null}
        {proof !== null && proof > N ? <p>The proof gives M = {proof}, beyond the plotted window.</p> : null}
        <p className="text-ink-muted">{meaning}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function CandidatePanel({ cand }: { cand: 0 | 1 }) {
  const ns = ints(1, 20)
  const vals = ns.map((n) => term42('P', n))
  const inside = vals.map((v) => insideBand(v, cand, 1))
  return (
    <XYPlot
      label={`Plot of x_n = (−1)^n (1 + 1/n) for n = 1 to 20 against the candidate limit x = ${cand}. The band ${cand === 1 ? '(0, 2)' : '(−1, 1)'} is shaded. ${cand === 1 ? 'Even-indexed terms (1.5, 1.25, …) lie inside the band; odd-indexed terms (−2, −1.33, …) lie outside.' : 'Every term has absolute value greater than 1, so every term is outside.'}`}
      x={[0, 21]}
      y={[-2.2, 2.2]}
      xTicks={[0, 5, 10, 15, 20]}
      yTicks={[-2, -1, 0, 1, 2]}
      xLabel="n"
      height={(w) => Math.min(340, Math.max(250, w * 0.62))}
    >
      {(c) => (
        <g>
          <BandBox c={c} y1={c.sy(cand + 1)} y2={c.sy(cand - 1)} />
          <HLine c={c} py={c.sy(1)} col="lib-c3" width={1} dashed />
          <HLine c={c} py={c.sy(-1)} col="lib-c3" width={1} dashed />
          <HLine c={c} py={c.sy(cand)} col="muted" width={1.5} />
          <Dots pts={ns.map((n, i) => [c.sx(n), c.sy(vals[i])])} c={(i) => (inside[i] ? 'lib-c1' : 'lib-c2')} r={4} />
          <HaloText x={c.L + 6} y={c.sy(cand) + 16}>
            candidate x = {cand}
          </HaloText>
          <HaloText x={c.R - 4} y={c.sy(1) - 10} anchor="end" series="lib-c3">
            terms approach 1
          </HaloText>
          <HaloText x={c.R - 4} y={c.sy(-1) + 20} anchor="end" series="lib-c3">
            terms approach −1
          </HaloText>
          {cand === 1 ? (
            <g>
              <path d={`M${c.sx(10.6) - 5},${c.sy(1.1)} H${c.sx(10.6)} V${c.sy(-1.0909)} H${c.sx(10.6) - 5}`} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={1.75} />
              <HaloText x={c.sx(10.6) - 10} y={c.sy(0.15)} anchor="end" series="lib-c4">
                gap &gt; 2, so one of
              </HaloText>
              <HaloText x={c.sx(10.6) - 10} y={c.sy(0.15) + 15} anchor="end" series="lib-c4">
                them is ≥ 1 from x
              </HaloText>
            </g>
          ) : null}
        </g>
      )}
    </XYPlot>
  )
}

export function F42Fig() {
  return (
    <Fig
      id="f4-2"
      number="4.3"
      title="No band of half-width 1 can hold the terms of (−1)^n (1 + 1/n) from some point on."
      note="Each panel tests one candidate limit with the bad tolerance ε0 = 1. Terms close to 1 and terms close to −1 keep appearing beyond every index, and no band of total width 2 can contain both kinds, so the sequence converges to no x."
    >
      <div className="space-y-6">
        <Panel title="(a) candidate x = 1, band (0, 2)">
          <CandidatePanel cand={1} />
        </Panel>
        <Panel title="(b) candidate x = 0, band (−1, 1)">
          <CandidatePanel cand={0} />
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c1">term inside the band</Key>
        <Key c="lib-c2">term outside the band</Key>
        <Key c="lib-c3" dashed>
          the values 1 and −1 that the terms approach
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

const I42_DEFAULT = { seq: 'P' as Seq42, x: 1, e: 1, M: 10 }

export function I42Fig() {
  const [seq, setSeq] = useState<Seq42>(I42_DEFAULT.seq)
  const [x, setX] = useState(I42_DEFAULT.x)
  const [e, setE] = useState(I42_DEFAULT.e)
  const [Mi, setMi] = useState(I42_DEFAULT.M)
  const reset = () => {
    setSeq(I42_DEFAULT.seq)
    setX(I42_DEFAULT.x)
    setE(I42_DEFAULT.e)
    setMi(I42_DEFAULT.M)
  }
  const w = useMemo(() => findWitness(seq, x, e, Mi), [seq, x, e, Mi])
  const st = useMemo(() => status42(seq, x, e), [seq, x, e])
  const N = Math.min(600, Math.max(Mi + 20, 40, (w ?? 0) + 3))
  const terms = useMemo(() => ints(1, N).map((n) => term42(seq, n)), [seq, N])
  const qNever = seq === 'Q' && e > Math.max(Math.abs(1 - x), Math.abs(-1 - x))
  const [y0, y1] = useMemo(() => {
    const lo = Math.min(...terms, x - e)
    const hi = Math.max(...terms, x + e)
    const pad = (hi - lo) * 0.1 || 0.5
    return [lo - pad, hi + pad] as [number, number]
  }, [terms, x, e])
  const xTicks = niceTicks(0, N + 1, 6).filter((t) => Number.isInteger(t))
  return (
    <Fig
      id="i4-2"
      number="4.4"
      kind="Interactive"
      title="Defend a candidate limit against a bad tolerance: the challenger searches for a term beyond M that escapes the band."
      note="Choose a candidate limit and a tolerance, then move M. If the challenger always finds a witness beyond M, the tolerance is a “bad ε0” and the sequence does not converge to your candidate. For the convergent sequence R with x = 1, the witnesses run out."
    >
      <ControlGrid max={2}>
        <SelectField label="Sequence" value={seq} onChange={(v) => setSeq(v as Seq42)} options={SEQ42.map((s) => ({ value: s.id, label: `(${s.id}) ${s.label}` }))} />
        <SliderField label="Candidate x" value={x} min={-2} max={2} step={0.01} onChange={setX} format={(v) => M(v.toFixed(2))} />
        <SliderField label="Tolerance ε0" value={e} min={0.05} max={2} step={0.05} onChange={setE} format={(v) => v.toFixed(2)} />
        <SliderField label="Index M" value={Mi} min={1} max={500} step={1} onChange={setMi} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Plot of the first ${N} terms of ${SEQ42.find((s) => s.id === seq)?.label} against the candidate limit x = ${M(x)} with the band x ± ${e}. A vertical line marks M = ${Mi}. ${w !== null ? `The witness is n = ${w}, at distance ${sig4(dist42(seq, w, x))} from x.` : 'No witness is found beyond M.'}`}
          x={[0, N + 1]}
          y={[y0, y1]}
          xTicks={xTicks}
          yTicks={niceTicks(y0, y1, 5)}
          xLabel="n"
        >
          {(c) => (
            <g>
              <g clipPath={c.clip}>
                <BandBox c={c} y1={c.sy(x + e)} y2={c.sy(x - e)} />
                <HLine c={c} py={c.sy(x + e)} col="lib-c1" width={1} dashed />
                <HLine c={c} py={c.sy(x - e)} col="lib-c1" width={1} dashed />
                <HLine c={c} py={c.sy(x)} col="muted" width={1.5} />
                <VLine c={c} px={c.sx(Mi)} col="lib-c3" dashed />
                <Dots
                  pts={terms.map((v, i) => [c.sx(i + 1), c.sy(v)])}
                  c={(i) => {
                    const out = dist42(seq, i + 1, x) >= e - 1e-12 && !insideBand(terms[i], x, e - 1e-12)
                    return i + 1 >= Mi && out ? 'lib-c2' : out ? 'muted' : 'lib-c1'
                  }}
                  r={N > 200 ? 2.2 : 3.6}
                />
                {w !== null ? (
                  <g>
                    <line x1={c.sx(w)} y1={c.sy(term42(seq, w))} x2={c.sx(w)} y2={c.sy(x)} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
                    <circle cx={c.sx(w)} cy={c.sy(term42(seq, w))} r={7} style={{ fill: 'var(--lib-c2)', stroke: 'var(--lib-c4)' }} strokeWidth={2.5} />
                  </g>
                ) : null}
              </g>
              <HaloText x={c.sx(Mi) + 5} y={c.T + 12} series="lib-c3" bold anchor={c.sx(Mi) > c.R - 60 ? 'end' : 'start'}>
                M = {Mi}
              </HaloText>
              {w !== null ? (
                <HaloText x={c.sx(w) + (c.sx(w) > c.R - 150 ? -10 : 10)} y={(c.sy(term42(seq, w)) + c.sy(x)) / 2 + 4} anchor={c.sx(w) > c.R - 150 ? 'end' : 'start'} series="lib-c4" bold>
                  distance {sig4(dist42(seq, w, x))}
                </HaloText>
              ) : null}
            </g>
          )}
        </XYPlot>
      </div>
      <LegendList>
        <Key c="lib-c1">inside the band x ± ε0</Key>
        <Key c="lib-c2">outside the band, index ≥ M (the challenger’s candidates)</Key>
        <Key c="lib-c4">the witness: first escaping term from index M on</Key>
      </LegendList>
      <Lines>
        <p role="status" className="font-semibold">
          {qNever
            ? 'No term is ever ε0 away from x: choose a smaller ε0'
            : w !== null
              ? `Witness: n = ${w}, |x_n − x| = ${sig4(dist42(seq, w, x))}`
              : st.infinite
                ? 'No witness found within 100 000 terms of M'
                : 'No witness beyond M: every term from n = M on is within ε0 of x'}
        </p>
        <p>
          Status:{' '}
          {st.infinite
            ? 'Witnesses exist for every M: x_n does not converge to x (with this ε0)'
            : `From index K = ${st.K} on the terms stay within ε0 of x: this ε0 is not bad`}
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

export function F43Fig() {
  const N = 40
  const s = useMemo(() => partialSquares(N), [])
  const ns = ints(1, N)
  return (
    <Fig
      id="f4-3"
      number="4.5"
      title="The partial sums of 1/k^2 increase but stay below 2, so they converge to their supremum."
      note="Each dot is a partial sum s_n. The dots never go down and never pass the bound 2 − 1/n, so the monotone convergence theorem says they converge to their supremum. The value π²/6 is Euler’s; the theorem only guarantees that some limit exists."
    >
      <XYPlot
        label="Plot of the partial sums s_n of 1/k² for n = 1 to 40, increasing from 1 through 1.25, 1.361, 1.424 to about 1.62. The dashed curve 2 − 1/n lies above every dot after n = 1; the line y = 2 is an upper bound; the line y = π²/6 ≈ 1.6449 is the supremum."
        x={[0, 41]}
        y={[0.9, 2.05]}
        xTicks={[0, 5, 10, 15, 20, 25, 30, 35, 40]}
        yTicks={[1, 1.25, 1.5, 1.75, 2]}
        xLabel="n"
        height={(w) => Math.min(400, Math.max(290, w * 0.72))}
      >
        {(c) => (
          <g>
            <HLine c={c} py={c.sy(2)} col="muted" width={1.5} />
            <HLine c={c} py={c.sy(SUP43)} col="lib-c2" width={1.75} />
            <PolyLine pts={ns.map((n) => [c.sx(n), c.sy(2 - 1 / n)])} c="lib-c3" dashed width={1.75} />
            <Dots pts={ns.map((n, i) => [c.sx(n), c.sy(s[i])])} c="lib-c1" r={3.6} />
            <path d={`M${c.sx(2)},${c.sy(s[1])} L${c.sx(3) - 3},${c.sy(s[2]) + 3}`} style={{ stroke: INK_MUTED }} strokeWidth={1.5} fill="none" />
            <line x1={c.sx(5.2)} y1={c.sy(1.18)} x2={c.sx(2.6)} y2={c.sy(s[2]) + 4} style={{ stroke: INK_MUTED }} strokeWidth={0.8} />
            <HaloText x={c.sx(5.4)} y={c.sy(1.17)}>
              s_(n+1) − s_n = 1/(n+1)² &gt; 0
            </HaloText>
            <HaloText x={c.L + 6} y={c.sy(2) + 17}>
              upper bound 2
            </HaloText>
            <HaloText x={c.sx(10)} y={c.sy(1.79)} series="lib-c3">
              bound 2 − 1/n
            </HaloText>
            <HaloText x={c.R - 4} y={c.sy(SUP43) - 38} anchor="end" size={12}>
              beyond the course: Euler
            </HaloText>
            <HaloText x={c.R - 4} y={c.sy(SUP43) - 22} anchor="end" series="lib-c2" bold>
              sup = π²/6 ≈ 1.6449
            </HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">partial sums s_n = 1 + 1/4 + … + 1/n² (s_1 = 1, s_2 = 1.25, s_10 ≈ 1.5498, s_40 ≈ 1.6202)</Key>
        <Key c="lib-c3" dashed>
          bound 2 − 1/n (equal to s_n only at n = 1)
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

export function F44Fig() {
  const N = 60
  const ns = ints(1, N)
  return (
    <Fig
      id="f4-4"
      number="4.6"
      title="The irregular sequence (n + sin n)/(2n + 1) is trapped in a funnel that closes at 1/2."
      note="The dots are x_n; the curves are the lower and upper sequences a_n and b_n. The dots move irregularly because of sin n, but they never leave the funnel, and the funnel closes at 1/2, so x_n → 1/2. For comparison x_10 ≈ 0.4503 and x_100 ≈ 0.4950."
    >
      <XYPlot
        label="Plot of x_n = (n + sin n)/(2n + 1) for n = 1 to 60, joined by a faint line. Two curves a_n = 1/2 − 3/(2(2n+1)) and b_n = 1/2 + 3/(2(2n+1)) start at 0 and 1 for n = 1 and close in on the dashed line y = 1/2; every dot lies between them."
        x={[0, 61]}
        y={[0, 1]}
        xTicks={[0, 10, 20, 30, 40, 50, 60]}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xLabel="n"
        right={62}
        height={(w) => Math.min(400, Math.max(290, w * 0.72))}
      >
        {(c) => {
          const up = ns.map((n) => [c.sx(n), c.sy(envHigh(n))] as [number, number])
          const lo = ns.map((n) => [c.sx(n), c.sy(envLow(n))] as [number, number])
          return (
            <g>
              <path d={`M${up.map(([a, b]) => `${a},${b}`).join(' L')} L${[...lo].reverse().map(([a, b]) => `${a},${b}`).join(' L')} Z`} style={{ fill: 'var(--lib-c3)' }} opacity={0.14} />
              <HLine c={c} py={c.sy(0.5)} col="muted" width={1.25} dashed />
              <PolyLine pts={up} c="lib-c3" width={1.75} />
              <PolyLine pts={lo} c="lib-c3" width={1.75} />
              <PolyLine pts={ns.map((n) => [c.sx(n), c.sy(xD(n))])} c="muted" width={1} opacity={0.5} />
              <Dots pts={ns.map((n) => [c.sx(n), c.sy(xD(n))])} c="lib-c1" r={3.4} />
              <line x1={c.sx(40)} y1={c.sy(envHigh(40))} x2={c.sx(36)} y2={c.sy(0.7) + 3} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={0.9} />
              <line x1={c.sx(40)} y1={c.sy(envLow(40))} x2={c.sx(36)} y2={c.sy(0.3) - 11} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={0.9} />
              <HaloText x={c.sx(36)} y={c.sy(0.7)} anchor="end" series="lib-c3">
                b_n = 1/2 + 3/(2(2n+1))
              </HaloText>
              <HaloText x={c.sx(36)} y={c.sy(0.3)} anchor="end" series="lib-c3">
                a_n = 1/2 − 3/(2(2n+1))
              </HaloText>
              <HaloText x={c.R + 6} y={c.sy(0.5) + 4}>
                limit 1/2
              </HaloText>
            </g>
          )
        }}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">x_n (radians): x_1 ≈ 0.6138, x_10 ≈ 0.4503</Key>
        <Key c="lib-c3">envelopes a_n and b_n (a_1 = 0, b_1 = 1)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

export function F45Fig() {
  const els60 = useMemo(() => ints(1, 60).map(elemE), [])
  const els400 = useMemo(() => ints(1, 400).map(elemE).filter((v) => v > 0.99 && v < 1.01), [])
  const n1 = countIn(0.9, 1.1, 60)
  const n2 = countIn(-1.1, -0.9, 60)
  const n3 = countIn(0.25, 0.75, 60)
  const n4 = countIn(0.99, 1.01, 400)
  return (
    <Fig
      id="f4-5"
      number="4.7"
      title="The set E = {(−1)^n + 1/n} crowds around −1 and 1 and nowhere else."
      note="Ticks mark elements of E. Every interval around 1 or −1, however small, contains infinitely many of them, so these are the cluster points; around 0.5 there is an empty interval. Neither cluster point belongs to E, so E is not closed."
    >
      <ChartFrame
        label={`Number line from −1.5 to 1.75 with a tick for each element (−1)^n + 1/n, n = 1 to 60: odd-indexed elements 0, −0.667, −0.8, … crowd down towards −1, even-indexed elements 1.5, 1.25, 1.167, … crowd towards 1. Hollow circles at −1 and 1 are cluster points not in E. The interval (0.9, 1.1) holds ${n1} elements and (−1.1, −0.9) holds ${n2}; the interval (0.25, 0.75) holds ${n3}.`}
        height={() => 250}
      >
        {(W) => {
          const L = 16
          const R = W - 16
          const sx = (v: number) => L + ((v + 1.5) / 3.25) * (R - L)
          const y0 = 150
          return (
            <g>
              <HAxis sx={sx} y={y0} from={-1.5} to={1.75} ticks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5]} labelled={[-1, 0, 1]} fmtLabel={(v) => (v === 0 ? '0' : v > 0 ? String(v) : `−${Math.abs(v)}`)} />
              {els60.map((v, i) => (
                <line key={i} x1={sx(v)} y1={y0 - 16} x2={sx(v)} y2={y0} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1.4} />
              ))}
              {[-1, 1].map((p) => (
                <g key={p}>
                  <circle cx={sx(p)} cy={y0} r={6} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
                  <HaloText x={sx(p)} y={y0 + 42} anchor="middle" series="lib-c2" size={12}>
                    cluster point
                  </HaloText>
                  <HaloText x={sx(p)} y={y0 + 57} anchor="middle" series="lib-c2" size={12}>
                    (not in E)
                  </HaloText>
                </g>
              ))}
              <path d={`M${sx(0.9)},${y0 - 24} v-6 H${sx(1.1)} v6`} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.75} />
              <line x1={sx(1)} y1={y0 - 30} x2={sx(1)} y2={y0 - 62} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={0.9} />
              <HaloText x={sx(1)} y={y0 - 68} anchor="middle" series="lib-c2" bold>
                {n1} points (n ≤ 60)
              </HaloText>
              <path d={`M${sx(0.25)},${y0 - 24} v-6 H${sx(0.75)} v6`} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.75} />
              <HaloText x={sx(0.5)} y={y0 - 54} anchor="middle" series="lib-c3" bold>
                no points: 0.5
              </HaloText>
              <HaloText x={sx(0.5)} y={y0 - 38} anchor="middle" series="lib-c3" bold>
                is not a cluster point
              </HaloText>
            </g>
          )
        }}
      </ChartFrame>
      <Panel title="Zoom of (0.99, 1.01), elements with n ≤ 400">
        <ChartFrame label={`Magnified number line from 0.99 to 1.01 with ${n4} ticks, the elements 1 + 1/n for even n from 102 to 400; they pile up towards 1 at the left end.`} height={(w) => (w < 220 ? 126 : 98)}>
          {(W) => {
            const L = 16
            const R = W - 16
            const sx = (v: number) => L + ((v - 0.99) / 0.02) * (R - L)
            // In a narrow panel the caption wraps onto three lines, so the axis moves down by `o`.
            const o = W < 220 ? 28 : 0
            return (
              <g>
                <HAxis sx={sx} y={62 + o} from={0.99} to={1.01} ticks={[0.99, 1, 1.01]} labelled={[0.99, 1, 1.01]} fmtLabel={(v) => v.toFixed(2)} />
                {els400.map((v, i) => (
                  <line key={i} x1={sx(v)} y1={42 + o} x2={sx(v)} y2={62 + o} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1} />
                ))}
                <circle cx={sx(1)} cy={62 + o} r={5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
                {(W < 220 ? [`${n4} points`, '(n ≤ 400):', 'still crowded'] : [`${n4} points (n ≤ 400): still crowded`]).map((line, i) => (
                  <HaloText key={line} x={W - 8} y={22 + i * 15} anchor="end" series="lib-c2" bold>
                    {line}
                  </HaloText>
                ))}
              </g>
            )
          }}
        </ChartFrame>
      </Panel>
      <LegendList>
        <Key c="lib-c1">elements of E (one tick each)</Key>
        <Key c="lib-c2">cluster point, bracket with {n1} points around 1 (and {n2} around −1)</Key>
        <Key c="lib-c3">interval around 0.5 with {n3} points</Key>
      </LegendList>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'f4-4':
      return <F44Fig />
    case 'f4-5':
      return <F45Fig />
    default:
      return null
  }
}
