import { useId, useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, boxSwatch, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, FnPlot, LegendItem, Plane, PlaneText, SeriesLine, WidthBox, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, SlotRow } from '@/components/library/prob-kit'
import { Fig2, Hint } from './parts-ch07-09'
import { LegendList, SeriesDot, Status } from './shared'
import {
  densityHistogram,
  erlangPdf,
  F81_KS,
  F81_P,
  F82_A,
  F82_B,
  F82_COINS,
  F82_COLLISIONS,
  F82_MERGED,
  F82_ORIGINAL,
  F82_P1,
  F82_P2,
  F82_SLOTS,
  F83_KS,
  F84_DEATHS,
  F84_LAMBDA,
  f84ExpectedStages,
  F85_GAPS,
  F85_TIMES,
  F85_TOTAL,
  GAP_DISTS,
  I81_N_CHOICES,
  i81Compute,
  i81K,
  incidenceTheory,
  pascalMean,
  pascalPmf,
  simulateIncidence,
  slotPath,
  type GapDist,
} from './math-ch08'

const C = (n: 1 | 2 | 3 | 4) => `var(--lib-c${n})`
const SW = ['bg-[var(--lib-c1)]', 'bg-[var(--lib-c2)]', 'bg-[var(--lib-c3)]', 'bg-[var(--lib-c4)]']
const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f8-1 ───────────────────────── */

function F81() {
  const offsets = [-0.15, -0.05, 0.05, 0.15]
  return (
    <Fig2
      id="f8-1"
      number="8.1"
      title="Pascal PMFs of the time of the k-th arrival in a Bernoulli process with p = 0.3."
      note="Each colour shows the PMF of the slot at which the k-th arrival occurs when every slot independently has an arrival with probability 0.3. The geometric PMF (k = 1) peaks at the first slot; for larger k the PMF becomes a hump centred near k/p that spreads like the square root of k."
    >
      <ChartPlot
        x={[0, 33]}
        y={[0, 0.32]}
        xTicks={(w) => Array.from({ length: w < 460 ? 9 : 17 }, (_, i) => i * (w < 460 ? 4 : 2))}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="slot t of the k-th arrival"
        yLabel="P(Y_k = t)"
        label="Stem plots of the probability that the k-th arrival is in slot t, for k = 1, 2, 3 and 5 with p = 0.3, for slots 0 to 32; the means k/p are 3.33, 6.67, 10 and 16.67"
      >
        {({ sx, sy, box }) => (
          <g>
            {F81_KS.map((k, i) => (
              <g key={k}>
                <line x1={sx(pascalMean(k, F81_P))} x2={sx(pascalMean(k, F81_P))} y1={sy(0)} y2={sy(0.3)} style={{ stroke: C((i + 1) as 1), opacity: 0.6 }} strokeWidth={1.25} strokeDasharray="4 3" />
                {Array.from({ length: 33 - k }, (_, j) => k + j).map((t) => {
                  const v = pascalPmf(k, F81_P, t)
                  const x = sx(t + offsets[i])
                  return (
                    <g key={t}>
                      <line x1={x} x2={x} y1={sy(0)} y2={sy(v)} style={{ stroke: C((i + 1) as 1) }} strokeWidth={1.75} />
                      <circle cx={x} cy={sy(v)} r={2.4} style={{ fill: C((i + 1) as 1) }} />
                    </g>
                  )
                })}
              </g>
            ))}
            {F81_KS.map((k, i) => (
              <HaloText key={k} x={sx(pascalMean(k, F81_P))} y={sy(0.307)} anchor="middle" series={SERIES[i]} size={12}>
                k/p
              </HaloText>
            ))}
            <HaloText x={box.r - 4} y={box.t + 28} anchor="end" size={12}>tails continue beyond t = 32</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={F81_KS.map((k, i) => ({ swatch: boxSwatch(SW[i]), label: k === 1 ? 'k = 1 (geometric)' : `k = ${k}` }))} />
      <Hint>Dashed vertical lines mark the means k/p = 3.33, 6.67, 10 and 16.67 (labelled “k/p”).</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function SlotPanel({ width, kind }: { width: number; kind: 'split' | 'merge' }) {
  const arrowId = useId().replace(/:/g, '')
  const x0 = 4
  const w = Math.max(60, width - 8)
  const cw = w / F82_SLOTS
  const cx = (s: number) => x0 + (s - 0.5) * cw
  const full = cw >= 15
  const rows =
    kind === 'split'
      ? [
          { label: 'original (p)', filled: F82_ORIGINAL, series: 'lib-c1' as const, y: 18 },
          { label: 'stream A (pq)', filled: F82_A, series: 'lib-c2' as const, y: 92 },
          { label: 'stream B (p(1 − q))', filled: F82_B, series: 'lib-c3' as const, y: 142 },
        ]
      : [
          { label: 'process 1 (p)', filled: F82_P1, series: 'lib-c1' as const, y: 18 },
          { label: 'process 2 (q)', filled: F82_P2, series: 'lib-c2' as const, y: 68 },
          { label: 'merged (p + q − pq)', filled: F82_MERGED, series: 'lib-c4' as const, y: 118 },
        ]
  const h = kind === 'split' ? 196 : 196
  const bottom = kind === 'split' ? 186 : 186
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={kind === 'split' ? `Splitting: the original stream has arrivals in slots ${F82_ORIGINAL.join(', ')}; coins A or B route them to stream A (slots ${F82_A.join(', ')}) and stream B (slots ${F82_B.join(', ')})` : `Merging: process 1 has arrivals in slots ${F82_P1.join(', ')}, process 2 in slots ${F82_P2.join(', ')}; the merged stream has arrivals in slots ${F82_MERGED.join(', ')} and slots ${F82_COLLISIONS.join(' and ')} are collisions counted once`} className="lib-viz block max-w-full select-none">
      <defs>
        <marker id={`${arrowId}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--color-ink-muted)' }} />
        </marker>
      </defs>
      {kind === 'split'
        ? F82_ORIGINAL.map((s, i) => {
            const toA = F82_COINS[i] === 'A'
            return <line key={s} x1={cx(s)} x2={cx(s)} y1={60} y2={toA ? 89 : 139} style={{ stroke: 'var(--color-ink-muted)', opacity: 0.7 }} strokeWidth={1} markerEnd={`url(#${arrowId}-a)`} />
          })
        : null}
      {rows.map((r) => (
        <g key={r.label}>
          <SlotRow slots={F82_SLOTS} filled={r.filled} series={r.series} x0={x0} w={w} y={r.y} h={22} outlined={kind === 'merge' && r.series === 'lib-c4' ? F82_COLLISIONS : undefined} title={r.label} />
          <HaloText x={x0} y={r.y - 5} size={12} bold>
            {r.label}
          </HaloText>
        </g>
      ))}
      {kind === 'split'
        ? F82_ORIGINAL.map((s, i) => (
            <text key={s} x={cx(s)} y={56} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: F82_COINS[i] === 'A' ? C(2) : C(3) }}>
              {F82_COINS[i]}
            </text>
          ))
        : null}
      {kind === 'merge' ? (
        <g>
          <HaloText x={Math.min(cx(F82_COLLISIONS[0]), width - 36)} y={118 + 22 + 16} anchor="middle" size={12} bold>collision</HaloText>
          <HaloText x={x0 + w} y={118 + 22 + 16} anchor="end" size={12} bold>collision</HaloText>
        </g>
      ) : null}
      <g className="fill-ink-muted text-[11px]">
        {Array.from({ length: F82_SLOTS }, (_, i) => i + 1)
          .filter((s) => full || s === 1 || s % 5 === 0)
          .map((s) => (
            <text key={s} x={cx(s)} y={bottom} textAnchor="middle">
              {s}
            </text>
          ))}
      </g>
    </svg>
  )
}

function F82() {
  return (
    <Fig2
      id="f8-2"
      number="8.2"
      evidence={['SYNTHESIS']}
      title="Splitting one Bernoulli process into two, and merging two independent Bernoulli processes into one."
      note="Each cell is one time slot; a filled cell is an arrival. Left: every arrival of one stream is sent to A or B by an independent coin, and each output is again a Bernoulli process. Right: two independent streams are combined slot by slot; when both have an arrival in the same slot the merged process records a single arrival, which is why its parameter is p + q − pq rather than p + q."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[44rem]:grid-cols-2 @min-[44rem]:gap-6">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Splitting</p>
            <WidthBox initial={300}>{(w) => <SlotPanel width={w} kind="split" />}</WidthBox>
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Merging</p>
            <WidthBox initial={300}>{(w) => <SlotPanel width={w} kind="merge" />}</WidthBox>
          </div>
        </div>
      </div>
      <Hint>Slot numbers 1 to 20 run along the bottom of each panel. Heavy outlines on the merged strip mark the collisions in slots 7 and 19; each is counted as a single arrival.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81() {
  const [mu, setMu] = useState(2)
  const [n, setN] = useState(10)
  const [draw, setDraw] = useState(1)
  const set = <T,>(f: (v: T) => void) => (v: T) => {
    f(v)
    setDraw((d) => d + 1)
  }
  const reset = () => {
    setMu(2)
    setN(10)
    setDraw((d) => d + 1)
  }
  const res = useMemo(() => i81Compute(mu, n), [mu, n])
  const path = useMemo(() => (res.coarse ? [] : slotPath(n, res.p, 8100 + draw * 7919 + n)), [res.coarse, res.p, n, draw])
  const filled = path.filter(Boolean).length
  const K = i81K(mu)
  const ks = Array.from({ length: K + 1 }, (_, k) => k)
  const f4 = (v: number | null) => (v === null ? '—' : fmt(v, 4))
  return (
    <Fig2
      id="i8-1"
      number="8.3"
      kind="Interactive"
      title="From slots to continuous time: a slotted Bernoulli model converges to the Poisson model."
      note="The interval is cut into n slots, each holding an arrival with probability μ/n, so the expected count is μ for every n. As n grows the binomial bars (c1) settle onto the Poisson bars (c2), and the probability that a slot would have needed two arrivals falls towards zero."
    >
      <ControlGrid max={2}>
        <SliderField label="μ = λτ (expected arrivals in the interval)" value={mu} min={0.5} max={8} step={0.5} onChange={set(setMu)} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ButtonRow label="Number of slots n">
        <span className="text-sm text-ink">n (slots):</span>
        {I81_N_CHOICES.map((c) => (
          <ActionButton key={c} pressed={n === c} onClick={() => set(setN)(c)}>
            {c}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow>
        <ActionButton onClick={() => setDraw((d) => d + 1)}>Resample</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <WidthBox initial={560}>
          {(w) => (
            <svg width={w} height={46} viewBox={`0 0 ${w} 46`} role="img" aria-label={res.coarse ? 'Sample path not drawn: slots too coarse' : `Sample path of ${n} slots across the interval with ${filled} filled slots`} className="lib-viz block max-w-full select-none">
              <text x={4} y={12} className="fill-ink-muted text-[11px]">sample path: {n} slots</text>
              {res.coarse ? null : n <= 200 ? (
                <SlotRow slots={n} filled={path.flatMap((f, i) => (f ? [i + 1] : []))} series="lib-c1" x0={4} w={w - 8} y={20} h={22} />
              ) : (
                <g>
                  <rect x={4} y={20} width={w - 8} height={22} className="fill-none stroke-line" />
                  {path.map((f, i) => (f ? <line key={i} x1={4 + ((i + 0.5) / n) * (w - 8)} x2={4 + ((i + 0.5) / n) * (w - 8)} y1={20} y2={42} style={{ stroke: C(1) }} strokeWidth={1} /> : null))}
                </g>
              )}
            </svg>
          )}
        </WidthBox>
      </div>
      <div className="mt-3">
        <ChartPlot
          x={[-0.7, K + 0.7]}
          y={[0, 0.65]}
          xTicks={(w) => ks.filter((k) => (w < 420 ? k % 2 === 0 : true))}
          yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]}
          yFormat={(v) => v.toFixed(1)}
          xLabel="number of arrivals k"
          yLabel="probability"
          label={`Grouped bars of the binomial (${n} slots) and the Poisson(${fmt(mu, 1)}) probabilities for k = 0 to ${K}${res.coarse ? '; binomial not drawn because the slots are too coarse' : ''}`}
          height={(w) => Math.min(340, Math.max(230, w * 0.5))}
        >
          {({ sx, sy }) => {
            const half = Math.max(1.5, (sx(1) - sx(0)) * 0.36)
            return (
              <g>
                {ks.map((k) => (
                  <g key={k}>
                    {res.binomial ? <rect x={sx(k) - half} width={half} y={sy(res.binomial[k])} height={Math.max(0, sy(0) - sy(res.binomial[k]))} style={{ fill: C(1), fillOpacity: 0.85 }} /> : null}
                    <rect x={sx(k)} width={half} y={sy(res.poisson[k])} height={Math.max(0, sy(0) - sy(res.poisson[k]))} style={{ fill: C(2), fillOpacity: 0.85 }} />
                  </g>
                ))}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: `binomial (${n} slots)` },
          { swatch: boxSwatch(SW[1]), label: `Poisson(${fmt(mu, 1)})` },
        ]}
      />
      {res.coarse ? <Status>Slots too coarse: p = μ/n exceeds 1. Increase n.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="p = μ/n" value={fmt(res.p, 4)} />
        <Stat label="binomial P(N = 0) = (1 − p)ⁿ" value={f4(res.binom0)} />
        <Stat label="Poisson P(N = 0) = e^(−μ)" value={fmt(res.poisson0, 4)} />
        <Stat label="TV distance" value={f4(res.tv)} emphasis />
        <Stat label="some slot would hold 2 or more Poisson arrivals" value={fmt(res.multiple, 4)} />
        <Stat label="filled slots in this sample path" value={res.coarse ? '—' : String(filled)} />
      </StatGrid>
    </Fig2>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function F83() {
  return (
    <Fig2
      id="f8-3"
      number="8.4"
      title="Erlang densities of the time of the k-th arrival in a Poisson process with rate 1."
      note="Each curve is the density of the time of the k-th arrival when arrivals occur at rate 1. Only the exponential (k = 1) is largest at time 0; for k ≥ 2 the density starts at zero, peaks at k − 1 and spreads out, with mean k."
    >
      <Plane x={[0, 12]} y={[0, 1.05]} equal={false} aspect={0.55} maxHeight={420} tickStep={[1, 0.25]} axisLabels={['time y', 'density f_Yk(y)']} label="Erlang densities for k = 1, 2, 3 and 6 with rate 1 on times 0 to 12; peaks at 0, 1, 2 and 5 with heights 1, 0.368, 0.271 and 0.176; means 1, 2, 3 and 6 marked by dashed lines">
        {F83_KS.map((k, i) => (
          <g key={k}>
            <SeriesLine p={[k, 0]} d={[0, 1]} series={SERIES[i]} dashed width={1.25} opacity={0.7} />
            <FnPlot f={(y) => erlangPdf(k, 1, y)} series={SERIES[i]} samples={360} width={2.5} />
            <SeriesDot at={[k - 1, erlangPdf(k, 1, k - 1)]} series={SERIES[i]} r={5} />
            <PlaneText at={[k - 1, erlangPdf(k, 1, k - 1)]} series={SERIES[i]} anchor={k === 1 ? 'start' : 'middle'} offset={k === 1 ? [9, 14] : [0, -10]}>
              {k - 1}
            </PlaneText>
          </g>
        ))}
      </Plane>
      <Legend items={F83_KS.map((k, i) => ({ swatch: boxSwatch(SW[i]), label: k === 1 ? 'k = 1 (exponential)' : `k = ${k}` }))} />
      <Hint>Dots mark the peaks at (k − 1)/λ, labelled with their position 0, 1, 2 and 5; dashed vertical lines mark the means 1, 2, 3 and 6.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

function BulbsSvg({ width }: { width: number }) {
  const padL = 58
  const padR = 22
  const w = width - padL - padR
  const T = 2400
  const x = (t: number) => padL + (t / T) * w
  const bulbs = [
    { name: 'bulb 1', death: F84_DEATHS[2] },
    { name: 'bulb 2', death: F84_DEATHS[0] },
    { name: 'bulb 3', death: F84_DEATHS[1] },
  ]
  const stages: { from: number; to: number; label: string; s: 2 | 3 | 4 }[] = [
    { from: 0, to: F84_DEATHS[0], label: '3λ', s: 2 },
    { from: F84_DEATHS[0], to: F84_DEATHS[1], label: '2λ', s: 3 },
    { from: F84_DEATHS[1], to: F84_DEATHS[2], label: 'λ', s: 4 },
  ]
  const exp = f84ExpectedStages(F84_LAMBDA)
  const rowH = 26
  const bulbY = (i: number) => 24 + i * rowH
  const mergedY = 24 + 3 * rowH + 8
  const axisY = mergedY + 34
  const expY = axisY + 42
  const outside = exp.some((e) => (e / T) * w < 30)
  const H = expY + 52 + (outside ? 18 : 0)
  const ticks = Array.from({ length: 9 }, (_, i) => i * 300).filter((t) => (width >= 420 ? true : width >= 260 ? t % 600 === 0 : t % 1200 === 0))
  let acc = 0
  const colours = [C(2), C(3), C(4)]
  return (
    <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label="Three bulbs with lifetimes 280, 760 and 1900 hours as one possible outcome; the stages before each death run at rates 3λ, 2λ and λ; expected stage lengths are 300, 450 and 900 hours, 1650 in total" className="lib-viz block max-w-full select-none">
      <text x={padL} y={13} className="fill-ink text-[12px] font-semibold">one possible outcome</text>
      {stages.map((s) => (
        <rect key={s.label} x={x(s.from)} y={20} width={x(s.to) - x(s.from)} height={mergedY + 24 - 20} style={{ fill: C(s.s), fillOpacity: 0.3 }} />
      ))}
      {bulbs.map((b, i) => (
        <g key={b.name}>
          <text x={4} y={bulbY(i) + 14} className="fill-ink text-[12px]">{b.name}</text>
          <rect x={x(0)} y={bulbY(i) + 3} width={x(b.death) - x(0)} height={14} style={{ fill: C(1), fillOpacity: 0.85 }} />
          <g transform={`translate(${x(b.death)} ${bulbY(i) + 10})`} className="stroke-ink" strokeWidth={2.5}>
            <line x1={-5} x2={5} y1={-5} y2={5} />
            <line x1={-5} x2={5} y1={5} y2={-5} />
          </g>
        </g>
      ))}
      <text x={4} y={mergedY + 14} className="fill-ink text-[12px]">merged</text>
      <line x1={x(0)} x2={x(T)} y1={mergedY + 10} y2={mergedY + 10} className="stroke-ink-muted" strokeWidth={1.25} />
      {F84_DEATHS.map((d) => (
        <line key={d} x1={x(d)} x2={x(d)} y1={mergedY} y2={mergedY + 20} className="stroke-ink" strokeWidth={2.5} />
      ))}
      {stages.map((s) => (
        <text key={s.label} x={(x(s.from) + x(s.to)) / 2} y={mergedY + 38 - 2} textAnchor="middle" className="fill-ink text-[12px] font-semibold" style={{ fill: C(s.s) }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
          {s.label}
        </text>
      ))}
      <line x1={x(0)} x2={x(T)} y1={axisY + 14} y2={axisY + 14} className="stroke-ink-muted" strokeWidth={1.25} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={axisY + 14} y2={axisY + 19} className="stroke-ink-muted" />
          <text x={x(t)} y={axisY + 32} textAnchor="middle" className="fill-ink-muted text-[11px]">{t}</text>
        </g>
      ))}
      <text x={x(T)} y={axisY + 46} textAnchor="end" className="fill-ink-muted text-[11px]">hours</text>
      <text x={4} y={expY + 16} className="fill-ink text-[12px]">E[stage]</text>
      {exp.map((e, i) => {
        const x0 = x(acc)
        acc += e
        return (
          <g key={i}>
            <rect x={x0} y={expY} width={x(acc) - x0} height={22} style={{ fill: colours[i], fillOpacity: 0.55, stroke: colours[i] }} />
            {outside ? null : <text x={(x0 + x(acc)) / 2} y={expY + 16} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{Math.round(e)}</text>}
          </g>
        )
      })}
      <text x={x(0)} y={expY + 42} className="fill-ink text-[12px] font-semibold">E[max] = 1650 hours</text>
      {outside ? <text x={x(0)} y={expY + 60} className="fill-ink-muted text-[11px]">{exp.map((e) => Math.round(e)).join(' + ')} hours</text> : null}
    </svg>
  )
}

function F84() {
  return (
    <Fig2
      id="f8-4"
      number="8.5"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The three-light-bulb problem as three stages of merged Poisson processes."
      note="Each bulb's lifetime is the first arrival of its own Poisson process. Until the first death the three processes run together (rate 3λ); after it the two survivors are as good as new (rate 2λ); then one remains (rate λ). The bottom bar shows the expected length of each stage."
    >
      <WidthBox initial={560}>{(w) => <BulbsSvg width={w} />}</WidthBox>
      <LegendList>
        <LegendItem series="lib-c1">bulb alive (bar), ending in a cross at its death; sample deaths at 280, 760 and 1900 hours are one possible outcome</LegendItem>
        <LegendItem series="lib-c2">stage 1, rate 3λ: first death = first arrival of the merged process</LegendItem>
        <LegendItem series="lib-c3">stage 2, rate 2λ: after each death the survivors are used but as good as new</LegendItem>
        <LegendItem series="lib-c4">stage 3, rate λ: the last bulb alone</LegendItem>
        <li>Expected stage lengths 1/(3λ) = 300, 1/(2λ) = 450 and 1/λ = 900 hours (λ = 1/900 per hour), end to end 1650 = 11/(6λ).</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function IncidenceTimeline({ width, sim }: { width: number; sim: ReturnType<typeof simulateIncidence> }) {
  const g = Math.min(40, sim.gaps.length)
  const T = sim.ends[g - 1] ?? 1
  const padX = 6
  const x = (t: number) => padX + (t / T) * (width - 2 * padX)
  const shown = sim.observers.filter((o) => o.gap < g)
  const hit = new Set(shown.map((o) => o.gap))
  const top = 22
  const h = 38
  const cap = `first ${g} gaps; ${shown.length} observer${shown.length === 1 ? '' : 's'} fall here`
  const capLines = width >= 340 ? [cap] : [`first ${g} gaps;`, `${shown.length} observer${shown.length === 1 ? '' : 's'} fall here`]
  const H = top + h + 16 + 15 * capLines.length + 6
  return (
    <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label={`Timeline of the first ${g} gaps with ${shown.length} observers dropped at random instants; gaps that contain an observer are outlined`} className="lib-viz block max-w-full select-none">
      {sim.gaps.slice(0, g).map((len, i) => {
        const x0 = x(i === 0 ? 0 : sim.ends[i - 1])
        const x1 = x(sim.ends[i])
        return (
          <g key={i}>
            <rect x={x0} y={top} width={Math.max(0.5, x1 - x0)} height={h} style={{ fill: i % 2 === 0 ? C(1) : C(3), fillOpacity: 0.25, stroke: hit.has(i) ? C(2) : 'none' }} strokeWidth={hit.has(i) ? 2.25 : 0}>
              <title>{`gap ${i + 1}: ${fmt(len, 2)}`}</title>
            </rect>
          </g>
        )
      })}
      {shown.map((o, i) => (
        <path key={i} d={`M${x(o.t)},${top - 1} l-4.5,-9 l9,0 z`} style={{ fill: C(2) }} />
      ))}
      <line x1={x(0)} x2={x(T)} y1={top + h} y2={top + h} className="stroke-ink-muted" strokeWidth={1.25} />
      <text x={x(0)} y={top + h + 15} className="fill-ink-muted text-[11px]">0</text>
      <text x={x(T)} y={top + h + 15} textAnchor="end" className="fill-ink-muted text-[11px]">{fmt(T, 1)} min</text>
      {capLines.map((l, i) => (
        <text key={i} x={x(0)} y={top + h + 15 + 15 * (i + 1)} className="fill-ink-muted text-[11px]">{l}</text>
      ))}
    </svg>
  )
}

function I82() {
  const [dist, setDist] = useState<GapDist>('twopoint')
  const [m, setM] = useState(7.5)
  const [obs, setObs] = useState(100)
  const [seed, setSeed] = useState(1)
  const reset = () => {
    setDist('twopoint')
    setM(7.5)
    setObs(100)
    setSeed((s) => s + 1)
  }
  const th = incidenceTheory(dist, m)
  const sim = useMemo(() => simulateIncidence(dist, m, obs, 8200 + seed * 104729), [dist, m, obs, seed])
  const hi = 4 * m
  const bins = 24
  const hg = useMemo(() => densityHistogram(sim.gaps, hi, bins), [sim.gaps, hi])
  const ho = useMemo(() => densityHistogram(sim.observers.map((o) => o.len), hi, bins), [sim.observers, hi])
  const ymax = Math.max(...hg, ...ho, 1e-9) * 1.12
  const yt = niceTicks(0, ymax, 4)
  const f2 = (v: number | null) => (v === null ? '—' : fmt(v, 2))
  return (
    <Fig2
      id="i8-2"
      number="8.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Random incidence: an observer arriving at a random time lands in a longer-than-typical gap."
      note="The top strip shows a run of gaps between arrivals and observers dropped at random instants. Observers fall more often into long gaps, so the average gap they see (c2) exceeds the average gap (c1), by exactly var(T)/E[T]. The mean m stays fixed when you switch distributions; only the spread changes."
    >
      <ButtonRow label="Gap distribution">
        <span className="text-sm text-ink">Distribution:</span>
        {GAP_DISTS.map((d) => (
          <ActionButton key={d.value} pressed={dist === d.value} onClick={() => setDist(d.value)}>
            {d.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="Mean gap m" value={m} min={1} max={20} step={0.5} onChange={setM} format={(v) => fmt(v, 1)} unit="minutes" />
          <SliderField label="Observers" value={obs} min={10} max={500} step={10} onChange={setObs} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Resample</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {sim.tooFew ? (
        <Status>Too few gaps; press Resample.</Status>
      ) : (
        <>
          <div className="mt-4">
            <WidthBox initial={560}>{(w) => <IncidenceTimeline width={w} sim={sim} />}</WidthBox>
          </div>
          <div className="mt-2">
            <ChartPlot
              x={[0, hi]}
              y={[0, ymax]}
              xTicks={niceTicks(0, hi, 6)}
              yTicks={yt}
              yFormat={(v) => String(Number(v.toFixed(3)))}
              xLabel="gap length (minutes)"
              yLabel="density"
              label={`Histogram of all gap lengths (c1) and of the gaps containing an observer (c2), both as densities; vertical lines at E[T] = ${fmt(th.meanGap, 2)} and E[T²]/E[T] = ${fmt(th.biasedGap, 2)}`}
              height={(w) => Math.min(300, Math.max(210, w * 0.42))}
            >
              {({ sx, sy }) => {
                const bw = (sx(hi) - sx(0)) / bins
                return (
                  <g>
                    {hg.map((v, i) => (v > 0 ? <rect key={`g${i}`} x={sx(0) + i * bw} width={bw} y={sy(v)} height={Math.max(0, sy(0) - sy(v))} style={{ fill: C(1), fillOpacity: 0.5 }} /> : null))}
                    {ho.map((v, i) => (v > 0 ? <rect key={`o${i}`} x={sx(0) + i * bw} width={bw} y={sy(v)} height={Math.max(0, sy(0) - sy(v))} style={{ fill: C(2), fillOpacity: 0.5, stroke: C(2) }} strokeWidth={0.75} /> : null))}
                    <line x1={sx(th.meanGap)} x2={sx(th.meanGap)} y1={sy(0)} y2={sy(ymax)} style={{ stroke: C(1) }} strokeWidth={2} strokeDasharray="6 4" />
                    <line x1={sx(Math.min(th.biasedGap, hi))} x2={sx(Math.min(th.biasedGap, hi))} y1={sy(0)} y2={sy(ymax)} style={{ stroke: C(2) }} strokeWidth={2} strokeDasharray="6 4" />
                  </g>
                )
              }}
            </ChartPlot>
          </div>
        </>
      )}
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'all gaps (density); dashed line at E[T]' },
          { swatch: boxSwatch(SW[1]), label: 'gaps containing an observer; dashed line at E[T²]/E[T]' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'outlined gaps in the strip contain an observer (▼)' },
        ]}
      />
      {dist === 'fixed' ? <Status>No bias: every gap has the same length.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="E[T] = m (theory)" value={fmt(th.meanGap, 2)} />
        <Stat label="E[T²]/E[T] (theory)" value={fmt(th.biasedGap, 2)} emphasis />
        <Stat label="E[T²]/(2E[T]) wait (theory)" value={fmt(th.wait, 2)} />
        <Stat label="simulated mean gap" value={f2(sim.meanGap)} />
        <Stat label="simulated mean gap containing an observer" value={f2(sim.meanObservedGap)} />
        <Stat label="simulated mean wait" value={f2(sim.meanWait)} />
        {th.longProb !== null ? <Stat label="P(observer in a long gap), theory" value={fmt(th.longProb, 3)} /> : null}
        {th.longProb !== null ? <Stat label="simulated frequency" value={sim.longFrac === null ? '—' : fmt(sim.longFrac, 3)} /> : null}
      </StatGrid>
    </Fig2>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

function BusSvg({ width }: { width: number }) {
  const padX = 8
  const w = width - 2 * padX
  const x = (t: number) => padX + (t / F85_TOTAL) * w
  const narrow = width < 440
  const ticks = Array.from({ length: 19 }, (_, i) => i * 5).filter((t) => !narrow || t % 10 === 0)
  const tiny = width < 340
  const top = tiny ? 62 : 46
  const barH = 30
  const axisY = top + barH + 8
  const bar1 = axisY + 44
  const bar2 = bar1 + 52
  const H = bar2 + barH + 14
  const seg = (y: number, fracs: [number, number], labels: [string, string]) => (
    <g>
      <rect x={x(0)} y={y} width={(fracs[0] / 1) * w} height={barH} style={{ fill: C(1), fillOpacity: 0.45, stroke: C(1) }} />
      <rect x={x(0) + fracs[0] * w} y={y} width={fracs[1] * w} height={barH} style={{ fill: C(2), fillOpacity: 0.45, stroke: C(2) }} />
      <text x={x(0) + (fracs[0] * w) / 2} y={y + 20} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{labels[0]}</text>
      <text x={x(0) + fracs[0] * w + (fracs[1] * w) / 2} y={y + 20} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{labels[1]}</text>
    </g>
  )
  return (
    <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label="Timeline of 12 bus gaps (5 and 10 minutes, six of each, 90 minutes in total) and two bars: half of the gaps but one third of the time are short gaps" className="lib-viz block max-w-full select-none">
      <path d={`M${x(0)},${top - 8} v-6 H${x(F85_TOTAL)} v6`} className="fill-none stroke-ink-muted" strokeWidth={1.25} strokeDasharray="5 4" />
      {narrow ? (
        <>
          {tiny ? (
            <>
              <text x={width / 2} y={top - 47} textAnchor="middle" className="fill-ink text-[12px] font-semibold">90 minutes:</text>
              <text x={width / 2} y={top - 33} textAnchor="middle" className="fill-ink text-[12px] font-semibold">30 in short gaps,</text>
              <text x={width / 2} y={top - 19} textAnchor="middle" className="fill-ink text-[12px] font-semibold">60 in long gaps</text>
            </>
          ) : (
            <>
              <text x={width / 2} y={top - 31} textAnchor="middle" className="fill-ink text-[12px] font-semibold">90 minutes:</text>
              <text x={width / 2} y={top - 18} textAnchor="middle" className="fill-ink text-[12px] font-semibold">30 in short gaps, 60 in long gaps</text>
            </>
          )}
        </>
      ) : (
        <text x={width / 2} y={top - 19} textAnchor="middle" className="fill-ink text-[12px] font-semibold">90 minutes: 30 in short gaps, 60 in long gaps</text>
      )}
      {F85_GAPS.map((g, i) => (
        <rect key={i} x={x(F85_TIMES[i])} y={top} width={x(F85_TIMES[i + 1]) - x(F85_TIMES[i])} height={barH} style={{ fill: g === 5 ? C(1) : C(2), fillOpacity: 0.4, stroke: 'var(--color-paper)' }} strokeWidth={1}>
          <title>{`gap of ${g} minutes`}</title>
        </rect>
      ))}
      {F85_TIMES.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={top - 4} y2={top + barH + 4} className="stroke-ink" strokeWidth={2} />
          <circle cx={x(t)} cy={top + barH + 4} r={3.5} className="fill-ink" />
        </g>
      ))}
      {F85_GAPS.map((g, i) => (
        <text key={`l${i}`} x={(x(F85_TIMES[i]) + x(F85_TIMES[i + 1])) / 2} y={top + 20} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{width >= 400 || g === 10 ? g : ''}</text>
      ))}
      <line x1={x(0)} x2={x(F85_TOTAL)} y1={axisY + 6} y2={axisY + 6} className="stroke-ink-muted" strokeWidth={1.25} />
      {ticks.map((t) => (
        <text key={t} x={x(t)} y={axisY + 22} textAnchor="middle" className="fill-ink-muted text-[11px]">{t}</text>
      ))}
      <text x={x(F85_TOTAL)} y={axisY + 36} textAnchor="end" className="fill-ink-muted text-[11px]">minutes</text>
      <text x={padX} y={bar1 - 5} className="fill-ink text-[12px] font-semibold">share of gaps</text>
      {seg(bar1, [0.5, 0.5], tiny ? ['1/2 5-min', '1/2 10-min'] : ['1/2 are 5-minute', '1/2 are 10-minute'])}
      <text x={padX} y={bar2 - 5} className="fill-ink text-[12px] font-semibold">share of time</text>
      {seg(bar2, [1 / 3, 2 / 3], tiny ? ['1/3', '2/3'] : ['1/3', '2/3 lie in 10-minute gaps'])}
    </svg>
  )
}

function F85() {
  return (
    <Fig2
      id="f8-5"
      number="8.7"
      evidence={['SYNTHESIS']}
      title="Buses every 5 or 10 minutes: averaging per bus versus averaging per instant."
      note="Each shaded block is the time between two buses. Counting gaps, half are short; counting minutes, two thirds of the time lies in long gaps. A passenger who arrives at a random instant samples minutes, not gaps, and so sees the longer average."
    >
      <WidthBox initial={560}>{(w) => <BusSvg width={w} />}</WidthBox>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: '5-minute gap' },
          { swatch: boxSwatch(SW[1]), label: '10-minute gap' },
          { swatch: lineSwatch('stroke-ink'), label: 'bus arrival (0, 5, 15, 20, 25, 35, 45, 50, 60, 65, 75, 85, 90)' },
        ]}
      />
      <div className="mt-4 space-y-1 text-sm leading-relaxed text-ink">
        <p>average per bus: (5 + 10)/2 = 7.5 min</p>
        <p>average per instant: 5(1/3) + 10(2/3) = 8.33 min</p>
      </div>
    </Fig2>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'f8-2':
      return <F82 />
    case 'i8-1':
      return <I81 />
    case 'f8-3':
      return <F83 />
    case 'f8-4':
      return <F84 />
    case 'i8-2':
      return <I82 />
    case 'f8-5':
      return <F85 />
    default:
      return null
  }
}
