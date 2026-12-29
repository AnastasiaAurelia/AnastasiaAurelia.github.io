import { useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BandRect, BarLayer, CheckField, Curve, Fig, HaloText, Hint, IntegerField, Panel, PanelGrid, STROKE, Status, Tag, VLine, boxSw, seriesColour, thinTicks, tidy } from './shared'
import {
  F12,
  F13,
  F14,
  HELP_DESK,
  I11_DEFAULT,
  I11_PRESETS,
  I12_DEFAULT,
  TABLE_X,
  axisTop,
  binomPmf,
  clampInt,
  hyperPmf,
  hyperSd,
  binomSd,
  i12,
  rangeProb,
  strings4,
  tableStats,
} from './math-ch01'

const f4 = (v: number) => v.toFixed(4)
const f2 = (v: number) => v.toFixed(2)

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const st = tableStats(HELP_DESK)!
  const lo = st.mean - st.sd
  const hi = st.mean + st.sd
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="The help-desk ticket table drawn as a bar chart, with the interval 2 to 4 shaded."
      note="Bar height is the probability of that count. The shaded bars add to 0.70; all seven bars add to 1. The dashed line is the mean 2.63, not a possible count."
    >
      <ChartPlot
        x={[-0.7, 6.7]}
        y={[0, 0.35]}
        xTicks={[0, 1, 2, 3, 4, 5, 6]}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="Tickets in the 9:00 hour"
        yLabel="probability"
        padBottom={26}
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.6)))}
        label="Bar chart of the help-desk table: probabilities 0.05, 0.15, 0.30, 0.25, 0.15, 0.07 and 0.03 for 0 to 6 tickets; bars 2 to 4 are highlighted and total 0.70; a dashed line marks the mean 2.63 and a band marks one standard deviation either side, 1.25 to 4.01."
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[lo, hi]} y={[0.335, 0.35]} series="lib-c2" opacity={0.3} />
            <BarLayer c={c} bars={TABLE_X.filter((x) => x < 2 || x > 4).map((x) => ({ x, h: HELP_DESK[x], title: `P(X = ${x}) = ${HELP_DESK[x].toFixed(2)}` }))} width={0.7} series="muted" opacity={0.35} />
            <BarLayer c={c} bars={[2, 3, 4].map((x) => ({ x, h: HELP_DESK[x], title: `P(X = ${x}) = ${HELP_DESK[x].toFixed(2)}` }))} width={0.7} series="lib-c1" opacity={0.9} />
            <VLine c={c} x={st.mean} series="lib-c2" dash="6 4" width={2} />
            {TABLE_X.map((x) => (
              <HaloText key={x} x={c.sx(x)} y={c.sy(HELP_DESK[x]) - 5} anchor="middle" size={12}>
                {HELP_DESK[x].toFixed(2)}
              </HaloText>
            ))}
            <HaloText x={c.sx(st.mean) + 6} y={c.sy(0.32)} series="lib-c2" size={12}>
              mean 2.63
            </HaloText>
            <path d={`M${c.sx(1.65)},${c.box.b + 24} V${c.box.b + 30} H${c.sx(4.35)} V${c.box.b + 24}`} className="fill-none stroke-ink" strokeWidth={1.5} />
            <text x={(c.sx(1.65) + c.sx(4.35)) / 2} y={c.box.b + 46} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
              P(2 ≤ X ≤ 4) = 0.70
            </text>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'counts 2 to 4 (shaded)' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] bg-ink-muted opacity-40" />, label: 'other counts' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'mean 2.63' },
          { swatch: boxSw(1, true), label: `mean ± one standard deviation (σ = ${f4(st.sd)}): ${f2(lo)} to ${f2(hi)}` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

/** Transparent drag columns over a bar chart: pointer position sets the raw weight of that bar (0…1, step 0.01). */
function DragColumns({ c, count, onSet }: { c: ChartCtx; count: number; onSet: (i: number, w: number) => void }) {
  const set = (e: ReactPointerEvent<SVGRectElement>, i: number) => {
    const svg = e.currentTarget.ownerSVGElement
    if (!svg) return
    const r = svg.getBoundingClientRect()
    const frac = (c.box.b - (e.clientY - r.top)) / (c.box.b - c.box.t)
    onSet(i, Math.min(1, Math.max(0, Math.round(frac * 100) / 100)))
  }
  return (
    <g aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          x={c.sx(i - 0.5)}
          y={c.box.t}
          width={c.sx(i + 0.5) - c.sx(i - 0.5)}
          height={c.box.b - c.box.t}
          style={{ fill: 'transparent', cursor: 'ns-resize', touchAction: 'none' }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId)
            set(e, i)
          }}
          onPointerMove={(e) => {
            if (e.buttons) set(e, i)
          }}
        />
      ))}
    </g>
  )
}

function I11Fig() {
  const [w, setW] = useState<number[]>([...I11_DEFAULT.weights])
  const [a, setA] = useState(I11_DEFAULT.a)
  const [b, setB] = useState(I11_DEFAULT.b)
  const st = useMemo(() => tableStats(w), [w])
  const prob = st && a <= b ? rangeProb(st.p, a, b) : null
  const setOne = (i: number, v: number) => setW((cur) => cur.map((x, j) => (j === i ? v : x)))
  const preset = (key: keyof typeof I11_PRESETS) => setW([...I11_PRESETS[key]])
  const reset = () => {
    setW([...I11_DEFAULT.weights])
    setA(I11_DEFAULT.a)
    setB(I11_DEFAULT.b)
  }
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      title="Build a probability table and watch its mean and spread."
      note="Weights are rescaled so the bars always total 1. The line is the mean; the band is one standard deviation each side. Moving weight outward widens the band."
    >
      <ControlGrid>
        {TABLE_X.map((x) => (
          <SliderField key={x} label={`Weight of x = ${x}`} value={w[x]} min={0} max={1} step={0.01} onChange={(v) => setOne(x, v)} format={(v) => v.toFixed(2)} />
        ))}
      </ControlGrid>
      <div className="mt-4 grid grid-cols-1 gap-4 @min-[30rem]:grid-cols-2">
        <IntegerField label="Interval start a" value={a} min={0} max={6} onChange={setA} />
        <IntegerField label="Interval end b" value={b} min={0} max={6} onChange={setB} />
      </div>
      <div className="mt-4">
        <ButtonRow label="Presets">
          <ActionButton onClick={() => preset('helpDesk')}>Help desk</ActionButton>
          <ActionButton onClick={() => preset('extremes')}>Two extremes</ActionButton>
          <ActionButton onClick={() => preset('single')}>Single value</ActionButton>
          <ActionButton onClick={() => preset('uniform')}>Uniform</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[-0.7, 6.7]}
          y={[0, 1]}
          xTicks={[0, 1, 2, 3, 4, 5, 6]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          yFormat={(v) => v.toFixed(2)}
          xLabel="value x (drag a bar, or use the sliders)"
          yLabel="probability"
          height={() => 280}
          label={st ? `Bar chart of the normalised probabilities ${st.p.map((q) => q.toFixed(4)).join(', ')} for x = 0 to 6. Mean ${f4(st.mean)}, standard deviation ${f4(st.sd)}.` : 'Bar chart with no probability: every weight is zero.'}
        >
          {(c) =>
            st ? (
              <g>
                <BandRect c={c} x={[st.mean - st.sd, st.mean + st.sd]} series="lib-c2" opacity={0.16} />
                <BarLayer c={c} bars={TABLE_X.filter((x) => !(x >= a && x <= b)).map((x) => ({ x, h: st.p[x], title: `p${x} = ${f4(st.p[x])}` }))} width={0.7} series="lib-c1" opacity={0.9} />
                <BarLayer c={c} bars={TABLE_X.filter((x) => x >= a && x <= b).map((x) => ({ x, h: st.p[x], title: `p${x} = ${f4(st.p[x])}` }))} width={0.7} series="lib-c3" opacity={0.95} />
                <VLine c={c} x={st.mean} series="lib-c2" dash="6 4" width={2} />
                <DragColumns c={c} count={7} onSet={setOne} />
              </g>
            ) : (
              <DragColumns c={c} count={7} onSet={setOne} />
            )
          }
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'probability of each value' },
          { swatch: boxSw(2), label: 'values from a to b' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'mean' },
          { swatch: boxSw(1, true), label: 'mean ± one standard deviation' },
        ]}
      />
      {st ? (
        <>
          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-2 font-mono text-sm text-ink" aria-live="polite">
            {TABLE_X.map((x) => (
              <p key={x} className="rounded-sm border border-line-strong px-2 py-1">
                p<sub>{x}</sub> = {f4(st.p[x])}
              </p>
            ))}
          </div>
          <div className="mt-3">
            <StatGrid cols={3}>
              <Stat label="Mean μ" value={f4(st.mean)} />
              <Stat label="E[X²]" value={f4(st.ex2)} />
              <Stat label="Variance" value={f4(st.variance)} />
              <Stat label="Standard deviation σ" value={f4(st.sd)} />
              <Stat label={`P(${a} ≤ X ≤ ${b})`} value={prob === null ? '—' : f4(prob)} emphasis />
            </StatGrid>
          </div>
          {a > b ? <Status>Choose a at most b</Status> : null}
        </>
      ) : (
        <Status>Add some probability: all weights are zero</Status>
      )}
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const GROUP_TOTALS = binomPmf(F12.n, F12.p)
const strStrings = strings4()

function F12Fig() {
  const rowH = 17
  const headH = 38 // two text lines, so the drawing stays narrow enough for a 320px phone
  const x0 = 6
  const sq = 13
  const gap = 3
  // vertical layout
  let y = 4
  const groups = [0, 1, 2, 3, 4].map((k) => {
    const rows = strStrings.filter((s) => s.k === k)
    const top = y
    y += headH + rows.length * rowH + 4
    return { k, rows, top }
  })
  const H = y
  const W = 268
  const perString = (k: number) => F12.p ** k * (1 - F12.p) ** (F12.n - k)
  return (
    <Fig
      id="f1-2"
      number="1.3"
      title="All sixteen outcomes of four trials, grouped by number of successes, and the binomial table they produce."
      note="In the left panel every row is one outcome, and rows in the same group have the same probability. The right panel multiplies group size by that probability. The totals sum to 1."
    >
      <PanelGrid cols={2}>
        <Panel title="The 16 strings (S = success, F = failure)">
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} role="img" aria-label="The sixteen strings of S and F for four trials with p = 0.3, grouped by the number of successes k = 0 to 4. Group sizes 1, 4, 6, 4, 1; each string with k successes has probability 0.3 to the k times 0.7 to the 4 minus k. The six strings with two successes are highlighted: 6 times 0.0441 equals 0.2646." className="block h-auto max-w-full select-none">
            {groups.map(({ k, rows, top }) => {
              const hot = k === 2
              return (
                <g key={k}>
                  {hot ? <rect x={0} y={top + headH - 2} width={W} height={rows.length * rowH + 2} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.14 }} /> : null}
                  <text x={x0} y={top + 14} className="fill-ink text-[12px] font-semibold">
                    k = {k}: each string {f4(perString(k))}
                  </text>
                  {rows.map((r, j) => (
                    <g key={r.s}>
                      {r.s.split('').map((ch, i) => (
                        <rect key={i} x={x0 + i * (sq + gap)} y={top + headH + j * rowH + 1} width={sq} height={sq} rx={2} style={ch === 'S' ? { fill: 'var(--lib-c1)', stroke: 'var(--lib-c1)' } : { fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
                      ))}
                      <text x={x0 + 4 * (sq + gap) + 8} y={top + headH + j * rowH + 12} className="fill-ink-muted font-mono text-[11px]">
                        {r.s}
                      </text>
                    </g>
                  ))}
                  {hot ? (
                    <text x={x0 + 4 * (sq + gap) + 62} y={top + headH + 3 * rowH + 12} className="fill-ink text-[12px] font-semibold">
                      6 × 0.0441 = 0.2646
                    </text>
                  ) : null}
                  {!hot ? (
                    <text x={x0} y={top + 30} className="fill-ink-muted text-[11px]">
                      {rows.length} × {f4(perString(k))} = {f4(GROUP_TOTALS[k])}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </svg>
        </Panel>
        <Panel title="Group totals: the binomial table">
          <ChartPlot x={[-0.6, 4.6]} y={[0, 0.5]} xTicks={[0, 1, 2, 3, 4]} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} yFormat={(v) => v.toFixed(1)} xLabel="number of successes k" yLabel="probability" height={() => 320} label="Bar chart of the binomial table for n = 4, p = 0.3: 0.2401, 0.4116, 0.2646, 0.0756 and 0.0081 for k = 0 to 4; the bar for k = 2 is highlighted.">
            {(c) => (
              <g>
                <BarLayer c={c} bars={[0, 1, 3, 4].map((k) => ({ x: k, h: GROUP_TOTALS[k] }))} width={0.7} series="muted" opacity={0.35} />
                <BarLayer c={c} bars={[{ x: 2, h: GROUP_TOTALS[2] }]} width={0.7} series="lib-c1" opacity={0.9} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <HaloText key={k} x={c.sx(k)} y={c.sy(GROUP_TOTALS[k]) - 5} anchor="middle" size={12}>
                    {f4(GROUP_TOTALS[k])}
                  </HaloText>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function I12Fig() {
  const [n, setN] = useState(I12_DEFAULT.n)
  const [p, setP] = useState(I12_DEFAULT.p)
  const [a, setA] = useState(I12_DEFAULT.a)
  const [b, setB] = useState(I12_DEFAULT.b)
  const [failures, setFailures] = useState(I12_DEFAULT.failures)
  const r = useMemo(() => i12({ n, p, a, b, failures }), [n, p, a, b, failures])
  const top = axisTop(r.pmf)
  const ks = useMemo(() => Array.from({ length: n + 1 }, (_, k) => k), [n])
  const what = failures ? 'failures' : 'successes'
  const reset = () => {
    setN(I12_DEFAULT.n)
    setP(I12_DEFAULT.p)
    setA(I12_DEFAULT.a)
    setB(I12_DEFAULT.b)
    setFailures(I12_DEFAULT.failures)
  }
  return (
    <Fig
      id="i1-2"
      number="1.4"
      kind="Interactive"
      title="Explore a binomial distribution and the probability of a range."
      note="The bars show P(X = k); the highlighted bars are the chosen range and their total is the readout. Changing p moves the peak and skews the shape; changing n widens it more slowly than it moves it."
    >
      <ControlGrid max={2}>
        <SliderField label="Number of trials n" value={n} min={1} max={60} step={1} onChange={(v) => setN(clampInt(v, 1, 60))} format={(v) => String(v)} />
        <SliderField label="Success probability p" value={p} min={0} max={1} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-4 grid grid-cols-1 gap-4 @min-[30rem]:grid-cols-2">
        <IntegerField label="Range start a" value={r.a} min={0} max={n} onChange={setA} />
        <IntegerField label="Range end b" value={r.b} min={0} max={n} onChange={setB} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <CheckField label="Count failures instead" checked={failures} onChange={setFailures} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[-0.7, n + 0.7]}
          y={[0, top]}
          xTicks={(w) => thinTicks(n, w)}
          yTicks={tidy(0, top, 5)}
          yFormat={(v) => v.toFixed(2)}
          xLabel={`k = number of ${what}`}
          yLabel="probability"
          height={() => 290}
          label={`Bar chart of the binomial distribution with n = ${n} and ${what} probability ${r.pc.toFixed(2)}. Mean ${f4(r.mean)}, standard deviation ${f4(r.sd)}. Highlighted range ${r.a} to ${r.b}${r.range === null ? ' is invalid' : ` has probability ${f4(r.range)}`}.`}
        >
          {(c) => (
            <g>
              <BandRect c={c} x={[r.mean - r.sd, r.mean + r.sd]} series="lib-c3" opacity={0.14} />
              <BarLayer c={c} bars={ks.filter((k) => r.badOrder || k < r.a || k > r.b).map((k) => ({ x: k, h: r.pmf[k], title: `P(X = ${k}) = ${f4(r.pmf[k])}` }))} width={0.8} series="lib-c1" opacity={0.85} />
              <BarLayer c={c} bars={ks.filter((k) => !r.badOrder && k >= r.a && k <= r.b).map((k) => ({ x: k, h: r.pmf[k], title: `P(X = ${k}) = ${f4(r.pmf[k])}` }))} width={0.8} series="lib-c2" opacity={0.95} />
              <VLine c={c} x={r.mean} series="lib-c3" dash="6 4" width={2} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'P(X = k)' },
          { swatch: boxSw(1), label: 'chosen range a to b' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'mean np' },
          { swatch: boxSw(2, true), label: 'mean ± one standard deviation' },
        ]}
      />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label={failures ? 'Mean n(1 − p)' : 'Mean np'} value={f4(r.mean)} />
          <Stat label="Standard deviation" value={f4(r.sd)} />
          <Stat label={`P(${r.a} ≤ X ≤ ${r.b})`} value={r.range === null ? '—' : f4(r.range)} emphasis />
          <Stat label={`P(X ≤ ${r.b})`} value={f4(r.atMost)} />
          <Stat label={`P(X ≥ ${r.a})`} value={f4(r.atLeast)} />
        </StatGrid>
      </div>
      {r.badOrder ? <Status>Choose a at most b</Status> : null}
      {failures ? <Status>Mirror image: P(failures = k) = P(successes = n − k)</Status> : null}
      {r.pc <= 0 ? <Status>{`p = 0 for the counted outcome: all probability sits at k = 0 and the standard deviation is 0.0000`}</Status> : null}
      {r.pc >= 1 ? <Status>{`p = 1 for the counted outcome: all probability sits at k = n = ${n} and the standard deviation is 0.0000`}</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

const F13_S = binomPmf(F13.n, F13.pS)
const F13_D = binomPmf(F13.n, F13.pD)

function F13Fig() {
  const ks = Array.from({ length: F13.n + 1 }, (_, k) => k)
  const hs = F13_S[F13.kS]
  return (
    <Fig
      id="f1-3"
      number="1.5"
      title="Counting mobile sessions and counting desktop sessions are mirror images."
      note="Two bars sit at each k, one for each description of the same sample. Reflecting about k = 7.5 turns one distribution into the other."
    >
      <ChartPlot
        x={[-0.8, 15.8]}
        y={[0, 0.25]}
        xTicks={(w) => thinTicks(15, w)}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="k (sessions counted)"
        yLabel="probability"
        height={(w) => Math.round(Math.min(380, Math.max(270, w * 0.55)))}
        label="Two bar charts on one axis for 15 sessions: S, mobile sessions with p = 0.45, and D, desktop sessions with p = 0.55. They are mirror images about k = 7.5. P(S = 6) = P(D = 9) = 0.1914, joined by an arrow."
      >
        {(c) => (
          <g>
            <BarLayer c={c} bars={ks.filter((k) => k !== F13.kS).map((k) => ({ x: k - 0.2, h: F13_S[k], title: `P(S = ${k}) = ${f4(F13_S[k])}` }))} width={0.38} series="lib-c1" opacity={0.5} />
            <BarLayer c={c} bars={ks.filter((k) => k !== F13.kD).map((k) => ({ x: k + 0.2, h: F13_D[k], title: `P(D = ${k}) = ${f4(F13_D[k])}` }))} width={0.38} series="lib-c2" opacity={0.5} />
            <BarLayer c={c} bars={[{ x: F13.kS - 0.2, h: hs }]} width={0.38} series="lib-c1" opacity={1} />
            <BarLayer c={c} bars={[{ x: F13.kD + 0.2, h: F13_D[F13.kD] }]} width={0.38} series="lib-c2" opacity={1} />
            <VLine c={c} x={7.5} dash="2 4" width={1.5} />
            {/* arrow from the top of S at k = 6 to the top of D at k = 9 */}
            <path d={`M${c.sx(F13.kS - 0.2)},${c.sy(hs) - 4} V${c.sy(0.215)} H${c.sx(F13.kD + 0.2)} V${c.sy(hs) - 10}`} className="fill-none stroke-ink" strokeWidth={1.5} />
            <path d={`M${c.sx(F13.kD + 0.2) - 5},${c.sy(hs) - 15} L${c.sx(F13.kD + 0.2)},${c.sy(hs) - 5} L${c.sx(F13.kD + 0.2) + 5},${c.sy(hs) - 15} Z`} className="fill-ink" />
            <HaloText x={(c.sx(F13.kS - 0.2) + c.sx(F13.kD + 0.2)) / 2} y={c.sy(0.215) - 6} anchor="middle" size={12} bold>
              0.1914
            </HaloText>
            <HaloText x={c.sx(7.5) + 4} y={c.sy(0.245)} size={11}>
              mirror line k = 7.5
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'S ~ Bin(15, 0.45): mobile sessions, mean 6.75' },
          { swatch: boxSw(1), label: 'D ~ Bin(15, 0.55): desktop sessions, mean 8.25' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'mirror line k = 7.5' },
        ]}
      />
      <Hint>Both distributions have standard deviation 1.9267.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

const F14_K = Array.from({ length: F14.n + 1 }, (_, k) => k)
const F14_BIN = binomPmf(F14.n, F14.share)
const F14_SMALL = hyperPmf(F14.small.N, F14.small.K, F14.n)
const F14_LARGE = hyperPmf(F14.large.N, F14.large.K, F14.n)
const F14_SD = [binomSd(F14.n, F14.share), hyperSd(F14.small.N, F14.small.K, F14.n), hyperSd(F14.large.N, F14.large.K, F14.n)]

function F14Fig() {
  const series = [
    { pmf: F14_BIN, s: 'lib-c1' as const, r: 3.5, open: false },
    { pmf: F14_SMALL, s: 'lib-c2' as const, r: 3.5, open: false },
    { pmf: F14_LARGE, s: 'lib-c3' as const, r: 5.5, open: true },
  ]
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="Sampling without replacement matches the binomial only when the group is large."
      note="The series use the same sample size and the same smartphone share. The small group gives a narrower distribution; the large group is almost indistinguishable from the binomial."
    >
      <ChartPlot
        x={[-0.7, 20.7]}
        y={[0, 0.25]}
        xTicks={(w) => thinTicks(20, w)}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="k = smartphone consumers in the sample of 20"
        yLabel="P(S = k)"
        height={(w) => Math.round(Math.min(380, Math.max(270, w * 0.55)))}
        label="Three distributions of the number of smartphone consumers in a sample of 20 with share 0.38: the binomial, exact sampling from 50 customers, and exact sampling from 5000 customers. At k = 7 the values are 0.1774, 0.2205 and 0.1777."
      >
        {(c) => (
          <g>
            <VLine c={c} x={7} dash="2 4" width={1.25} />
            {[2, 1, 0].map((i) => (
              <Curve key={i} c={c} pts={F14_K.map((k) => [k, series[i].pmf[k]] as [number, number])} series={series[i].s} width={i === 2 ? 3 : 2} />
            ))}
            {[2, 1, 0].map((i) =>
              F14_K.map((k) => (
                <circle key={`${i}-${k}`} cx={c.sx(k)} cy={c.sy(series[i].pmf[k])} r={series[i].r} style={{ fill: series[i].open ? 'none' : seriesColour(series[i].s), stroke: seriesColour(series[i].s) }} strokeWidth={series[i].open ? 1.75 : 1} />
              )),
            )}
            <Tag c={c} x={11} y={0.235} series="lib-c2" size={12}>
              k = 7: 0.1774 · 0.2205 · 0.1777
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: `Binomial Bin(20, 0.38), sd ${f4(F14_SD[0])}` },
          { swatch: lineSwatch(STROKE[1]), label: `Exact, 50 customers (19 smartphone), sd ${f4(F14_SD[1])}` },
          { swatch: lineSwatch(STROKE[2]), label: `Exact, 5000 customers (1900 smartphone), sd ${f4(F14_SD[2])}` },
        ]}
      />
      <Hint>At k = 7 the three values are 0.1774 (binomial), 0.2205 (50 customers) and 0.1777 (5000 customers).</Hint>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'i1-2':
      return <I12Fig />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14Fig />
    default:
      return null
  }
}
