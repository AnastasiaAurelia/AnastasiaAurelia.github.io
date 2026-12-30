import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { OnOff } from '../uc13/shared'
import { ACCENT, Arr, ChartMarker, DArr, EqualWrap, Fig, HRule, Key, Lbl, Ln, PanelGrid, Panel, Reading, Seg, Trace, equalHeight, equalMaxWidth, narrow, pnum as num, psnum as snum, ticks, wrapWords } from './shared'
import { StackBars, fmtInt } from './bars'
import { BASE7, ROMER_SPENDING, ROMER_TAX, autonomous, balancedT, habitResponse, rounds, savingCurve, solveCross, solveThrift, demand, type Cross } from './math-ch07'

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-3':
      return <F73Fig />
    case 'i7-2':
      return <I72Fig />
    case 'f7-4':
      return <F74Fig />
    default:
      return null
  }
}

const f1 = (v: number): string => num(v, 1)

/* ───────────────────────── rounds of spending (f7-2, i7-1) ───────────────────────── */

/** Bar chart of the rounds `first·c1^n`, n = 0..10. `labelled` = how many leading bars carry a value label. */
function RoundBars({ c1, first, labelled = 6, yMax }: { c1: number; first: number; labelled?: number; yMax?: number }) {
  const r = rounds(c1, first, 10)
  const lo = first < 0 ? first * 1.1 : 0
  const hi = first < 0 ? 0 : (yMax ?? first * 1.12)
  return (
    <StackBars
      bars={r.bars.map((b, n) => ({ x: n, cat: String(n), segs: [{ value: b, series: 'lib-c1', text: n < labelled ? num(b, n < 3 ? 1 : 2).replace(/\.0$/, '') : '' }] }))}
      domain={[-0.7, 10.7]}
      y={[lo, hi]}
      yLabel="extra demand"
      height={260}
      barW={0.7}
      label={`Bars of the rounds of spending after a first-round change of ${first} with c1 = ${c1}: ${r.bars.slice(0, 6).map((b) => num(b, 2)).join(', ')}, … each ${c1} times the one before. Total of rounds 0 to 10: ${num(r.total[10], 2)}.`}
      overlay={(c) =>
        first > 0 ? (
          <HaloText x={c.sx(10.7)} y={c.box.b - 6} anchor="end" size={11}>
            round number →
          </HaloText>
        ) : null
      }
    />
  )
}

/* ───────────────────────── f7-1 ───────────────────────── */

function F71Fig() {
  const A = autonomous(BASE7)
  const Z = (Y: number) => demand(BASE7, Y)
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="Equilibrium output is where demand meets the 45-degree line."
      note="Z is demand C + I + G, which rises by 0.6 for each extra unit of Y. Where Z lies above the 45-degree line firms sell more than they produce and expand; below it they sell less and cut back."
    >
      <EqualWrap maxWidth={equalMaxWidth(2400, 2400, 400, 76)}>
        <ChartPlot
          x={[0, 2400]}
          y={[0, 2400]}
          xTicks={(w) => (w < 380 ? ticks(0, 2400, 800) : ticks(0, 2400, 400))}
          yTicks={ticks(0, 2400, 400)}
          xFormat={fmtInt}
          yFormat={fmtInt}
          xLabel="output Y"
          yLabel="demand Z"
          height={equalHeight(2400, 2400, 76, 60)}
          label="The Keynesian cross: the 45-degree line Z = Y and the demand line Z = 720 + 0.6 Y cross at the equilibrium E = (1800, 1800). The demand line starts at 720 on the vertical axis. At Y = 1500 demand is 1620, 120 above output, so stocks fall by 120; at Y = 2000 demand is 1920, 80 below output, so stocks rise by 80. Arrows on the horizontal axis point toward E from both sides."
        >
          {(c: ChartCtx) => {
            const wide = !narrow(c, 400)
            return (
              <g>
                <Ln c={c} f={(Y) => Y} x0={0} x1={2400} series="lib-c4" width={2.25} />
                <Ln c={c} f={Z} x0={0} x1={2400} series="lib-c1" width={2.75} />
                <Seg c={c} a={[1800, 0]} b={[1800, 1800]} dashed />
                <Seg c={c} a={[0, 1800]} b={[1800, 1800]} dashed />
                <DArr c={c} a={[1500, 1500]} b={[1500, Z(1500)]} series="lib-c3" width={2.5} />
                <DArr c={c} a={[2000, 2000]} b={[2000, Z(2000)]} series="lib-c2" width={2.5} />
                <Arr c={c} from={[900, 70]} to={[1650, 70]} series="lib-c4" width={2.25} />
                <Arr c={c} from={[2350, 70]} to={[1950, 70]} series="lib-c4" width={2.25} />
                <ChartMarker c={c} at={[0, A]} series="lib-c1" size={5} />
                <ChartMarker c={c} at={[1800, 1800]} series="lib-c1" size={6} />
                {wide ? (
                  <g>
                    <Lbl c={c} at={[0, A]} dx={9} dy={17} size={11} bold>
                      A = 720
                    </Lbl>
                    <Lbl c={c} at={[1800, 300]} dx={5} size={11} bold>
                      1800
                    </Lbl>
                    <Lbl c={c} at={[300, 1800]} dy={-6} anchor="middle" size={11} bold>
                      1800
                    </Lbl>
                    <Lbl c={c} at={[1800, 1800]} dx={-9} dy={-9} anchor="end" size={11} bold>
                      E
                    </Lbl>
                    <Lbl c={c} at={[1500, 1900]} dx={4} anchor="end" size={11} series="lib-c3" bold>
                      stocks fall
                    </Lbl>
                    <Lbl c={c} at={[1500, 1900]} dx={4} dy={13} anchor="end" size={11} series="lib-c3" bold>
                      by 120
                    </Lbl>
                    <Lbl c={c} at={[2000, 1550]} anchor="middle" size={11} series="lib-c2" bold>
                      stocks rise
                    </Lbl>
                    <Lbl c={c} at={[2000, 1550]} dy={13} anchor="middle" size={11} series="lib-c2" bold>
                      by 80
                    </Lbl>
                  </g>
                ) : (
                  <g>
                    <Lbl c={c} at={[1800, 1800]} dx={-8} dy={-8} anchor="end" size={11} bold>
                      E
                    </Lbl>
                    <Lbl c={c} at={[1500, 1900]} dx={4} anchor="end" size={11} series="lib-c3" bold>
                      −120
                    </Lbl>
                    <Lbl c={c} at={[2000, 1550]} anchor="middle" size={11} series="lib-c2" bold>
                      +80
                    </Lbl>
                  </g>
                )}
              </g>
            )
          }}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand Z = 720 + 0.6 Y' },
          { series: 'lib-c4', text: '45-degree line Z = Y (supply)' },
          { series: 'lib-c2', text: 'Y = 2000: demand 1920, stocks rise by 80' },
          { series: 'lib-c3', text: 'Y = 1500: demand 1620, stocks fall by 120' },
        ]}
      />
      <Reading items={['E = (1800, 1800); the demand line meets the vertical axis at A = 720. Grey arrows on the horizontal axis point toward E from both sides: output rises where stocks fall and falls where stocks rise.']} />
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72Fig() {
  const r = useMemo(() => rounds(0.6, 100, 10), [])
  const pts = r.total.map((v, n) => [n, v] as [number, number])
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="The multiplier is the sum of shrinking rounds of spending."
      note="Each bar is 0.6 times the previous bar because households spend 60 cents of each extra dollar of income. The running total never exceeds 250 and approaches it from below."
    >
      <PanelGrid cols={2}>
        <Panel title="Extra demand in each round">
          <ChartlessBars />
        </Panel>
        <Panel title="Running total of the rise in output">
          <ChartPlot
            x={[-0.5, 10.5]}
            y={[0, 260]}
            xTicks={(w) => (w < 300 ? [0, 5, 10] : ticks(0, 10, 2))}
            yTicks={ticks(0, 250, 50)}
            xFormat={String}
            yFormat={fmtInt}
            xLabel="round number"
            yLabel="cumulative rise in Y"
            height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.75)))}
            label={`Running total of the rounds of spending: ${r.total.slice(0, 6).map((v) => num(v, 1)).join(', ')} and so on, reaching ${num(r.total[10], 2)} after round 10; it approaches the dashed asymptote 250 from below.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={250} series="lib-c4" width={1.75} />
                <Trace pts={pts} c={c} series="lib-c2" width={2.5} />
                {pts.map(([x, y]) => (
                  <ChartMarker key={x} c={c} at={[x, y]} series="lib-c2" size={4} />
                ))}
                <Lbl c={c} at={[10.5, 250]} dy={-7} anchor="end" size={11} series="lib-c4" bold>
                  {narrow(c, 330) ? '250' : '250 = 100 × 2.5'}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Extra demand in each round: 100, 60, 36, 21.6, …' },
          { series: 'lib-c2', text: 'Running total: 100, 160, 196, 217.6, …' },
          { series: 'lib-c4', text: 'Asymptote 250 = 100 × 2.5' },
        ]}
      />
      <Reading items={['The bracket on the first bar marks the government’s own 100, which is 40% of the final total of 250; the other 150 is induced consumption.']} />
    </Fig>
  )
}

/** Left panel of f7-2: bars with the bracket on the first one. */
function ChartlessBars() {
  const r = rounds(0.6, 100, 10)
  return (
    <StackBars
      bars={r.bars.map((b, n) => ({
        x: n,
        cat: String(n),
        segs: [{ value: b, series: 'lib-c1' as const, text: n < 6 ? num(b, 3).replace(/\.?0+$/, '') : '' }],
        bracket: n === 0 ? ([0, 100] as [number, number]) : undefined,
      }))}
      domain={[-1.1, 10.7]}
      y={[0, 260]}
      yTicks={ticks(0, 250, 50)}
      yLabel="extra demand"
      height={290}
      barW={0.7}
      label={`Bars of the rounds of spending after a rise of 100 with c1 = 0.6: ${r.bars.slice(0, 6).map((b) => num(b, 3)).join(', ')}, … each 0.6 times the one before; a bracket on the first bar marks the government's own 100, 40% of the total 250.`}
      overlay={(c) => {
        const chars = Math.max(8, Math.floor((c.box.r - c.sx(1.2)) / 6.4))
        const lines = wrapWords("government's own 100 = 40% of the total", chars)
        return (
          <g>
            {lines.map((ln, k) => (
              <Lbl key={k} c={c} at={[1.2, 230]} dy={k * 13} size={11} bold>
                {ln}
              </Lbl>
            ))}
            <Seg c={c} a={[0.5, 230]} b={[1.1, 230]} series="lib-c4" dotted />
          </g>
        )
      }}
    />
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const C1_MESSAGE = 'c1 must be below 1: with c1 = 1 or more, there is no finite equilibrium (this lab stops at 0.9, so that the multiplier is at most 10)'

function I71Fig() {
  const [p, setP] = useState<Cross>(BASE7)
  const [tied, setTied] = useState(false)
  const [showRounds, setShowRounds] = useState(false)
  const set = (k: keyof Cross) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const T = tied ? balancedT(p.G) : p.T
  const eff: Cross = { ...p, T }
  const s = solveCross(eff)
  const base = solveCross(BASE7)!
  const dY = s ? s.Y - base.Y : 0
  const onlyG = p.c0 === BASE7.c0 && p.c1 === BASE7.c1 && p.I === BASE7.I && !tied && p.T === BASE7.T && p.G !== BASE7.G
  const dA = s ? s.A - base.A : 0
  const reset = () => {
    setP(BASE7)
    setTied(false)
    setShowRounds(false)
  }
  const shown = s !== null && s.meaningful
  const offChart = shown && s.Y > 4000
  return (
    <Fig
      id="i7-1"
      number="7.3"
      kind="Interactive"
      title="Move policy and confidence and watch the Keynesian cross and the rounds of spending respond."
      note="Dashed ghost lines show the default economy; solid lines show your settings. Change G and T by the same amount with the balanced-budget toggle on and see output move by exactly that amount."
    >
      <EqualWrap maxWidth={equalMaxWidth(4000, 4000, 400, 76)}>
        <ChartPlot
          x={[0, 4000]}
          y={[0, 4000]}
          xTicks={(w) => (w < 380 ? ticks(0, 4000, 2000) : ticks(0, 4000, 1000))}
          yTicks={ticks(0, 4000, 1000)}
          xFormat={fmtInt}
          yFormat={fmtInt}
          xLabel="output Y"
          yLabel="demand Z"
          height={equalHeight(4000, 4000, 76, 60)}
          label={`Keynesian cross with the 45-degree line and the demand line Z = ${s ? num(s.A, 1) : '—'} + ${num(p.c1, 2)} Y. ${shown ? `Equilibrium output ${f1(s.Y)}.` : 'No equilibrium point can be drawn.'} The faint dashed lines are the default economy with equilibrium 1800.`}
        >
          {(c: ChartCtx) => (
            <g>
              <Ln c={c} f={(Y) => Y} x0={0} x1={4000} series="lib-c4" width={2} />
              <Ln c={c} f={(Y) => demand(BASE7, Y)} x0={0} x1={4000} series="lib-c4" width={1.75} dashed />
              <ChartMarker c={c} at={[1800, 1800]} series="lib-c4" shape="ring" size={5} />
              <Seg c={c} a={[1800, 0]} b={[1800, 1800]} series="lib-c4" dotted />
              {s ? <Ln c={c} f={(Y) => demand(eff, Y)} x0={0} x1={4000} series="lib-c1" width={2.75} /> : null}
              {shown && !offChart ? (
                <g>
                  <Seg c={c} a={[s.Y, 0]} b={[s.Y, s.Y]} dashed />
                  <Seg c={c} a={[0, s.Y]} b={[s.Y, s.Y]} dashed />
                  <ChartMarker c={c} at={[s.Y, s.Y]} series="lib-c1" size={6} />
                  <Lbl c={c} at={[s.Y, s.Y]} dx={-9} dy={-9} anchor="end" size={11} bold>
                    E
                  </Lbl>
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand Z = A + c₁ Y (your settings)' },
          { series: 'lib-c4', text: '45-degree line; dashed: default demand line, ring: default equilibrium' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <StrictSliderField name="c0" label="Autonomous consumption c0" unit="billions" value={p.c0} min={0} max={500} step={10} format={fmtInt} onChange={set('c0')} />
          <StrictSliderField name="c1" label="Marginal propensity to consume c1" value={p.c1} min={0} max={0.9} step={0.05} format={(v) => num(v, 2)} onChange={set('c1')} message={C1_MESSAGE} />
          <StrictSliderField name="I" label="Investment I" unit="billions" value={p.I} min={0} max={600} step={10} format={fmtInt} onChange={set('I')} />
          <StrictSliderField name="G" label="Government spending G" unit="billions" value={p.G} min={0} max={800} step={10} format={fmtInt} onChange={set('G')} />
          <fieldset disabled={tied} className="m-0 min-w-0 border-0 p-0 disabled:opacity-60">
            <SliderField label={tied ? 'Taxes T (tied to G: T = G − 100)' : 'Taxes T'} unit="billions" value={T} min={0} max={800} step={10} format={fmtInt} onChange={set('T')} />
          </fieldset>
        </ControlGrid>
        <OnOff label="Balanced budget: tie T to G" value={tied} onChange={setTied} />
        <OnOff label="Show rounds of spending" value={showRounds} onChange={setShowRounds} />
        <ResetButton onClick={reset} />
      </div>
      {showRounds ? (
        <div className="mt-4">
          {Math.abs(dA) < 1e-9 || !s ? (
            <p className="text-sm text-ink-muted">No change in autonomous spending from the baseline (A = 720): there are no rounds to show.</p>
          ) : (
            <Panel title={`Rounds of spending after the change in autonomous spending (${snum(dA, 1)})`}>
              <RoundBars c1={p.c1} first={dA} />
              <p className="mt-2 text-sm leading-snug text-ink-muted">
                Rounds sum towards {snum(dA * s.k, 1)} = {snum(dA, 1)} × {num(s.k, 2)}.
                {p.c1 !== BASE7.c1 ? ' c1 differs from the default, so the change in Y from baseline also includes the effect of the changed multiplier on the baseline level.' : ''}
              </p>
            </Panel>
          )}
        </div>
      ) : null}
      <div className="mt-3 space-y-1 text-sm leading-snug" aria-live="polite">
        {s && !s.meaningful ? (
          <p role="alert" style={{ color: ACCENT }}>
            Equilibrium output is negative: model not meaningful. The point is not drawn.
          </p>
        ) : null}
        {offChart ? <p className="text-ink-muted">Equilibrium output {f1(s.Y)} is beyond the plotted range (4,000), so the point is not drawn.</p> : null}
        {tied ? <p className="text-ink-muted">Balanced budget: T = G − 100 = {fmtInt(T)}, so ΔG = ΔT and output moves by exactly that amount.</p> : null}
      </div>
      {s ? (
        <StatGrid cols={3}>
          <Stat label="Autonomous spending A = c0 + I + G − c1 T" value={f1(s.A)} />
          <Stat label="Multiplier k = 1/(1 − c1)" value={num(s.k, 2)} />
          <Stat label="Equilibrium output Y" value={s.meaningful ? f1(s.Y) : 'negative: model not meaningful'} emphasis />
          <Stat label="Consumption C" value={s.meaningful ? f1(s.C) : '—'} />
          <Stat label="Change in Y from baseline" value={s.meaningful ? snum(dY, 1) : '—'} sub={onlyG ? `ΔY / ΔG = ${num(dY / (p.G - BASE7.G), 2)}` : 'ΔY/ΔG shown when only G differs from its default'} />
          <Stat label="Private saving Y − T − C" value={s.meaningful ? f1(s.Spr) : '—'} />
          <Stat label="Public saving T − G" value={f1(s.Spu)} />
          <Stat label="Investment I" value={f1(p.I)} sub={s.meaningful ? `${s.balanced ? '✓' : '✗'} I = S (private + public saving = ${f1(s.Spr + s.Spu)})` : undefined} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="Wanting to save more lowers income and leaves saving unchanged."
      note="Total saving S = private plus public saving. Cutting autonomous consumption by 50 shifts S up by 50 at every income, but equilibrium requires S = I = 300, so income falls until the saving curve again passes through 300."
    >
      <ChartPlot
        x={[1400, 2000]}
        y={[100, 500]}
        xTicks={(w) => (w < 380 ? [1400, 1600, 1800, 2000] : ticks(1400, 2000, 100))}
        yTicks={ticks(100, 500, 100)}
        xFormat={fmtInt}
        yFormat={fmtInt}
        xLabel="output Y"
        yLabel="saving and investment"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.72)))}
        label="Saving and investment against output. Total saving before, S0 = 0.4 Y − 420, passes through (1675, 250) and (1800, 300); after autonomous consumption falls to 150, S1 = 0.4 Y − 370 passes through (1675, 300) and (1800, 350). Investment is the horizontal line I = 300. The equilibria are E0 = (1800, 300) and E1 = (1675, 300). An upward arrow of 50 at Y = 1800 shows what households intended; a leftward arrow of 125 from E0 to E1 shows the fall in income."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <Ln c={c} f={() => 300} x0={1400} x1={2000} series="lib-c3" width={2.5} />
              <Ln c={c} f={(Y) => savingCurve(200, Y)} x0={1400} x1={2000} series="lib-c1" width={2.5} />
              <Ln c={c} f={(Y) => savingCurve(150, Y)} x0={1400} x1={2000} series="lib-c2" width={2.5} />
              <Seg c={c} a={[1800, 100]} b={[1800, 300]} dashed />
              <Seg c={c} a={[1675, 100]} b={[1675, 300]} dashed />
              <Arr c={c} from={[1800, 300]} to={[1800, 350]} series="lib-c2" width={2.5} />
              <Arr c={c} from={[1800, 300]} to={[1675, 300]} series="lib-ink" width={2.5} />
              <Seg c={c} a={[1737, 300]} b={[1737, 235]} dotted />
              <ChartMarker c={c} at={[1800, 300]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[1675, 300]} series="lib-c2" size={6} />
              <Lbl c={c} at={[1800, 300]} dx={9} dy={18} size={11} bold>
                E0
              </Lbl>
              <Lbl c={c} at={[1675, 300]} dx={-9} dy={-10} anchor="end" size={11} bold>
                E1
              </Lbl>
              <Lbl c={c} at={[1737, 235]} dy={16} anchor="middle" size={11} bold>
                −125
              </Lbl>
              <Lbl c={c} at={[1675, 100]} dy={-6} anchor="middle" size={11} bold>
                1675
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[1800, 350]} dx={-9} dy={-24} anchor="end" size={11} series="lib-c2" bold>
                    +50 at the old income:
                  </Lbl>
                  <Lbl c={c} at={[1800, 350]} dx={-9} dy={-11} anchor="end" size={11} series="lib-c2" bold>
                    what households intended
                  </Lbl>
                </g>
              ) : (
                <Lbl c={c} at={[1800, 350]} dx={-8} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                  +50
                </Lbl>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'S0: total saving before, 0.4 Y − 420' },
          { series: 'lib-c2', text: 'S1: after c0 falls to 150, 0.4 Y − 370' },
          { series: 'lib-c3', text: 'Investment I = 300' },
        ]}
      />
      <Reading items={['+50: the saving households intended at the old income 1800 (S1 above S0). −125: income falls from 1800 to 1675, E0 to E1; saving is back at 300.']} />
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function I72Fig() {
  const [c0, setC0] = useState(200)
  const [b1, setB1] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const base = useMemo(() => solveThrift({ c0: 200, b1 })!, [b1])
  const s = useMemo(() => solveThrift({ c0, b1 }), [c0, b1])
  const setB = (v: number) => {
    if (0.6 + v >= 1 - 1e-12) {
      setError('c1 + b1 must be below 1: no finite equilibrium')
      return
    }
    setError(null)
    setB1(v)
  }
  const reset = () => {
    setC0(200)
    setB1(0)
    setError(null)
  }
  const dS = s ? s.S - base.S : 0
  const zero = (v: number) => (Math.abs(v) < 0.05 ? 0 : v)
  return (
    <Fig
      id="i7-2"
      number="7.5"
      kind="Interactive"
      title="Does the attempt to save more raise saving? It depends on whether investment follows income."
      note="Ghost marks are the baseline economy. The red arrow shows the change in total saving after you lower c0. With b1 = 0 it is always zero; raise b1 to see saving fall."
    >
      <ChartPlot
        x={[1200, 2000]}
        y={[100, 500]}
        xTicks={(w) => (w < 380 ? [1200, 1600, 2000] : ticks(1200, 2000, 200))}
        yTicks={ticks(100, 500, 100)}
        xFormat={fmtInt}
        yFormat={fmtInt}
        xLabel="output Y"
        yLabel="saving and investment"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.72)))}
        label={`Saving and investment against output. Dashed ghost: baseline total saving S = 0.4 Y − 420 and investment at baseline equilibrium (1800, 300). Solid: total saving for c0 = ${c0} and investment I = b0 + ${num(b1, 2)} Y. ${s ? `Equilibrium output ${f1(s.Y)}, total saving ${f1(s.S)}.` : ''}`}
      >
        {(c: ChartCtx) => {
          const b0 = 300 - 1800 * b1
          return (
            <g>
              <Ln c={c} f={(Y) => savingCurve(200, Y)} x0={1200} x1={2000} series="lib-c4" width={1.75} dashed />
              <Ln c={c} f={(Y) => 300 + b1 * (Y - 1800)} x0={1200} x1={2000} series="lib-c4" width={1.75} dashed />
              <ChartMarker c={c} at={[1800, 300]} series="lib-c4" shape="ring" size={5} />
              <Ln c={c} f={(Y) => savingCurve(c0, Y)} x0={1200} x1={2000} series="lib-c1" width={2.75} />
              <Ln c={c} f={(Y) => b0 + b1 * Y} x0={1200} x1={2000} series="lib-c3" width={2.75} />
              {s ? (
                <g>
                  <Seg c={c} a={[s.Y, 100]} b={[s.Y, s.I]} dashed />
                  <ChartMarker c={c} at={[s.Y, s.I]} series="lib-c1" size={6} />
                  {Math.abs(dS) >= 0.05 ? <Arr c={c} from={[s.Y, base.S]} to={[s.Y, s.S]} series="lib-c3" width={3} /> : null}
                  <Lbl c={c} at={[s.Y, 100]} dy={-6} anchor="middle" size={11} bold>
                    {f1(s.Y)}
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Total saving S(Y) for your c0' },
          { series: 'lib-c3', text: 'Investment I = b0 + b1 Y (arrow: change in total saving)' },
          { series: 'lib-c4', text: 'Ghost: baseline saving, investment and equilibrium' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="c0" label="Autonomous consumption c0" unit="billions" value={c0} min={0} max={300} step={5} format={fmtInt} onChange={setC0} />
          <StrictSliderField name="b1" label="Investment response b1" value={b1} min={0} max={0.35} step={0.05} format={(v) => num(v, 2)} onChange={setB} message="c1 + b1 must be below 1: no finite equilibrium (b1 is at most 0.35 here, so that c1 + b1 stays below 1)" />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <p className="mt-2 min-h-5 text-sm leading-snug" role="alert" style={{ color: ACCENT }}>
        {error}
      </p>
      {s ? (
        <StatGrid cols={3}>
          <Stat label="Equilibrium output Y" value={f1(s.Y)} emphasis />
          <Stat label="Change in Y from baseline" value={snum(zero(s.Y - 1800), 1)} />
          <Stat label="Consumption C" value={f1(s.C)} />
          <Stat label="Investment I" value={f1(s.I)} />
          <Stat label="Private saving" value={f1(s.Spr)} />
          <Stat label="Total saving (private + public)" value={f1(s.S)} sub="public saving T − G = −100.0" />
          <Stat label="Change in total saving from baseline" value={snum(zero(dS), 1)} emphasis />
          <Stat label="Intended saving at the old income" value={snum(zero(s.intended), 1)} sub="extra saving households planned" />
        </StatGrid>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74Fig() {
  const habit = useMemo(() => habitResponse(0.3, 0.5, 12), [])
  const q = Array.from({ length: 12 }, (_, i) => i + 1)
  const m1 = 1 / 0.7
  return (
    <Fig
      id="f7-4"
      number="7.6"
      title="The Romer multipliers rise over time; a constant multiplier cannot, but habit formation can, in shape."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Dots are the multipliers quoted by Romer; lines are model predictions for a permanent rise in G. Habit formation reproduces the rising shape but not the levels."
    >
      <ChartPlot
        x={[0.5, 12.5]}
        y={[0, 1.8]}
        xTicks={(w) => (w < 380 ? [1, 4, 8, 12] : q)}
        yTicks={ticks(0, 1.8, 0.2)}
        xFormat={String}
        yFormat={(v) => num(v, 1)}
        xLabel="quarter"
        yLabel="multiplier"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Multipliers by quarter, 1 to 12. Romer spending multipliers rise from 1.05 to about 1.57; Romer tax multipliers rise from 0 to 0.99. The static Model 1 multiplier is flat at 1.4286. The habit-formation response with c1 = 0.3 and a = 0.5 rises from ${num(habit[0], 4)} through ${num(habit[1], 4)} and ${num(habit[2], 4)} toward 1.4286.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={m1} series="lib-c3" dashed width={1.5} />
            <Trace pts={q.map((x, i) => [x, habit[i]] as [number, number])} c={c} series="lib-c4" width={2.5} />
            {q.map((x, i) => (
              <g key={x}>
                <ChartMarker c={c} at={[x, ROMER_SPENDING[i]]} series="lib-c1" shape="circle" size={4.5} />
                <ChartMarker c={c} at={[x, ROMER_TAX[i]]} series="lib-c2" shape="diamond" size={4.5} />
              </g>
            ))}
            <Lbl c={c} at={[1, m1]} dy={-8} size={11} series="lib-c3" bold>
              1/(1 − c₁)
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Romer spending multipliers (circles)' },
          { series: 'lib-c2', text: 'Romer tax multipliers (diamonds)' },
          { series: 'lib-c3', text: 'Model 1: static spending multiplier, flat at 1.4286 (dashed)' },
          { series: 'lib-c4', text: 'Habit formation, c₁ = 0.3, a = 0.5: 1.1765, 1.2803, 1.3413, … → 1.4286' },
        ]}
      />
      <Reading items={['Romer values from the course slide; the quarter labelled 20 on the slide is read as quarter 10.']} />
    </Fig>
  )
}
