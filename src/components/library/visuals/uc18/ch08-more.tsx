import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { LogSliderField } from '../uc03/shared'
import { ACCENT, Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Ln, Panel, PanelGrid, Reading, RectArea, Seg, Trace, narrow, pnum as num, sample, ticks } from './shared'
import { StackBars, fmtInt } from './bars'
import { BASE8, BASE_SLOPES, lmRate, multipliers, type Slopes } from './math-ch08'

/** Chapter 8, second half: f8-4 (crowding out), i8-2 (slopes and multipliers), f8-5 (liquidity trap). Rendered by ch08.tsx. */

export const plotHeight = (w: number): number => Math.round(Math.min(440, Math.max(300, w * 0.72)))
const f1 = (v: number): string => num(v, 1)
const f2 = (v: number): string => num(v, 2)

/* ───────────────────────── f8-4 ───────────────────────── */

export function F84Fig() {
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="Crowding out: a fiscal expansion raises the interest rate and gives back half of its fixed-rate effect."
      note="G rises by 50 with M fixed. If the interest rate stayed at 4 the economy would move to F; instead money demand rises, i goes to 5, investment falls, and the economy ends at E′."
    >
      <ChartPlot
        x={[1300, 2100]}
        y={[0, 8]}
        xTicks={(w) => (w < 380 ? [1400, 1600, 1800, 2000] : ticks(1300, 2100, 100))}
        yTicks={ticks(0, 8, 1)}
        xFormat={fmtInt}
        yFormat={String}
        xLabel="output Y"
        yLabel="interest rate i (percent)"
        height={plotHeight}
        label="Crowding out. IS: Y = 2000 − 100 i; shifted IS′ after G rises by 50: Y = 2200 − 100 i (dashed); LM: i = 0.01 Y − 12. The original equilibrium is E = (1600, 4). With the interest rate fixed at 4 output would reach F = (1800, 4), a fixed-rate effect of 4 × 50 = 200. The IS-LM outcome is E′ = (1700, 5): 100 of the effect, 4 × 25 × 1, is crowded out."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          const yb = c.sy(2)
          const l = c.sx(1700)
          const r = c.sx(1800)
          return (
            <g>
              <Ln c={c} f={(Y) => (2000 - Y) / 100} x0={1300} x1={2100} series="lib-c1" width={2.75} />
              <Ln c={c} f={(Y) => (2200 - Y) / 100} x0={1300} x1={2100} series="lib-c1" width={2.75} dashed />
              <Ln c={c} f={(Y) => lmRate(BASE8, Y)} x0={1300} x1={2100} series="lib-c2" width={2.75} />
              <Seg c={c} a={[1600, 0]} b={[1600, 4]} dashed />
              <Seg c={c} a={[1300, 4]} b={[1600, 4]} dashed />
              <Seg c={c} a={[1700, 0]} b={[1700, 5]} dashed />
              <Seg c={c} a={[1300, 5]} b={[1700, 5]} dashed />
              <Seg c={c} a={[1800, 2]} b={[1800, 4]} series="lib-c3" dotted />
              <Arr c={c} from={[1608, 4]} to={[1792, 4]} series="lib-ink" width={2.5} />
              <path d={`M${l},${yb - 5}L${l},${yb}L${r},${yb}L${r},${yb - 5}`} className="fill-none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.75} />
              <ChartMarker c={c} at={[1600, 4]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[1800, 4]} series="lib-c3" shape="ring" size={6} />
              <ChartMarker c={c} at={[1700, 5]} series="lib-c2" size={6} />
              <Lbl c={c} at={[1600, 4]} dx={-9} dy={17} anchor="end" size={11} bold>
                E
              </Lbl>
              <Lbl c={c} at={[1800, 4]} dx={10} dy={18} size={11} series="lib-c3" bold>
                F
              </Lbl>
              <Lbl c={c} at={[1700, 5]} dx={-9} dy={-9} anchor="end" size={11} bold>
                E′
              </Lbl>
              <Lbl c={c} at={[1300, 7]} dx={6} dy={-6} size={11} series="lib-c1" bold>
                IS
              </Lbl>
              <Lbl c={c} at={[1500, 7]} dx={6} dy={-6} size={11} series="lib-c1" bold>
                IS′
              </Lbl>
              <Lbl c={c} at={[1900, 7]} dx={-6} dy={-4} anchor="end" size={11} series="lib-c2" bold>
                LM
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[1700, 3.3]} anchor="middle" size={11} bold>
                    fixed-rate effect:
                  </Lbl>
                  <Lbl c={c} at={[1700, 3.3]} dy={13} anchor="middle" size={11} bold>
                    4 × 50 = 200
                  </Lbl>
                  <Lbl c={c} at={[1750, 1.4]} anchor="middle" size={11} bold>
                    crowded out:
                  </Lbl>
                  <Lbl c={c} at={[1750, 1.4]} dy={13} anchor="middle" size={11} bold>
                    4 × 25 × 1 = 100
                  </Lbl>
                </g>
              ) : (
                <g>
                  <Lbl c={c} at={[1700, 3.4]} anchor="middle" size={11} bold>
                    200
                  </Lbl>
                  <Lbl c={c} at={[1750, 1.4]} anchor="middle" size={11} bold>
                    100
                  </Lbl>
                </g>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS (solid) and IS′ after G + 50 (dashed)' },
          { series: 'lib-c2', text: 'LM curve, M = 600' },
          { series: 'lib-c3', text: 'F: fixed-rate outcome (hollow dot); bracket = crowded-out output' },
        ]}
      />
      <Reading items={['Arrow E → F: fixed-rate effect 4 × 50 = 200. Bracket between Y = 1700 and Y = 1800 (E′ to F): crowded out, 4 × 25 × 1 = 100. Dashed lines read E and E′ off the axes: Y = 1600 and 1700, i = 4 and 5.']} />
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

export function I82Fig() {
  const [s, setS] = useState<Slopes>(BASE_SLOPES)
  const [error, setError] = useState<string | null>(null)
  const m = useMemo(() => multipliers(s), [s])!
  const set = (k: keyof Slopes) => (v: number) => {
    const next = { ...s, [k]: v }
    if (next.c1 + next.d1 >= 1 - 1e-12) {
      setError('c1 + d1 must be below 1: the IS curve would not slope down and the fixed-rate multiplier is not finite')
      return
    }
    setError(null)
    setS(next)
  }
  const reset = () => {
    setS(BASE_SLOPES)
    setError(null)
  }
  const cap = 12
  const bar = (v: number): { value: number; text: string } => ({ value: Math.min(v, cap), text: v > cap ? `${f2(v)} (off scale)` : f2(v) })
  const notes: string[] = []
  if (s.d2 === 0) notes.push('Investment ignores the interest rate: IS is vertical, money does not matter.')
  else if (m.crowdingShare >= 0.9) notes.push('Steep LM: almost complete crowding out.')
  const bars = [
    { x: 0, cat: 'Model 1', ...bar(m.model1), series: 'lib-c4' as const },
    { x: 1, cat: 'Fixed rate', ...bar(m.fixedRate), series: 'lib-c3' as const },
    { x: 2, cat: 'IS-LM dY/dG', ...bar(m.isLm), series: 'lib-c1' as const },
    { x: 3, cat: 'Money dY/dM', ...bar(m.money), series: 'lib-c2' as const },
  ]
  const sign = m.margin > 1e-9 ? '>' : m.margin < -1e-9 ? '<' : '='
  const word = m.margin > 1e-9 ? 'above' : m.margin < -1e-9 ? 'below' : 'equal to'
  return (
    <Fig
      id="i8-2"
      number="8.6"
      kind="Interactive"
      title="Slopes decide multipliers: make fiscal policy strong and monetary policy weak, or the reverse."
      note="Bars compare the spending multiplier in three versions of the model and the money multiplier in IS-LM. The small diagram shows the slopes that produce them."
    >
      <PanelGrid cols={2}>
        <Panel title="Multipliers">
          <StackBars
            bars={bars.map((b) => ({ x: b.x, cat: b.cat, segs: [{ value: b.value, series: b.series, text: b.text }] }))}
            domain={[-0.6, 3.6]}
            y={[0, cap]}
            yTicks={ticks(0, 12, 2)}
            yLabel="multiplier"
            height={280}
            barW={0.7}
            label={`Bars: Model 1 multiplier ${f2(m.model1)}, fixed-rate multiplier ${f2(m.fixedRate)}, IS-LM spending multiplier ${f2(m.isLm)}, monetary multiplier ${f2(m.money)}. The axis stops at 12.`}
          />
        </Panel>
        <Panel title="IS and LM through the fixed point (1600, 4)">
          <ChartPlot
            x={[1200, 2000]}
            y={[0, 8]}
            xTicks={[1200, 1600, 2000]}
            yTicks={ticks(0, 8, 2)}
            xFormat={fmtInt}
            yFormat={String}
            xLabel="output Y"
            yLabel="interest rate i"
            height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.8)))}
            label={`IS and LM lines through (1600, 4). IS slope ${m.isSlope === null ? 'vertical' : num(m.isSlope, 4)}, LM slope ${num(m.lmSlope, 4)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                {m.isSlope === null ? <Seg c={c} a={[1600, 0]} b={[1600, 8]} series="lib-c1" width={2.75} /> : <Ln c={c} f={(Y) => 4 + (m.isSlope ?? 0) * (Y - 1600)} x0={1200} x1={2000} series="lib-c1" width={2.75} />}
                <Ln c={c} f={(Y) => 4 + m.lmSlope * (Y - 1600)} x0={1200} x1={2000} series="lib-c2" width={2.75} />
                <ChartMarker c={c} at={[1600, 4]} series="lib-ink" size={5} />
                <Lbl c={c} at={[1200, 7.2]} dx={6} size={11} series="lib-c1" bold>
                  IS
                </Lbl>
                <Lbl c={c} at={[2000, 7.2]} dx={-6} anchor="end" size={11} series="lib-c2" bold>
                  LM
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c4', text: 'Model 1: 1/(1 − c₁)' },
          { series: 'lib-c3', text: 'Fixed rate: 1/(1 − c₁ − d₁)' },
          { series: 'lib-c1', text: 'IS-LM spending multiplier 1/D, D = (1 − c₁ − d₁) + d₂f₁/f₂' },
          { series: 'lib-c2', text: 'Monetary multiplier (d₂/f₂)/D' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Marginal propensity to consume c1" value={s.c1} min={0.3} max={0.8} step={0.05} format={(v) => num(v, 2)} onChange={set('c1')} />
          <SliderField label="Investment response to output d1" value={s.d1} min={0} max={0.3} step={0.01} format={(v) => num(v, 2)} onChange={set('d1')} />
          <SliderField label="Investment response to interest d2" value={s.d2} min={0} max={80} step={1} format={fmtInt} onChange={set('d2')} />
          <SliderField label="Money demand response to income f1" value={s.f1} min={0.1} max={1} step={0.05} format={(v) => num(v, 2)} onChange={set('f1')} />
          <LogSliderField label="Money demand response to interest f2 (logarithmic)" value={s.f2} min={1} max={5000} rangeMessage="f2 must be between 1 and 5000" onChange={set('f2')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <p className="mt-2 min-h-5 text-sm leading-snug" role="alert" style={{ color: ACCENT }}>
        {error}
      </p>
      <p className="text-sm leading-snug text-ink" aria-live="polite">
        d1 = {num(s.d1, 2)} {sign} d2 f1/f2 = {num((s.d2 * s.f1) / s.f2, 4)}: the IS-LM multiplier is {word} Model 1’s.
      </p>
      {notes.map((t) => (
        <p key={t} className="text-sm leading-snug text-ink-muted">
          {t}
        </p>
      ))}
      <StatGrid cols={3}>
        <Stat label="Model 1 multiplier" value={f2(m.model1)} />
        <Stat label="Fixed-rate multiplier" value={f2(m.fixedRate)} />
        <Stat label="IS-LM dY/dG" value={f2(m.isLm)} emphasis />
        <Stat label="dY/dT = −c1/D" value={f2(m.tax)} />
        <Stat label="dY/dM" value={f2(m.money)} />
        <Stat label="Crowding-out share" value={`${f1(m.crowdingShare * 100)}%`} />
        <Stat label="IS slope di/dY" value={m.isSlope === null ? 'vertical' : num(m.isSlope, 4)} />
        <Stat label="LM slope di/dY" value={num(m.lmSlope, 4)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

export function F85Fig() {
  const lm = (M: number) => (Y: number) => Math.max(0, (0.5 * Y - M) / 50)
  return (
    <Fig
      id="f8-5"
      number="8.7"
      title="In a liquidity trap more money leaves output unchanged, while fiscal expansion works with no crowding out."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The horizontal parts of the LM curves are the zero lower bound, where people hold any extra money idle. Shifting LM right beyond M = 700 does not change the equilibrium; shifting IS does."
    >
      <ChartPlot
        x={[1000, 2100]}
        y={[-2, 8]}
        xTicks={(w) => (w < 380 ? [1000, 1400, 1800, 2100] : ticks(1000, 2100, 100))}
        yTicks={ticks(-2, 8, 1)}
        xFormat={fmtInt}
        yFormat={(v) => num(v, 0)}
        xLabel="output Y"
        yLabel="interest rate i (percent)"
        height={(w) => Math.round(Math.min(480, Math.max(340, w * 0.8)))}
        label="Liquidity trap. IS: Y = 2000 − 100 i; after c0 falls by 150, IS″: Y = 1400 − 100 i (dashed); after G rises by 50, IS‴: Y = 1600 − 100 i (dashed). LM curves with a zero floor: LM(600) kinks at (1200, 0), LM(700) at (1400, 0), LM(900) at (1800, 0). E0 = (1600, 4); the demand shock takes the economy to E1 = (1300, 1); money up to 700 gives E2 = (1400, 0); money up to 900 gives no change; G up by 50 gives E3 = (1600, 0), a rise of 200. The band below zero is not attainable."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <RectArea c={c} x0={1000} y0={-2} x1={2100} y1={0} series="lib-c4" opacity={0.2} />
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <ClipBox c={c}>
                <Trace pts={sample(lm(900), 1000, 2100, 220)} c={c} series="lib-c2" dotted width={3.25} />
                <Trace pts={sample(lm(700), 1000, 2100, 220)} c={c} series="lib-c2" dashed width={2.5} />
                <Trace pts={sample(lm(600), 1000, 2100, 220)} c={c} series="lib-c2" width={2.5} />
              </ClipBox>
              <Ln c={c} f={(Y) => (2000 - Y) / 100} x0={1000} x1={2100} series="lib-c1" width={2.75} />
              <Ln c={c} f={(Y) => (1400 - Y) / 100} x0={1000} x1={2100} series="lib-c1" width={2.5} dashed />
              <Ln c={c} f={(Y) => (1600 - Y) / 100} x0={1000} x1={2100} series="lib-c3" width={2.5} dashed />
              <Arr c={c} from={[1585, 3.85]} to={[1315, 1.15]} series="lib-ink" width={2} />
              <Arr c={c} from={[1306, 0.9]} to={[1394, 0.1]} series="lib-ink" width={2} />
              <Arr c={c} from={[1410, -0.2]} to={[1592, -0.2]} series="lib-c3" width={2} />
              <ChartMarker c={c} at={[1400, 0]} series="lib-c4" shape="ring" size={11} />
              <ChartMarker c={c} at={[1600, 4]} series="lib-ink" size={6} />
              <ChartMarker c={c} at={[1300, 1]} series="lib-ink" size={6} />
              <ChartMarker c={c} at={[1400, 0]} series="lib-ink" size={5} />
              <ChartMarker c={c} at={[1600, 0]} series="lib-c3" size={6} />
              <Lbl c={c} at={[1600, 4]} dx={9} dy={-8} size={11} bold>
                E0
              </Lbl>
              <Lbl c={c} at={[1300, 1]} dx={0} dy={22} anchor="middle" size={11} bold>
                E1
              </Lbl>
              <Lbl c={c} at={[1400, 0]} dx={-10} dy={18} anchor="end" size={11} bold>
                E2
              </Lbl>
              <Lbl c={c} at={[1600, 0]} dx={9} dy={-9} size={11} series="lib-c3" bold>
                E3
              </Lbl>
              <Lbl c={c} at={[1100, 5.6]} size={11} series="lib-c1" bold>
                IS
              </Lbl>
              <Lbl c={c} at={[1000, 3.2]} dx={6} dy={-6} size={11} series="lib-c1" bold>
                IS″
              </Lbl>
              <Lbl c={c} at={[1000, 5.2]} dx={6} dy={-6} size={11} series="lib-c3" bold>
                IS‴
              </Lbl>
              <Lbl c={c} at={[1950, 7.4]} dx={-6} dy={-6} anchor="end" size={11} series="lib-c2" bold>
                LM(600)
              </Lbl>
              <Lbl c={c} at={[1950, 5.4]} dx={-6} dy={-6} anchor="end" size={11} series="lib-c2" bold>
                LM(700)
              </Lbl>
              <Lbl c={c} at={[2000, 2]} dx={-6} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                LM(900)
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[1450, 2.5]} dx={-8} dy={-6} anchor="end" size={11} bold>
                    demand shock
                  </Lbl>
                  <Lbl c={c} at={[1400, 0]} dx={-10} dy={32} anchor="end" size={11} bold>
                    money up to 700
                  </Lbl>
                  <Lbl c={c} at={[1400, 0]} dx={-10} dy={46} anchor="end" size={11} bold>
                    money up to 900: no effect
                  </Lbl>
                  <Lbl c={c} at={[1500, 0]} dy={16} anchor="middle" size={11} series="lib-c3" bold>
                    G up by 50: +200
                  </Lbl>
                  <Lbl c={c} at={[2100, 0]} dx={-6} dy={60} anchor="end" size={11} bold>
                    i below zero: not attainable
                  </Lbl>
                </g>
              ) : (
                <Lbl c={c} at={[2100, 0]} dx={-6} dy={16} anchor="end" size={11} bold>
                  i &lt; 0
                </Lbl>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS (solid), IS″ after c₀ falls by 150 (dashed)' },
          { series: 'lib-c3', text: 'IS‴ after G rises by 50 (dashed)' },
          { series: 'lib-c2', text: 'LM(600) solid, LM(700) dashed, LM(900) dotted, each floored at zero' },
        ]}
      />
      <Reading items={['E0 → E1: demand shock, output falls to 1300 and i to 1. E1 → E2: money up to 700 takes i to 0 and Y to 1400. Money up to 900: no effect (ring at E2). E2 → E3: G up by 50 raises output by 200 to 1600 with i still 0.']} />
    </Fig>
  )
}
