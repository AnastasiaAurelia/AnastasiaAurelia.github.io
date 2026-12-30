import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, RectArea, Seg, Trace, VRule, narrow, pnum as num, psnum as snum, sample, ticks } from './shared'
import { I111Fig, I112Fig } from './ch11-lab'
import { PANEL_A, PANEL_B, correlation, cycleSeries, exactSurprise, exactZero, linearSurprise, linearZero, phillips } from './math-ch11'

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}

const ph = (w: number): number => Math.round(Math.min(360, Math.max(270, w * 0.85)))
/* ───────────────────────── f11-1 ───────────────────────── */

function SurprisePanel({ big }: { big: boolean }) {
  const par = big ? PANEL_B : PANEL_A
  const { m, z, alpha } = par
  const L = (u: number) => linearSurprise(u / 100, m, z, alpha) * 100
  const S = (pe: number) => (u: number) => exactSurprise(u / 100, pe, m, z, alpha) * 100
  const zl = linearZero(m, z, alpha) * 100
  const ze = exactZero(m, z, alpha) * 100
  const [lo, hi] = big ? [-60, 50] : [-4, 4]
  return (
    <ChartPlot
      x={[0, 10]}
      y={[lo, hi]}
      xTicks={(w) => (w < 380 ? [0, 5, 10] : ticks(0, 10, 2))}
      yTicks={big ? ticks(-60, 40, 20) : ticks(-4, 4, 2)}
      xFormat={(v) => `${v}%`}
      yFormat={String}
      xLabel="unemployment rate u"
      yLabel="surprise (points)"
      height={ph}
      label={
        big
          ? 'Panel B, large parameters m = 0.25, z = 0.15, alpha = 8, expected inflation 2%. The linear surprise runs from +40 at u = 0 to −40 at u = 10%; the exact surprise from +44.625 to −57.375. Zero crossings: linear 5%, exact 4.375%. At u = 4% the linear value is 8.0; the exact value with expected inflation 3% is 3.8625.'
          : 'Panel A, small parameters m = 0.01, z = 0.015, alpha = 0.5. The linear surprise runs from +2.5 to −2.5 points. The exact surprise for expected inflation 2% runs from +2.5653 to −2.5857 and for 50% from +3.7725 to −3.8025. At u = 4%: linear 0.5, exact 0.5049 (2%) and 0.7425 (50%). All cross zero near 5% (exact 4.9802%).'
      }
    >
      {(c) => {
        const wide = !narrow(c, 330)
        return (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
            <ClipBox c={c}>
              <Trace pts={sample(L, 0, 10, 2)} c={c} series="lib-c1" width={2.5} />
              <Trace pts={sample(S(0.02), 0, 10, 40)} c={c} series="lib-c2" width={2.5} dashed />
              {!big ? <Trace pts={sample(S(0.5), 0, 10, 40)} c={c} series="lib-c3" width={2.5} dotted /> : null}
            </ClipBox>
            <Seg c={c} a={[zl, lo * 0.06]} b={[zl, hi * 0.06]} series="lib-c1" width={1.75} />
            <Seg c={c} a={[ze, lo * 0.06]} b={[ze, hi * 0.06]} series="lib-c2" width={1.75} />
            {big ? (
              <g>
                <Lbl c={c} at={[ze, 0]} dx={-5} dy={-9} anchor="end" size={11} series="lib-c2" bold>
                  {wide ? '4.375%' : '4.4'}
                </Lbl>
                <Lbl c={c} at={[zl, 0]} dx={5} dy={-9} size={11} series="lib-c1" bold>
                  5%
                </Lbl>
                <ChartMarker c={c} at={[4, 8]} series="lib-c1" size={5} />
                <ChartMarker c={c} at={[4, 3.8625]} series="lib-c2" shape="ring" size={6} />
                <Lbl c={c} at={[4, 8]} dx={-8} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                  8.0
                </Lbl>
                <Lbl c={c} at={[4, 3.8625]} dx={-9} dy={18} anchor="end" size={11} series="lib-c2" bold>
                  3.86
                </Lbl>
              </g>
            ) : (
              <g>
                <Lbl c={c} at={[(zl + ze) / 2, 0]} dx={0} dy={18} anchor="middle" size={11} bold>
                  {wide ? '4.98% / 5%' : '5%'}
                </Lbl>
                <ChartMarker c={c} at={[4, 0.5]} series="lib-c1" size={4.5} />
                <ChartMarker c={c} at={[4, 0.5049]} series="lib-c2" shape="ring" size={6} />
                <ChartMarker c={c} at={[4, 0.7425]} series="lib-c3" size={4.5} />
                <Lbl c={c} at={[4, 0.7425]} dx={-8} dy={-8} anchor="end" size={11} series="lib-c3" bold>
                  0.74
                </Lbl>
                <Lbl c={c} at={[4, 0.5]} dx={-8} dy={18} anchor="end" size={11} series="lib-c1" bold>
                  0.50
                </Lbl>
              </g>
            )}
            <Lbl c={c} at={[0, big ? 40 : 2.5]} dx={6} dy={big ? -8 : -8} size={11} series="lib-c1" bold>
              {wide ? 'linear: m + z − αu' : 'linear'}
            </Lbl>
            <Lbl c={c} at={[10, big ? -57.375 : -2.5857]} dx={-6} dy={big ? -8 : 17} anchor="end" size={11} series="lib-c2" bold>
              {wide ? 'exact, πe = 2%' : 'exact'}
            </Lbl>
            {!big ? (
              <Lbl c={c} at={[10, -3.8025]} dx={-6} dy={-8} anchor="end" size={11} series="lib-c3" bold>
                {wide ? 'exact, πe = 50%' : '50%'}
              </Lbl>
            ) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F111Fig() {
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="The linear Phillips curve against the exact AS relation: indistinguishable for small parameters and moderate inflation, far apart otherwise."
      note="The vertical axis is the inflation surprise, actual minus expected inflation. In panel A the exact and linear relations overlap at 2 percent expected inflation but separate at 50 percent; in panel B large markup and benefits make the dropped cross term m(z − αu) large and move the natural rate."
    >
      <PanelGrid cols={2}>
        <Panel title="A. Small parameters (m = 0.01, z = 0.015, α = 0.5)">
          <SurprisePanel big={false} />
        </Panel>
        <Panel title="B. Large parameters (m = 0.25, z = 0.15, α = 8)">
          <SurprisePanel big />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Linear: m + z − α u' },
          { series: 'lib-c2', text: 'Exact, expected inflation 2% (dashed)' },
          { series: 'lib-c3', text: 'Exact, expected inflation 50% (dotted, panel A)' },
        ]}
      />
      <Reading
        items={[
          'Panel A at u = 4%: linear 0.5, exact 0.5049 (2%) and 0.7425 (50%). Zero crossings: exact 4.9802%, linear 5%.',
          'Panel B: zero crossings exact 4.375%, linear 5%. At u = 4% the linear value is 8.0; the exact value with expected inflation 3% (Worked example 11.2, ring) is 3.8625, so π = 6.8625%. With 2% expected inflation the exact curve gives 3.825 at 4%.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function F112Fig() {
  const A = (u: number) => phillips(0, 0.5, 5, u)
  const B = (u: number) => phillips(0, 0.5, 4, u)
  const C = (u: number) => phillips(2, 0.5, 5, u)
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="The Phillips curve with zero expected inflation crosses the horizontal axis at the natural rate; weaker unions shift it left, higher expected inflation shifts it up."
      note="Unemployment is on the horizontal axis, inflation on the vertical axis. A lower z moves the natural rate from 5 to 4 percent; a rise in expected inflation raises the whole curve by the same 2 points and leaves the natural rate unchanged."
    >
      <ChartPlot
        x={[0, 10]}
        y={[-3, 5]}
        xTicks={ticks(0, 10, 1)}
        yTicks={ticks(-3, 5, 1)}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => `${v}%`}
        xLabel="unemployment rate u"
        yLabel="inflation π"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Phillips curves. Line A, expected inflation 0 and z = 0.015: π = 2.5% − 0.5 u through (0, 2.5%), (5%, 0) and (10%, −2.5%). Line B, weaker unions (z lowered to 0.010): through (0, 2.0%), (4%, 0), (10%, −3.0%). Line C, expected inflation 2%: through (0, 4.5%), (5%, 2%), (10%, −0.5%). Slope −0.5: one point of unemployment lowers inflation by half a point. Dots at (5%, 0) u_n = 5%, (4%, 0) u_n′ = 4% and (5%, 2%) π = π^e; a horizontal arrow from (5%, 0) to (4%, 0) and a vertical arrow from line A to line C."
      >
        {(c) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
              <ClipBox c={c}>
                <Trace pts={sample(A, 0, 10, 2)} c={c} series="lib-c1" width={2.75} />
                <Trace pts={sample(B, 0, 10, 2)} c={c} series="lib-c2" width={2.75} dashed />
                <Trace pts={sample(C, 0, 10, 2)} c={c} series="lib-c3" width={2.75} dotted />
              </ClipBox>
              <Seg c={c} a={[6, A(6)]} b={[8, A(6)]} series="lib-ink" width={1.5} />
              <Seg c={c} a={[8, A(6)]} b={[8, A(8)]} series="lib-ink" width={1.5} />
              <Lbl c={c} at={[7, A(6)]} dy={-6} anchor="middle" size={11} bold>
                2
              </Lbl>
              <Lbl c={c} at={[8, (A(6) + A(8)) / 2]} dx={7} dy={4} size={11} bold>
                −1
              </Lbl>
              <Arr c={c} from={[4.93, 0.18]} to={[4.07, 0.18]} series="lib-ink" width={2} />
              <Arr c={c} from={[5, 0.12]} to={[5, 1.88]} series="lib-c3" width={2} />
              <ChartMarker c={c} at={[5, 0]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[4, 0]} series="lib-c2" size={6} />
              <ChartMarker c={c} at={[5, 2]} series="lib-c3" size={6} />
              <Lbl c={c} at={[5, 0]} dx={9} dy={17} size={11} bold>
                {wide ? 'u_n = (m+z)/α = 5%' : 'u_n = 5%'}
              </Lbl>
              <Lbl c={c} at={[4, 0]} dx={-9} dy={17} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'u_n′ = 4%' : '4%'}
              </Lbl>
              <Lbl c={c} at={[5, 2]} dx={9} dy={-8} size={11} series="lib-c3" bold>
                π = πe
              </Lbl>
              <Lbl c={c} at={[0.1, A(0.1)]} dx={4} dy={-8} size={11} series="lib-c1" bold>
                {wide ? 'πe = 0' : 'A'}
              </Lbl>
              <Lbl c={c} at={[0.1, B(0.1)]} dx={4} dy={17} size={11} series="lib-c2" bold>
                {wide ? 'weaker unions (lower z)' : 'B'}
              </Lbl>
              <Lbl c={c} at={[0.1, C(0.1)]} dx={4} dy={-8} size={11} series="lib-c3" bold>
                {wide ? 'πe = 2%' : 'C'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'A: πe = 0, π = 2.5% − 0.5 u' },
          { series: 'lib-c2', text: 'B (dashed): weaker unions, z lowered by 0.005, π = 2.0% − 0.5 u' },
          { series: 'lib-c3', text: 'C (dotted): πe = 2%, π = 4.5% − 0.5 u' },
        ]}
      />
      <Reading items={['Slope triangle on A: run 2 points, rise −1 point (slope −0.5). The horizontal arrow from (5%, 0) to (4%, 0) is the fall of the natural rate; the vertical arrow from A to C at u = 5% is the 2-point rise in expected inflation.']} />
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

type CyclePanel = 'A' | 'B' | 'C'

function CycleChart({ kind }: { kind: CyclePanel }) {
  const s = cycleSeries()
  const us = s.u.map((v) => v * 100)
  const ys = (kind === 'A' ? s.piA : kind === 'B' ? s.piB : s.dPi).map((v) => v * 100)
  const corr = correlation(s.u, kind === 'A' ? s.piA : kind === 'B' ? s.piB : s.dPi)
  const dom: [number, number] = kind === 'B' ? [-1, 2.5] : [-1.5, 1.5]
  const pts = us.map((u, t) => [u, ys[t]] as [number, number])
  const line = (u: number) => (kind === 'A' ? 2.5 - 0.5 * u : -0.5 * (u - 5))
  const name = kind === 'A' ? 'θ = 0: inflation against u' : kind === 'B' ? 'θ = 1: inflation against u' : 'θ = 1: change in inflation against u'
  return (
    <ChartPlot
      x={[2.5, 7.5]}
      y={dom}
      xTicks={[2.5, 5, 7.5]}
      yTicks={kind === 'B' ? ticks(-1, 2.5, 0.5) : ticks(-1.5, 1.5, 0.5)}
      xFormat={(v) => `${v}%`}
      yFormat={(v) => num(v, 1)}
      xLabel="unemployment rate u"
      yLabel={kind === 'C' ? 'Δπ (points)' : 'inflation π'}
      height={ph}
      label={`${name}. Synthetic model data for 24 years, corr = ${num(corr, 2)}. ${kind === 'B' ? 'Consecutive years are joined by arrows; the path is a loop that repeats every 8 years, inflation between −0.414% and 2.000%.' : 'All points lie on the line.'}`}
    >
      {(c) => (
        <g>
          <HRule c={c} y={0} series="muted" dashed={false} width={1} />
          {kind !== 'B' ? (
            <ClipBox c={c}>
              <Trace pts={sample(line, 2.5, 7.5, 2)} c={c} series="lib-c2" width={2} />
            </ClipBox>
          ) : null}
          {kind === 'B'
            ? pts.slice(0, 9).flatMap((p, t) => (t === 0 ? [] : [<Arr key={t} c={c} from={shrink(pts[t - 1], p, 0.2)} to={shrink(p, pts[t - 1], 0.2)} series="muted" width={1.25} />]))
            : null}
          {pts.map((p, t) => (
            <ChartMarker key={t} c={c} at={p} series="lib-c1" size={3.5} />
          ))}
          <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11} bold>
            {`corr = ${num(corr, 2)}`}
          </HaloText>
        </g>
      )}
    </ChartPlot>
  )
}

/** Point a fraction `f` of the way from `a` towards `b` (keeps arrows clear of the dots). */
const shrink = (a: [number, number], b: [number, number], f: number): [number, number] => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]

function F113Fig() {
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="The same unemployment cycle seen through two expectation rules: a clean Phillips curve in levels when theta = 0, a loop in levels but a clean line in changes when theta = 1."
      evidence="SYNTHESIS"
      note="Synthetic data generated by the model with α = 0.5 and u_n = 5 percent. The unemployment cycle is identical in all panels; only the expectation rule differs. With θ = 1 the stable relation is between unemployment and the change in inflation."
    >
      <PanelGrid cols={3}>
        <Panel title="θ = 0: inflation vs u">
          <CycleChart kind="A" />
        </Panel>
        <Panel title="θ = 1: inflation vs u">
          <CycleChart kind="B" />
        </Panel>
        <Panel title="θ = 1: change in inflation vs u">
          <CycleChart kind="C" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Model-generated years t = 0 to 23 (u = 5% + 2% sin(2πt/8))' },
          { series: 'lib-c2', text: 'Fitted line (panels A and C)' },
        ]}
      />
      <Reading items={['Panel A: all points on π = 2.5% − 0.5 u, corr = −1.00. Panel B: eight distinct points visited three times, joined by grey arrows into a loop, corr = −0.38. Panel C: Δπ = −0.5 (u − 5%), all points on the line, corr = −1.00.']} />
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114Fig() {
  const A = (u: number) => phillips(2, 0.5, 5, u)
  const B = (u: number) => phillips(0, 0.5, 5, u)
  const floored = (f: (u: number) => number) => (u: number) => Math.max(0, f(u))
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="When nominal wages cannot fall, the Phillips curve is kinked at zero inflation and stops working exactly where a recession needs it."
      note="Case 2 expectations (πe = last year's inflation), α = 0.5, u_n = 5 percent. Price inflation equals wage inflation when the markup is constant, so a floor on wage growth is a floor on inflation; the dotted lines show what the curve would say without the floor."
    >
      <ChartPlot
        x={[2, 12]}
        y={[-3, 4]}
        xTicks={ticks(2, 12, 1).filter((v) => v % 2 === 0 || v === 9 || v === 5)}
        yTicks={ticks(-3, 4, 1)}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => `${v}%`}
        xLabel="unemployment rate u"
        yLabel="inflation π"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Phillips curves with a zero floor on inflation, alpha = 0.5, u_n = 5%. Curve A (last year's inflation 2%): π = max(0, 2% − 0.5 (u − 5%)), through (2%, 3.5%), (5%, 2%), kinked at (9%, 0), then flat at zero to 12%. Curve B (last year's inflation 0): through (2%, 1.5%) and (5%, 0), flat at zero from u_n. Dotted continuations show the unconstrained lines below zero (A reaches −1.5% at 12%, B −3.5%, cut at −3%). The shaded region u above 5% below zero is where inflation cannot fall."
      >
        {(c) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <RectArea c={c} x0={5} y0={-3} x1={12} y1={0} series="lib-c4" opacity={0.18} />
              <HRule c={c} y={0} series="muted" dashed={false} width={2.5} />
              <VRule c={c} x={5} series="lib-c4" width={1.5} />
              <ClipBox c={c}>
                <Trace pts={sample(A, 2, 12, 2)} c={c} series="lib-c1" width={2.25} dotted />
                <Trace pts={sample(B, 2, 12, 2)} c={c} series="lib-c2" width={2.25} dotted />
                <Trace pts={sample(floored(A), 2, 12, 100)} c={c} series="lib-c1" width={2.75} />
                <Trace pts={sample(floored(B), 2, 12, 100)} c={c} series="lib-c2" width={2.75} />
              </ClipBox>
              <ChartMarker c={c} at={[9, 0]} series="lib-c1" size={5.5} />
              <ChartMarker c={c} at={[5, 0]} series="lib-c2" size={5.5} />
              <Lbl c={c} at={[9, 0]} dx={0} dy={-10} anchor="middle" size={11} series="lib-c1" bold>
                kink at 9%
              </Lbl>
              <Lbl c={c} at={[5, 0]} dx={-8} dy={-10} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'kink at u_n' : 'kink'}
              </Lbl>
              <Lbl c={c} at={[2.1, 3.5]} dx={4} dy={-8} size={11} series="lib-c1" bold>
                A
              </Lbl>
              <Lbl c={c} at={[2.1, 1.5]} dx={4} dy={-8} size={11} series="lib-c2" bold>
                B
              </Lbl>
              <Lbl c={c} at={[8.5, -1.5]} dx={0} dy={0} anchor="middle" size={11} bold>
                {wide ? 'recession region: inflation cannot fall' : 'recession region'}
              </Lbl>
              <Lbl c={c} at={[12, A(12)]} dx={-4} dy={17} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'A unconstrained −1.5%' : '−1.5%'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'A: last year’s inflation 2%, kink at u = 9%' },
          { series: 'lib-c2', text: 'B: last year’s inflation 0, kink at u_n = 5%' },
          { series: 'lib-c4', text: 'u_n = 5% and the region where inflation cannot fall' },
        ]}
      />
      <Reading items={[`Solid: with the floor, π = max(0, ·); dotted: without it. At 12% unemployment curve A would give ${snum(A(12), 1)}% and B ${snum(B(12), 1)}% (cut at −3%); with the floor both stay at 0. Zero inflation is the grey floor line.`]} />
    </Fig>
  )
}
