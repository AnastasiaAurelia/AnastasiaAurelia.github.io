import { useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { ACCENT, Area, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Ln, Trace, VRule, narrow, pnum as num, psnum as snum } from './shared'
import { CB_BASE, TAYLOR_BASE, YN, bestResponse, bestResponseLoss, bestResponseOutput, cbSolutions, isoLoss, phillips, prescribed, taylorSummary, type Cb, type Taylor } from './math-ch15'

/* ───────────────────────── i15-1 ───────────────────────── */

interface Lab extends Cb {
  pe: number
  ellipses: boolean
}
const LAB0: Lab = { ...CB_BASE, pe: 0, ellipses: true }
const OFF_SCALE = 38

export function I151Fig() {
  const [s, setS] = useState<Lab>(LAB0)
  const set = (k: keyof Lab) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const p: Cb = { a: s.a, b: s.b, K: s.K }
  const sol = cbSolutions(p)
  const piD = bestResponse(p, s.pe)
  const yBR = bestResponseOutput(p, s.pe)
  const LBR = bestResponseLoss(p, s.pe)
  const surprise = piD - s.pe
  const confirmed = Math.abs(surprise) < 0.005
  const noK = s.K === 0
  const xMax = Math.max(108, YN + s.K + 6)
  const yMax = Math.min(40, Math.max(6, sol.piRE + 2, piD + 2))
  const offScale = sol.piRE > OFF_SCALE
  const exceeds = sol.piRE > 12
  const eqPe = Math.min(12, sol.piRE)
  const reset = () => setS(LAB0)
  const f2 = (v: number) => num(v, 2)
  return (
    <Fig
      id="i15-1"
      number="15.3"
      kind="Interactive"
      title="Choose expectations and the central bank's preferences, and compare discretion, commitment and the rational expectations equilibrium."
      note="The line is the Phillips curve for the expectations you choose; the bank picks the point where it touches the smallest ellipse. The equilibrium is the expectation at which the bank's choice confirms the forecast; the commitment point has zero inflation and natural output."
    >
      <ChartPlot
        x={[96, xMax]}
        y={[-2, yMax]}
        xTicks={(w) => niceTicks(96, xMax, w < 380 ? 3 : 6)}
        yTicks={niceTicks(-2, yMax, 5)}
        xFormat={(v) => num(v, 0)}
        yFormat={(v) => num(v, 0).replace('-', '−')}
        xLabel="output y"
        yLabel="inflation π (percent)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.8)))}
        label={`Phillips line for expected inflation ${f2(s.pe)}; best response at output ${f2(yBR)} and inflation ${f2(piD)} with loss ${f2(LBR)}; commitment point (100, 0) with loss ${f2(sol.LC)}; rational-expectations equilibrium (100, ${f2(sol.piRE)}) with loss ${f2(sol.LRE)}. ${s.ellipses ? 'Iso-loss ellipses are drawn through the three points.' : 'The ellipses are hidden.'}`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <VRule c={c} x={YN} series="muted" width={1.5} />
              {s.ellipses ? (
                <ClipBox c={c}>
                  <Trace pts={isoLoss(p, LBR)} c={c} series="lib-c1" width={1.5} />
                  <Trace pts={isoLoss(p, sol.LC)} c={c} series="lib-c3" width={1.5} />
                  <Trace pts={isoLoss(p, sol.LRE)} c={c} series="lib-c2" width={1.5} />
                </ClipBox>
              ) : null}
              <Ln c={c} f={(y) => phillips(p, sol.piRE, y)} x0={96} x1={xMax} series="lib-c2" dashed width={1.75} />
              <Ln c={c} f={(y) => phillips(p, s.pe, y)} x0={96} x1={xMax} series="lib-c1" width={2.5} />
              <ChartMarker c={c} at={[YN + s.K, 0]} series="lib-ink" shape="cross" size={5} />
              <ChartMarker c={c} at={[YN, 0]} series="lib-c3" size={5.5} />
              {offScale ? null : <ChartMarker c={c} at={[YN, sol.piRE]} series="lib-c2" size={5.5} />}
              <ChartMarker c={c} at={[yBR, piD]} series="lib-c1" size={6} />
              <Lbl c={c} at={[YN + s.K, 0]} dx={0} dy={-10} anchor="middle" size={11} bold>
                B
              </Lbl>
              <Lbl c={c} at={[YN, 0]} dx={-8} dy={16} anchor="end" size={11} series="lib-c3" bold>
                C
              </Lbl>
              {offScale ? null : (
                <Lbl c={c} at={[YN, sol.piRE]} dx={-9} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                  RE
                </Lbl>
              )}
              <Lbl c={c} at={[yBR, piD]} dx={yBR > YN + 3 ? -9 : 9} dy={yBR > YN + 3 ? 17 : -9} anchor={yBR > YN + 3 ? 'end' : 'start'} size={11} series="lib-c1" bold>
                {wide ? 'best response' : 'BR'}
              </Lbl>
              {offScale ? (
                <g>
                  <polygon points={`${c.sx(YN)},${c.box.t + 2} ${c.sx(YN) - 6},${c.box.t + 14} ${c.sx(YN) + 6},${c.box.t + 14}`} style={{ fill: 'var(--lib-c2)' }} />
                  <HaloText x={c.sx(YN) + 10} y={c.box.t + 14} size={11} series="lib-c2" bold>
                    {wide ? `RE: π = ${num(sol.piRE, 1)}, off scale` : 'RE off scale'}
                  </HaloText>
                </g>
              ) : null}
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Phillips line for the chosen π^e; best response with its ellipse' },
          { series: 'lib-c3', text: 'C: commitment (100, 0) and its ellipse' },
          { series: 'lib-c2', text: 'RE: equilibrium; dashed: Phillips line through RE; ellipse' },
          { series: 'lib-ink', text: 'B (cross): bliss point (100 + K, 0); dashed vertical: y = 100' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Weight on inflation a" value={s.a} min={0.25} max={8} step={0.25} format={f2} onChange={set('a')} />
          <SliderField label="Output per point of surprise b" value={s.b} min={0.25} max={3} step={0.25} format={f2} onChange={set('b')} />
          <SliderField label="Output-target gap K" value={s.K} min={0} max={10} step={0.5} format={(v) => num(v, 1)} onChange={set('K')} />
          <SliderField label="Expected inflation π^e" unit="percent" value={s.pe} min={0} max={12} step={0.1} format={(v) => num(v, 1)} onChange={set('pe')} />
        </ControlGrid>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            label="Show iso-loss ellipses"
            value={s.ellipses ? 'on' : 'off'}
            onChange={(v) => setS((q) => ({ ...q, ellipses: v === 'on' }))}
            options={[
              { value: 'on', label: 'On' },
              { value: 'off', label: 'Off' },
            ]}
          />
          <button type="button" onClick={() => setS((q) => ({ ...q, pe: Number(eqPe.toFixed(1)) }))} className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink">
            Set π^e to the equilibrium
          </button>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        <p style={confirmed ? undefined : { color: ACCENT }}>{confirmed ? 'expectations confirmed' : `private sector surprised by ${num(surprise, 2)} points`}</p>
        {exceeds ? <p style={{ color: ACCENT }}>equilibrium bias {num(sol.piRE, 2)} exceeds the slider range</p> : null}
        {noK ? <p>no temptation: commitment is time consistent</p> : <p>Ordering of losses (L^D at π^e = 0): L^D &lt; L^C &lt; L^RE ({f2(sol.LD)} &lt; {f2(sol.LC)} &lt; {f2(sol.LRE)})</p>}
      </div>
      <StatGrid cols={3}>
        <Stat label="Best response π^D(π^e)" value={`${f2(piD)}%`} emphasis />
        <Stat label="Output at best response" value={f2(yBR)} />
        <Stat label="Surprise π^D − π^e" value={num(surprise, 2)} />
        <Stat label="Loss at best response" value={f2(LBR)} />
        <Stat label="Equilibrium inflation bias bK/a" value={`${f2(sol.piRE)}%`} />
        <Stat label="Loss under discretion, π^e = 0" value={f2(sol.LD)} />
        <Stat label="Loss under commitment" value={f2(sol.LC)} />
        <Stat label="Loss in the RE equilibrium" value={f2(sol.LRE)} />
        <Stat label="Temptation L^C − L^D" value={f2(sol.temptation)} />
        <Stat label="Cost of no credibility L^RE − L^C" value={f2(sol.cost)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

export function I152Fig() {
  const [s, setS] = useState<Taylor>(TAYLOR_BASE)
  const set = (k: keyof Taylor) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const t = taylorSummary(s)
  const iP = (g: number) => prescribed(s, g)
  const GL = -10
  const GR = 5
  const atFloor = Math.abs(t.iP) < 1e-9
  // split the prescribed line at the zero crossing so the part below the floor can be dashed
  const g0 = t.g0
  const crosses = g0 !== null && g0 > GL && g0 < GR
  const belowSegs: [number, number][] = !crosses ? (iP(GL) < 0 && iP(GR) < 0 ? [[GL, GR]] : []) : iP(GL) < 0 ? [[GL, g0!]] : [[g0!, GR]]
  const aboveSegs: [number, number][] = !crosses ? (iP(GL) >= 0 && iP(GR) >= 0 ? [[GL, GR]] : []) : iP(GL) < 0 ? [[g0!, GR]] : [[GL, g0!]]
  const reset = () => setS(TAYLOR_BASE)
  const f2 = (v: number) => num(v, 2)
  const g0Text =
    t.floor === 'always' ? 'the floor binds at every gap' : t.floor === 'never' ? 'the floor never binds' : g0! < GL ? `${f2(g0!)} (outside the plotted range: the floor does not bind anywhere on the plot)` : g0! > GR ? `${f2(g0!)} (above the plotted range: the floor binds everywhere on the plot)` : f2(g0!)
  const principle =
    t.principle === 'above' ? 'γ > 1: the real rate rises with expected inflation' : t.principle === 'equal' ? 'γ = 1: the real rate does not respond to expected inflation' : 'γ < 1: higher expected inflation lowers the real rate'
  return (
    <Fig
      id="i15-2"
      number="15.4"
      kind="Interactive"
      title="The Taylor rule and the zero lower bound: what the rule prescribes, what the central bank can set, and what a higher inflation target changes."
      note="The horizontal axis is the output gap and the vertical axis the nominal interest rate; the dashed line is the Taylor rule, the solid line what the central bank can actually set given the zero lower bound. Raising the inflation target together with expected inflation raises the neutral rate one-for-one and lifts the whole schedule, leaving more room above the floor."
    >
      <ChartPlot
        x={[GL, GR]}
        y={[-8, 14]}
        xTicks={(w) => (w < 380 ? [-10, -5, 0, 5] : [-10, -8, -6, -4, -2, 0, 2, 4])}
        yTicks={[-8, -4, 0, 4, 8, 12]}
        xFormat={(v) => String(v).replace('-', '−')}
        yFormat={(v) => `${v}%`.replace('-', '−')}
        xLabel="output gap g (percent)"
        yLabel="nominal interest rate (percent)"
        height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.75)))}
        label={`Taylor rule i = ${f2(s.rStar)} + ${f2(s.piStar)} + ${f2(s.gamma)} (π^e − ${f2(s.piStar)}) + ${f2(s.delta)} g against the output gap from −10 to 5 percent. At g = ${num(s.g, 1)} the rule prescribes ${f2(t.iP)}% and the bank sets ${f2(t.iA)}%. The zero lower bound is a thick line at 0; the gap below it, where the rule prescribes a negative rate, is shaded.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              {belowSegs.map(([a, b], n) => (
                <Area
                  key={n}
                  pts={[
                    [a, 0],
                    [b, 0],
                    [b, iP(b)],
                    [a, iP(a)],
                  ]}
                  c={c}
                  series="lib-c3"
                  opacity={0.3}
                />
              ))}
              <VRule c={c} x={s.g} series="muted" dotted width={1.5} />
              <ClipBox c={c}>
                {aboveSegs.map(([a, b], n) => (
                  <Ln key={`u${n}`} c={c} f={iP} x0={a} x1={b} series="lib-c1" width={2.5} />
                ))}
                {belowSegs.map(([a, b], n) => (
                  <Ln key={`d${n}`} c={c} f={iP} x0={a} x1={b} series="lib-c1" width={2.5} dashed />
                ))}
                <Trace
                  pts={[
                    [GL, Math.max(0, iP(GL))],
                    ...(crosses ? ([[g0!, 0]] as [number, number][]) : []),
                    [GR, Math.max(0, iP(GR))],
                  ]}
                  c={c}
                  series="lib-c2"
                  width={2.5}
                />
              </ClipBox>
              <HRule c={c} y={0} series="lib-ink" dashed={false} width={3.5} />
              <Lbl c={c} at={[GL, 0]} dx={6} dy={15} size={11} bold>
                {wide ? 'zero lower bound' : 'ZLB'}
              </Lbl>
              {t.shortfall > 0 ? (
                <ChartMarker c={c} at={[s.g, iP(s.g)]} series="lib-c1" shape="ring" size={5.5} />
              ) : null}
              <ChartMarker c={c} at={[s.g, t.iA]} series="lib-c2" size={5.5} />
              {belowSegs.length > 0 && wide ? (
                <Lbl c={c} at={[(belowSegs[0][0] + belowSegs[0][1]) / 2, Math.min(0, iP((belowSegs[0][0] + belowSegs[0][1]) / 2)) / 2]} dx={0} dy={4} anchor="middle" size={11} series="lib-c3" bold>
                  shortfall
                </Lbl>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Taylor rule i_P (dashed below zero); ring: prescription at the current gap when it differs' },
          { series: 'lib-c2', text: 'Rate the bank can set, i_A = max(0, i_P); dot: current gap' },
          { series: 'lib-c3', text: "Shaded: the rule's prescription the bank cannot deliver" },
          { series: 'lib-ink', text: 'Zero lower bound' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Target real rate r*" unit="percent" value={s.rStar} min={-1} max={4} step={0.25} format={f2} onChange={set('rStar')} />
          <SliderField label="Inflation target π*" unit="percent" value={s.piStar} min={0} max={6} step={0.5} format={(v) => num(v, 1)} onChange={set('piStar')} />
          <SliderField label="Weight on inflation gap γ" value={s.gamma} min={0} max={3} step={0.1} format={(v) => num(v, 1)} onChange={set('gamma')} />
          <SliderField label="Weight on output gap δ" value={s.delta} min={0} max={2} step={0.1} format={(v) => num(v, 1)} onChange={set('delta')} />
          <SliderField label="Expected inflation π^e" unit="percent" value={s.pe} min={-2} max={8} step={0.1} format={(v) => num(v, 1)} onChange={set('pe')} />
          <SliderField label="Output gap g" unit="percent" value={s.g} min={-10} max={5} step={0.5} format={(v) => num(v, 1)} onChange={set('g')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        <p>{principle}</p>
        {atFloor ? <p>at the floor</p> : null}
        {s.pe < 0 ? <p>deflation expected: the floor keeps the real rate above zero</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Neutral rate i* = r* + π*" value={`${f2(t.neutral)}%`} />
        <Stat label="Prescribed rate i_P" value={`${snum(t.iP, 2).replace('+', '')}%`} />
        <Stat label="Rate actually set i_A" value={`${f2(t.iA)}%`} emphasis />
        <Stat label="Shortfall" value={f2(t.shortfall)} />
        <Stat label="Prescribed real rate r_P" value={`${snum(t.rP, 2).replace('+', '')}%`} />
        <Stat label="Actual real rate r_A" value={`${snum(t.rA, 2).replace('+', '')}%`} />
        <Stat label="Lowest reachable real rate −π^e" value={`${snum(t.rMin, 2).replace('+', '')}%`} />
        <Stat label="Output gap where the floor starts to bind, g0" value={g0Text} />
      </StatGrid>
    </Fig>
  )
}
