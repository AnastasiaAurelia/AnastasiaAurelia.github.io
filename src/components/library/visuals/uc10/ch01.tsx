import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BandRect, CheckField, ClipG, Curve, Fig, HaloText, Panel, PanelGrid, Pt, STROKE, Seg, Status, boxSw, f, sample, seriesColour, tidy } from './shared'
import { DArrow, DBox, DText, DiagramFrame, PersonIcon, type Pnt } from './diagram'
import { F12_SERIES, F13, I11_DEFAULT, I12_DEFAULT, delayReadouts, f13Curve, gapSeries, halfRange, tug } from './math-ch01'

const COL = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f1-1 ───────────────────────── */

function OpenClosed({ closed }: { closed: boolean }) {
  const x = 10
  const w = 120
  const mid = x + w / 2
  return (
    <DiagramFrame w={288} h={366} minWidth={250} maxWidth={350} label={closed ? 'Closed-loop diagram: Goal g and State x both feed the Gap e = g − x, the Gap drives the Decision u, the Decision acts on the State; an extra thick arrow carries the State back to the Gap. A dashed arrow brings the disturbance w = −1 into the State.' : 'Open-loop diagram: Goal g drives the Decision u, the Decision acts on the State x. Nothing returns from the State. A dashed arrow brings the disturbance w = −1 into the State.'}>
      <DBox x={x} y={14} w={w} h={38} lines={['Goal g']} role="c1" bold />
      {closed ? <DBox x={x} y={88} w={w} h={38} lines={['Gap e = g − x']} role="c4" bold /> : null}
      <DBox x={x} y={162} w={w} h={38} lines={['Decision u']} role="c2" bold />
      <DBox x={x} y={236} w={w} h={38} lines={['State x']} role="c3" bold />
      <DBox x={x} y={312} w={w} h={40} lines={['Disturbance w', '(w = −1)']} role="muted" dashed fill={0.06} />
      <DArrow pts={[[mid, 274 + 36], [mid, 276]]} role="muted" dashed width={2} />
      {closed ? (
        <g>
          <DArrow pts={[[mid, 52], [mid, 86]]} />
          <DArrow pts={[[mid, 126], [mid, 160]]} />
          <DArrow pts={[[mid, 200], [mid, 234]]} />
          <DArrow pts={[[x + w, 255], [172, 255], [172, 107], [x + w + 3, 107]]} role="c4" width={3.6} head={12} />
          <DText x={182} y={166} lines={['the one', 'extra arrow']} anchor="start" role="c4" bold size={12} />
          <DText x={182} y={212} lines={['measure state,', 'compare']} anchor="start" role="muted" size={12} />
        </g>
      ) : (
        <g>
          <DArrow pts={[[mid, 52], [mid, 160]]} />
          <DArrow pts={[[mid, 200], [mid, 234]]} />
          <DText x={mid + 12} y={106} lines={['decides from g alone']} anchor="start" role="muted" size={12} />
          <DText x={182} y={255} lines={['no arrow back', 'from the state']} anchor="start" role="muted" size={12} />
        </g>
      )}
    </DiagramFrame>
  )
}

function F11Fig() {
  return (
    <Fig id="f1-1" number="1.1" title="The open-loop picture and the closed loop differ by exactly one arrow." evidence={['SYNTHESIS', 'FORMAL MODEL']} note="Boxes are variables, arrows are influences. The same disturbance acts in both panels. Only the right panel can respond to it, because only it receives information about the state.">
      <PanelGrid>
        <Panel title="Open loop: decisions from goals only" footer="x₁₀ = 0 (plan finished at x₅ = 5, then drifts)">
          <OpenClosed closed={false} />
        </Panel>
        <Panel title="Closed loop: decisions from the gap" footer="x settles at 8 (gap |w|/k = 2)">
          <OpenClosed closed />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── shared pieces ───────────────────────── */

function Dots({ c, pts, series, r = 3.2 }: { c: ChartCtx; pts: [number, number][]; series: (typeof COL)[number]; r?: number }) {
  return (
    <g>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={c.sx(x)} cy={c.sy(y)} r={r} style={{ fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={1} />
      ))}
    </g>
  )
}

const pairs = (e: number[]): [number, number][] => e.map((v, t) => [t, v])

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const cs = useMemo(() => F13.kBs.map((kB) => sample((k) => f13Curve(k, kB), 0, 10, 120)), [])
  return (
    <Fig id="f1-3" number="1.2" title="Pushing harder against a resisting actor buys less and less." note="Each curve shows where the stock settles when A pushes with strength k_A and B resists with a fixed strength. The goals stay fixed; only A's strength changes.">
      <ChartPlot
        x={[0, 10]}
        y={[0, 100]}
        xTicks={[0, 2, 4, 6, 8, 10]}
        yTicks={[0, 20, 40, 60, 80, 100]}
        xLabel="A's strength k_A (per year)"
        yLabel="equilibrium x* (percent)"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.65)))}
        label="Equilibrium x star against A's strength k_A for B's strength 3 and 9. Both curves start at 20 percent where A does nothing and approach A's goal 80 only asymptotically. Marked points: (1, 35), (2, 44), (3, 50) on the k_B = 3 curve and (1, 26) on the k_B = 9 curve. At k_A = 1 the equilibrium is 45 points short of A's goal."
      >
        {(c) => (
          <g>
            <Seg c={c} a={[0, 80]} b={[10, 80]} series="muted" dash="6 4" />
            <Seg c={c} a={[0, 20]} b={[10, 20]} series="muted" dash="6 4" />
            <HaloText x={c.box.r - 4} y={c.sy(80) - 6} anchor="end" size={12}>
              A's goal 80
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(20) + 15} anchor="end" size={12}>
              B's goal 20
            </HaloText>
            <Curve c={c} pts={cs[0]} series="lib-c1" />
            <Curve c={c} pts={cs[1]} series="lib-c2" />
            <Seg c={c} a={[1, 35]} b={[1, 80]} series="lib-ink" width={1.5} />
            <HaloText x={c.sx(1) + 8} y={c.sy(60)} size={12} bold>
              45 points short
            </HaloText>
            {F13.marks.map(([x, y]) => (
              <g key={x}>
                <Pt c={c} x={x} y={y} series="lib-c1" />
                <HaloText x={c.sx(x) + 8} y={c.sy(y) + (x === 1 ? 16 : 17)} size={12} series="lib-c1">
                  {y}
                </HaloText>
              </g>
            ))}
            <Pt c={c} x={F13.mark9[0]} y={F13.mark9[1]} series="lib-c2" />
            <HaloText x={c.sx(1) + 8} y={c.sy(26) + 16} size={12} series="lib-c2">
              26
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(88) - 2} anchor="end" size={12}>
              never reaches 80
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: "B resists with k_B = 3" },
          { swatch: lineSwatch(STROKE[1]), label: "B resists with k_B = 9" },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'goals g_A = 80 and g_B = 20' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function PushBars({ pushA, pushB }: { pushA: number; pushB: number }) {
  const m = Math.max(1, Math.abs(pushA), Math.abs(pushB)) * 1.2
  return (
    <ChartPlot
      x={[0.3, 2.7]}
      y={[-m, m]}
      xTicks={[1, 2]}
      xFormat={(v) => (v === 1 ? 'A' : 'B')}
      yTicks={tidy(-m, m, 4)}
      yLabel="push at equilibrium"
      height={() => 260}
      label={`Pushes at equilibrium: A pushes ${f(pushA, 1)}, B pushes ${f(pushB, 1)}; they have opposite signs and cancel.`}
    >
      {(c) => (
        <g>
          <Seg c={c} a={[0.3, 0]} b={[2.7, 0]} series="muted" />
          {[
            { x: 1, v: pushA, s: 'lib-c2' as const },
            { x: 2, v: pushB, s: 'lib-c3' as const },
          ].map(({ x, v, s }) => (
            <g key={x}>
              <rect x={c.sx(x) - 16} y={Math.min(c.sy(0), c.sy(v))} width={32} height={Math.max(1.5, Math.abs(c.sy(v) - c.sy(0)))} style={{ fill: seriesColour(s), fillOpacity: 0.85 }} />
              <HaloText x={c.sx(x)} y={v >= 0 ? c.sy(v) - 5 : c.sy(v) + 15} anchor="middle" size={12}>
                {f(v, 1)}
              </HaloText>
            </g>
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

function I12Fig() {
  const [p, setP] = useState(I12_DEFAULT)
  const set = (k: keyof typeof p) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const r = useMemo(() => tug(p), [p])
  const curve = useMemo(() => sample((t) => r.x(t), 0, 3, 120), [r])
  return (
    <Fig id="i1-2" number="1.3" kind="Interactive" title="The tug-of-war: two actors pull one stock toward different goals." note="x is the stock, for example a market share in percent. Each actor pushes in proportion to its own gap. The two pushes cancel at the equilibrium x star.">
      <ControlGrid>
        <SliderField label="A's strength k_A" value={p.kA} min={0} max={10} step={0.25} unit="per year" onChange={set('kA')} format={(v) => f(v, 2)} />
        <SliderField label="B's strength k_B" value={p.kB} min={0} max={10} step={0.25} unit="per year" onChange={set('kB')} format={(v) => f(v, 2)} />
        <SliderField label="Goal of A, g_A" value={p.gA} min={0} max={100} step={1} unit="%" onChange={set('gA')} format={(v) => f(v, 0)} />
        <SliderField label="Goal of B, g_B" value={p.gB} min={0} max={100} step={1} unit="%" onChange={set('gB')} format={(v) => f(v, 0)} />
        <SliderField label="Start x0" value={p.x0} min={0} max={100} step={1} unit="%" onChange={set('x0')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setP(I12_DEFAULT)} />
      </ButtonRow>
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-6 @min-[36rem]:grid-cols-[minmax(0,1fr)_11rem]">
          <ChartPlot
            x={[0, 3]}
            y={[0, 100]}
            xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
            xFormat={(v) => String(v)}
            yTicks={[0, 20, 40, 60, 80, 100]}
            xLabel="time (years)"
            yLabel="stock x (percent)"
            height={() => 300}
            label={r.idle ? `Flat line at ${p.x0} percent: nobody is pushing.` : `The stock x(t) moves from ${p.x0} to the equilibrium ${f(r.xStar, 1)} percent between the goals ${p.gB} and ${p.gA}.`}
          >
            {(c) => (
              <g>
                <Seg c={c} a={[0, p.gA]} b={[3, p.gA]} series="lib-c2" dash="6 4" />
                <Seg c={c} a={[0, p.gB]} b={[3, p.gB]} series="lib-c3" dash="6 4" />
                {!r.idle ? <Seg c={c} a={[0, r.xStar]} b={[3, r.xStar]} series="lib-c4" dash="2 3" width={2} /> : null}
                <Curve c={c} pts={curve} series="lib-c1" width={2.75} />
                <HaloText x={c.box.r - 4} y={c.sy(p.gA) + (p.gA > 90 ? 15 : -5)} anchor="end" series="lib-c2" size={12}>
                  g_A
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(p.gB) + (p.gB < 10 ? -5 : 15)} anchor="end" series="lib-c3" size={12}>
                  g_B
                </HaloText>
              </g>
            )}
          </ChartPlot>
          <PushBars pushA={r.pushA} pushB={r.pushB} />
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'stock x(t)' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: "A's goal" },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: "B's goal" },
          { swatch: lineSwatch(STROKE[3], '2 3'), label: 'equilibrium x*' },
        ]}
      />
      {r.idle ? <Status>No one is pushing: x stays at x0.</Status> : null}
      <StatGrid cols={4}>
        <Stat label="Equilibrium x*" value={r.idle ? '—' : f(r.xStar, 1)} sub="percent" emphasis />
        <Stat label="K = k_A + k_B" value={`${f(r.K, 2)} per year`} />
        <Stat label="Half-way time ln 2 / K" value={r.halfTime === null ? '—' : `${f(r.halfTime, 3)} years`} />
        <Stat label="A's gap g_A − x*" value={r.idle ? '—' : f(r.gapA, 1)} />
        <Stat label="A's push k_A (g_A − x*)" value={f(r.pushA, 1)} />
        <Stat label="B's push k_B (g_B − x*)" value={f(r.pushB, 1)} />
        <Stat label="Share of the distance covered" value={r.coverage === null ? (r.idle ? '—' : "n/a (already at A's goal)") : `${f(100 * r.coverage, 0)} percent`} sub="(x* − x0) / (g_A − x0)" />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const F12_LO = -16
const F12_HI = 20

function F12Fig() {
  const lo = F12_LO
  const hi = F12_HI
  const series = useMemo(() => F12_SERIES.map((s) => gapSeries(s.k, s.d, 10, 16, Infinity).e), [])
  // where series 4 leaves the axis range (first crossing of an axis limit)
  const exit = useMemo(() => {
    const e = series[3]
    for (let t = 1; t < e.length; t++) {
      for (const lim of [F12_HI, F12_LO]) {
        const a = e[t - 1]
        const b = e[t]
        if ((a - lim) * (b - lim) < 0 || b === lim) {
          const fr = (lim - a) / (b - a)
          return { t: t - 1 + fr, y: lim, up: lim === F12_HI }
        }
      }
    }
    return null
  }, [series])
  return (
    <Fig id="f1-2" number="1.4" title="The same gain, with and without a delay, produces smooth decay or a swing." note="Each curve is the gap between goal and state at step t. All start with the same gap of 10 and the same decision-maker's gain except where stated. Only the delay d and the gain k change.">
      <ChartPlot
        x={[0, 16]}
        y={[lo, hi]}
        xTicks={[0, 2, 4, 6, 8, 10, 12, 14, 16]}
        yTicks={[-16, -8, 0, 8, 16]}
        xLabel="time step t"
        yLabel="gap e_t"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.68)))}
        label="Gap e_t against step t for four runs that all start at 10. k = 0.5 with no delay decays smoothly; k = 0.2 with delay 1 decays more slowly; k = 0.5 with delay 1 overshoots to −2.5 at steps 3 and 4 and then oscillates down; k = 1.2 with delay 1 grows without bound and leaves the axis after step 7."
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[0, 16]} y={[-0.5, 0.5]} series="muted" opacity={0.35} />
            <Seg c={c} a={[0, 0]} b={[16, 0]} series="lib-ink" width={1} />
            <ClipG c={c}>
              {series.map((e, i) => (
                <g key={i}>
                  <Curve c={c} pts={pairs(e)} series={COL[i]} width={2} />
                  <Dots c={c} pts={pairs(e)} series={COL[i]} r={2.8} />
                </g>
              ))}
            </ClipG>
            <HaloText x={c.box.r - 4} y={c.sy(0.5) - 14} anchor="end" size={11.5}>
              within 5 percent of the start
            </HaloText>
            <Seg c={c} a={[3.5, -2.5]} b={[5.2, -5]} series="lib-ink" width={1} />
            <HaloText x={c.sx(5.2) + 4} y={c.sy(-5) + 4} size={12}>
              −2.5: correction still
            </HaloText>
            <HaloText x={c.sx(5.2) + 4} y={c.sy(-5) + 18} size={12}>
              in the pipeline
            </HaloText>
            {exit ? (
              <g>
                <path d={exit.up ? `M${c.sx(exit.t) - 6},${c.sy(exit.y) + 13} L${c.sx(exit.t)},${c.sy(exit.y) + 1} L${c.sx(exit.t) + 6},${c.sy(exit.y) + 13} Z` : `M${c.sx(exit.t) - 6},${c.sy(exit.y) - 13} L${c.sx(exit.t)},${c.sy(exit.y) - 1} L${c.sx(exit.t) + 6},${c.sy(exit.y) - 13} Z`} style={{ fill: seriesColour('lib-c4') }} />
                <HaloText x={c.sx(exit.t) + 9} y={c.sy(exit.y) - 18} size={12} series="lib-c4">
                  keeps growing
                </HaloText>
              </g>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'k = 0.5, d = 0' },
          { swatch: lineSwatch(STROKE[1]), label: 'k = 0.2, d = 1' },
          { swatch: lineSwatch(STROKE[2]), label: 'k = 0.5, d = 1' },
          { swatch: lineSwatch(STROKE[3]), label: 'k = 1.2, d = 1' },
          { swatch: boxSw(0, true), label: '|e| < 0.5' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

function I11Fig() {
  const [k, setK] = useState(I11_DEFAULT.k)
  const [d, setD] = useState(I11_DEFAULT.d)
  const [E0, setE0] = useState(I11_DEFAULT.E0)
  const [env, setEnv] = useState(I11_DEFAULT.envelope)
  const run = useMemo(() => gapSeries(k, d, E0, 40), [k, d, E0])
  const r = useMemo(() => delayReadouts(k, d, E0, run), [k, d, E0, run])
  const R = halfRange(run.e)
  const showEnv = env && d === 1 && k > 0.25
  const envPts = useMemo(() => sample((t) => E0 * Math.sqrt(k) ** t, 0, 40, 160), [k, E0])
  const reset = () => {
    setK(I11_DEFAULT.k)
    setD(I11_DEFAULT.d)
    setE0(I11_DEFAULT.E0)
    setEnv(I11_DEFAULT.envelope)
  }
  const periodText: ReactNode = r.kind === 'complex' ? `${f(r.period, 2)} steps` : r.kind === 'real' ? 'No oscillation (real roots)' : r.kind === 'other' ? 'Period formula not derived in this chapter' : 'No delay: no oscillation'
  return (
    <Fig id="i1-1" number="1.5" kind="Interactive" title="The delay laboratory: change the gain and the delay and watch the loop swing." note="The line is the gap between goal and state at each step. Gain k is the fraction of the observed gap corrected each step; delay d is the age in steps of the observation. Try k = 1 at d = 1: the swing neither grows nor decays.">
      <ControlGrid>
        <SliderField label="Gain k" value={k} min={0.05} max={2.5} step={0.05} onChange={setK} format={(v) => f(v, 2)} />
        <SliderField label="Delay d (steps)" value={d} min={0} max={4} step={1} onChange={setD} format={(v) => f(v, 0)} />
        <SliderField label="Initial gap E0" value={E0} min={1} max={20} step={1} onChange={setE0} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <CheckField label="Show the envelope ± E0 (√k)^t (d = 1, k > 1/4)" checked={env} onChange={setEnv} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot
          x={[0, 40]}
          y={[-R, R]}
          xTicks={[0, 5, 10, 15, 20, 25, 30, 35, 40]}
          yTicks={tidy(-R, R, 6)}
          xLabel="time step t"
          yLabel="gap e_t"
          height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.6)))}
          label={`Gap e_t against step t for gain ${k}, delay ${d} and initial gap ${E0}. Largest overshoot past the goal ${f(r.overshoot, 2)}.${run.divergedAt !== null ? ` The gap exceeds 1000 at step ${run.divergedAt} and the plot stops there.` : ''}`}
        >
          {(c) => (
            <g>
              <BandRect c={c} x={[0, 40]} y={[-0.05 * E0, 0.05 * E0]} series="muted" opacity={0.3} />
              <Seg c={c} a={[0, 0]} b={[40, 0]} series="lib-ink" width={1} />
              <ClipG c={c}>
                {showEnv ? (
                  <g>
                    <Curve c={c} pts={envPts} series="lib-c2" dash="6 4" width={1.75} />
                    <Curve c={c} pts={envPts.map(([x, y]) => [x, -y] as [number, number])} series="lib-c2" dash="6 4" width={1.75} />
                  </g>
                ) : null}
                <Curve c={c} pts={pairs(run.e)} series="lib-c1" width={2} />
                <Dots c={c} pts={pairs(run.e)} series="lib-c1" r={2.8} />
              </ClipG>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'gap e_t' },
          { swatch: boxSw(0, true), label: '|e| < 5 percent of E0' },
          ...(showEnv ? [{ swatch: lineSwatch(STROKE[1], '6 4'), label: 'envelope ± E0 (√k)^t' }] : []),
        ]}
      />
      {run.divergedAt !== null ? <Status>Diverging: gap exceeds 1000 at step {run.divergedAt}.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Largest overshoot past the goal" value={`${f(r.overshoot, 2)} (${f(r.overshootPct, 0)} percent of E0)`} emphasis />
        <Stat label="Gap stays under 5 percent of E0 from step" value={r.settle === null ? 'not within 40 steps' : `step ${r.settle}`} />
        <Stat label="Sign changes in 40 steps" value={f(r.signChanges, 0)} />
        <Stat label="Period 360° / θ" value={periodText} sub={r.kind === 'complex' ? 'θ = arccos(1 / (2√k))' : undefined} />
        <Stat label="Decay factor per step √k" value={r.factor === null ? '—' : f(r.factor, 3)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

/** f1-4 for narrow containers: the same four boxes and four arrows, stacked in one column (State, Information, Decision rule, Action) with the return arrow up the right-hand side. */
function F14Narrow() {
  const x = 12
  const w = 226
  const h = 76
  const ys = [36, 152, 268, 384]
  const mid = x + w / 2
  return (
    <g>
      <rect x={2} y={22} width={284} height={448} rx={12} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="7 5" />
      <DText x={144} y={12} lines={['Behavior (the whole cycle)']} bold size={12.5} />
      <DBox x={x} y={ys[0]} w={w} h={h} lines={['State: physics', 'next x = x + correction;', 'corrections arrive', 'd steps late']} role="c1" titleLines={1} size={12} />
      <DBox x={x} y={ys[1]} w={w} h={h} lines={['Information: what is seen', 'the gap e(t − d),', 'a reading d steps old']} role="c2" titleLines={1} size={12} />
      <DBox x={x} y={ys[2]} w={w} h={h} lines={['Decision rule', 'correction =', 'k × observed gap']} role="c3" titleLines={1} size={12} />
      <DBox x={x} y={ys[3]} w={w} h={h} lines={['Action', 'the correction, entering', 'the physics after', 'delay d']} role="c4" titleLines={1} size={12} />
      {[0, 1, 2].map((i) => (
        <DArrow key={i} pts={[[mid, ys[i] + h], [mid, ys[i + 1] - 2]]} width={2.2} />
      ))}
      <DArrow pts={[[x + w, ys[3] + h / 2], [266, ys[3] + h / 2], [266, ys[0] + h / 2], [x + w + 2, ys[0] + h / 2]]} width={2.2} />
      <PersonIcon x={x + w - 28} y={ys[2] + 6} />
      <DText x={mid + 14} y={364} lines={['the manager', '(any manager)']} anchor="start" size={12} role="muted" />
    </g>
  )
}

function F14Fig() {
  const bw = 170
  const bh = 84
  const L = 8
  const Rr = 222
  const T = 34
  const B = 164
  const h2 = bh / 2
  const arrows: Pnt[][] = [
    [[L + bw, T + h2], [Rr - 2, T + h2]],
    [[Rr + bw / 2, T + bh], [Rr + bw / 2, B - 2]],
    [[Rr, B + h2], [L + bw + 2, B + h2]],
    [[L + bw / 2, B], [L + bw / 2, T + bh + 2]],
  ]
  return (
    <Fig id="f1-4" number="1.6" title="Structure is physics, information and decision rules, closed into a loop." evidence={['SYNTHESIS', 'FORMAL MODEL']} note="The cycle shows the three components of structure named in the lecture. Swapping the person who applies the decision rule leaves the physics and information unchanged, so the behavior is unchanged.">
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[minmax(0,1fr)_13rem]">
          <DiagramFrame w={400} h={306} minWidth={390} maxWidth={520} narrow={{ w: 288, h: 474, maxWidth: 400, children: <F14Narrow /> }} label="Cycle of four boxes, clockwise: State (physics: the next state is the state plus the correction, and corrections arrive d steps late) leads to Information (what is seen: the gap d steps ago), which leads to the Decision rule (correction equals k times the observed gap, applied by the manager, any manager), which leads to the Action (the correction, entering the physics after delay d), which returns to the State. A bracket around the whole cycle is labelled Behavior.">
            <rect x={2} y={22} width={396} height={282} rx={12} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="7 5" />
            <DText x={200} y={13} lines={['Behavior (the whole cycle)']} bold size={12.5} />
            <DBox x={L} y={T} w={bw} h={bh} lines={['State: physics', 'next x = x + correction;', 'corrections arrive', 'd steps late']} role="c1" titleLines={1} size={12} />
            <DBox x={Rr} y={T} w={bw} h={bh} lines={['Information: what is seen', 'the gap e(t − d),', 'a reading d steps old']} role="c2" titleLines={1} size={12} />
            <DBox x={Rr} y={B} w={bw} h={bh} lines={['Decision rule', 'correction =', 'k × observed gap']} role="c3" titleLines={1} size={12} />
            <DBox x={L} y={B} w={bw} h={bh} lines={['Action', 'the correction, entering', 'the physics after', 'delay d']} role="c4" titleLines={1} size={12} />
            {arrows.map((a, i) => (
              <DArrow key={i} pts={a} width={2.2} />
            ))}
            <PersonIcon x={Rr + bw - 28} y={B + 6} />
            <DText x={Rr + bw / 2} y={B + bh + 18} lines={['the manager (any manager)']} size={12} role="muted" />
          </DiagramFrame>
          <Panel title="Same rule, different physics" footer="k = 0.5: with no delay the gap shrinks smoothly; with one step of delay it crosses the goal.">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-sm text-ink">
                <thead>
                  <tr className="border-b border-line-strong text-left">
                    <th className="py-1 pr-2 font-normal">d</th>
                    <th className="py-1 font-normal">gap e at t = 0 … 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <td className="py-1 pr-2">0</td>
                    <td className="py-1">10, 5, 2.5, 1.25</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-2">1</td>
                    <td className="py-1">10, 5, 0, −2.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14Fig />
    case 'i1-1':
      return <I11Fig />
    case 'i1-2':
      return <I12Fig />
    default:
      return null
  }
}
