import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Arr, Area, ChartMarker, ClipBox, Fig, HRule, InsetTable, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { niceTicks0 } from './math-ch11'
import {
  EITC_END,
  EITC_KINK1,
  EITC_KINK2,
  EITC_MAX,
  F181,
  F182,
  F182_STATUS_QUO,
  F184,
  F185,
  I181_DEFAULT,
  I182_DEFAULT,
  NEW_LINE,
  QUINTILES,
  SHARES_1967,
  SHARES_2007,
  TIME,
  dial,
  eitc,
  frontierPt,
  giniOf,
  indiff,
  isowelfare,
  laffer,
  leaky,
  lnU,
  lorenz,
  netEitc,
  oldBudget,
  socialWelfare,
  utilities,
  welfare,
  type Pt,
} from './math-ch18'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const sq = (w: number) => Math.round(Math.min(400, Math.max(250, w * 0.95)))
const k = (v: number) => (v === 0 ? '0' : `${v / 1000}k`)
const sample = (f: (x: number) => number, lo: number, hi: number, n = 100): Pt[] => Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n).map((x) => [x, f(x)] as Pt).filter(([, y]) => Number.isFinite(y))

/** Hollow square marker (used for Rawlsian points). */
function HollowSquare({ c, at, series, size = 4.5 }: { c: ChartCtx; at: Pt; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; size?: number }) {
  return <rect x={c.sx(at[0]) - size} y={c.sy(at[1]) - size} width={2 * size} height={2 * size} style={{ fill: 'var(--color-paper)', stroke: `var(--${series})`, strokeWidth: 2 }} />
}

/* ───────────────────────── f18-1 ───────────────────────── */

const U12 = ticks(0, 12, 2)
const lvl = (i: number, n: number) => 0.4 + (0.6 * i) / Math.max(1, n - 1)

function SwfPlot({ title, label, children }: { title: string; label: string; children: (c: ChartCtx) => React.ReactNode }) {
  return (
    <Panel title={title}>
      <ChartPlot x={[0, 12]} y={[0, 12]} xTicks={(w) => thin(U12, w, 300)} yTicks={U12} xLabel="u₁" yLabel="u₂" height={sq} label={label}>
        {(c: ChartCtx) => (
          <g>
            {children(c)}
            <Arr c={c} from={[8.2, 9.6]} to={[10.4, 11.8]} series="lib-c4" width={1.75} />
            <Lbl c={c} at={[8.2, 9.6]} dy={15} series="lib-c4" bold size={11}>
              better
            </Lbl>
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F181Fig() {
  return (
    <Fig
      id="f18-1"
      number="18.1"
      evidence="SYNTHESIS"
      title="Three ways of valuing people against each other, drawn as isowelfare curves in utility space."
      note="Each curve joins utility pairs that society values equally; curves farther from the origin are better. Utilitarian curves trade one person's utility for another's one-for-one; Rawlsian curves trade nothing until the worse-off person is lifted. Panel (c) is an illustration of the lecture's verbal description of a floor, not a formula given in the course."
    >
      <PanelGrid cols={3}>
        <SwfPlot title="Utilitarian" label="Utilitarian isowelfare curves W = u1 + u2: straight lines u1 + u2 = 4, 8 and 12 with slope −1. The dashed 45-degree line u2 = u1 is drawn. An arrow marks that north-east is better.">
          {(c) => (
            <g>
              <Seg c={c} a={[0, 0]} b={[12, 12]} series="muted" width={1.25} dashed />
              {F181.utilitarian.map((s, i) => (
                <g key={s}>
                  <Trace pts={[[0, s], [s, 0]]} c={c} series="lib-c1" width={2.5} opacity={lvl(i, 3)} />
                </g>
              ))}
              <Lbl c={c} at={[4, 0]} dx={4} dy={-6} series="lib-c1" bold size={11}>
                4
              </Lbl>
              <Lbl c={c} at={[8, 0]} dx={4} dy={-6} series="lib-c1" bold size={11}>
                8
              </Lbl>
            </g>
          )}
        </SwfPlot>
        <SwfPlot title="Rawlsian" label="Rawlsian isowelfare curves W = min(u1, u2): L shapes with corners (k, k) on the dashed 45-degree line for k = 2, 4, 6 and 8. Each has a vertical ray up and a horizontal ray to the right from its corner.">
          {(c) => (
            <g>
              <Seg c={c} a={[0, 0]} b={[12, 12]} series="muted" width={1.25} dashed />
              {F181.rawls.map((v, i) => (
                <Trace key={v} pts={[[v, 12], [v, v], [12, v]]} c={c} series="lib-c1" width={2.5} opacity={lvl(i, 4)} />
              ))}
              {F181.rawls.map((v) => (
                <ChartMarker key={v} c={c} at={[v, v]} series="lib-c1" size={3.5} />
              ))}
            </g>
          )}
        </SwfPlot>
        <SwfPlot title="Floor (commodity egalitarian)" label="Floor view with floor 3. The region where u1 is below 3 or u2 is below 3 is shaded. Inside it the curves are L shapes with corners (1, 1), (2, 2) and (3, 3), like Rawls. Where both are at least 3 the curves are the straight lines u1 + u2 = 8, 10 and 12 restricted to that region, like the utilitarian. Every point in the unshaded region is preferred to every point in the shaded region.">
          {(c) => (
            <g>
              <Area pts={[[0, 0], [12, 0], [12, 3], [3, 3], [3, 12], [0, 12]]} c={c} series="muted" opacity={0.14} />
              <Seg c={c} a={[0, 0]} b={[12, 12]} series="muted" width={1.25} dashed />
              <VRule c={c} x={3} y0={0} y1={12} series="lib-c3" dashed={false} dotted width={2} />
              <HRule c={c} y={3} series="lib-c3" dashed={false} dotted width={2} />
              {F181.floorCorners.map((v, i) => (
                <Trace key={v} pts={[[v, 12], [v, v], [12, v]]} c={c} series="lib-c1" width={2.25} opacity={lvl(i, 3) * 0.8} />
              ))}
              {F181.floorLines.map(([a, b], i) => (
                <Trace key={i} pts={[a, b]} c={c} series="lib-c1" width={2.5} opacity={lvl(i, 3)} />
              ))}
            </g>
          )}
        </SwfPlot>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Isowelfare curves; lighter lines are lower welfare, darker are higher. (a) u₁ + u₂ = 4, 8, 12. (b) corners at (2, 2), (4, 4), (6, 6), (8, 8). (c) corners (1, 1), (2, 2), (3, 3) and segments u₁ + u₂ = 8, 10, 12' },
          { series: 'lib-c3', text: 'Dotted lines: the floor, u₁ = 3 and u₂ = 3; below it (shaded) the view is Rawlsian, above it utilitarian' },
          { series: 'lib-c4', text: 'Arrow: better (north-east). In (c) every unshaded point is preferred to every shaded point' },
        ]}
      />
      <Reading items={['The dashed grey line in (a) and (b) is the 45-degree line u₂ = u₁ where both people have equal utility.']} />
    </Fig>
  )
}

/* ───────────────────────── i18-1 ───────────────────────── */

function I181Fig() {
  const D = I181_DEFAULT
  const [rho, setRho] = useState<number>(D.rho)
  const [theta, setTheta] = useState<number>(D.theta)
  const o = dial(rho, theta)
  const wCurve = sample((c1) => {
    const [a, b] = utilities(theta, c1)
    return socialWelfare(rho, a, b)
  }, 0, 100, 160)
  const wMax = Math.max(1, ...wCurve.map(([, y]) => y)) * 1.1
  const frontier = Array.from({ length: 161 }, (_, i) => utilities(theta, (100 * i) / 160))
  const iso = isowelfare(rho, o.W, 12)
  const yMax = 12 * theta
  const yT = niceTicks0(yMax, 6)
  const c2Ticks = [0, 25, 50, 75, 100]
  const clampedHint = rho < -20 || rho > 1
  return (
    <Fig
      id="i18-1"
      number="18.2"
      kind="Interactive"
      title="Turn the dial between utilitarian and Rawlsian and watch the best split of income move."
      note="Person 2 gets more utility out of each dollar when theta > 1. The slider rho runs from the utilitarian sum (rho = 1) to nearly the Rawlsian minimum (very negative rho). Total income stays at 100."
    >
      <ControlGrid>
        <StrictSliderField name="rho" label="Dial rho (1 = utilitarian, −20 ≈ Rawlsian)" value={rho} min={-20} max={1} step={0.5} message="rho must be between -20 and 1" onChange={setRho} format={fmtN} />
        <StrictSliderField name="theta" label="Taste parameter theta (u₂ = θ√c₂)" value={theta} min={0.5} max={3} step={0.1} onChange={setTheta} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Toggle
          label="Presets"
          value={rho === 1 ? 'u' : rho === 0 ? 'e' : rho === -20 ? 'r' : ''}
          onChange={(v) => setRho(v === 'u' ? 1 : v === 'e' ? 0 : -20)}
          options={[
            { value: 'u', label: 'Utilitarian' },
            { value: 'e', label: 'Equal incomes' },
            { value: 'r', label: 'Rawlsian (approx.)' },
          ]}
        />
        <ResetButton
          onClick={() => {
            setRho(D.rho)
            setTheta(D.theta)
          }}
        />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {clampedHint ? <p>rho must be between -20 and 1</p> : null}
        {o.equalSplit ? <p>With theta = 1 both people enjoy income equally: the best split is 50/50 for every rho.</p> : null}
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Income space: welfare along the budget line">
            <ChartPlot
              x={[0, 100]}
              y={[0, wMax]}
              xTicks={ticks(0, 100, 25)}
              yTicks={niceTicks0(wMax, 5)}
              xLabel="Income c₁ (c₂ = 100 − c₁)"
              yLabel={`Welfare W (ρ = ${fmtN(rho)})`}
              padBottom={20}
              height={(w) => tall(w) + 20}
              label={`Social welfare W as a function of person 1's income c1 along c1 + c2 = 100, for rho = ${fmtN(rho)} and theta = ${fmtN(theta)}. The maximum is at c1 = ${fixed(o.c1, 1)}, c2 = ${fixed(o.c2, 1)} where W = ${fixed(o.W, 3)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={wCurve} c={c} series="lib-c1" width={3} />
                  </ClipBox>
                  <Seg c={c} a={[o.c1, 0]} b={[o.c1, o.W]} series="muted" width={1.25} dashed />
                  <ChartMarker c={c} at={[o.c1, o.W]} series="lib-c3" size={6} />
                  <text x={c.box.l - 6} y={c.box.b + 32} textAnchor="end" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                    c₂
                  </text>
                  {c2Ticks.map((t) => (
                    <text key={t} x={c.sx(100 - t)} y={c.box.b + 32} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                      {t}
                    </text>
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Utility space: frontier and isowelfare curve">
            <ChartPlot
              x={[0, 12]}
              y={[0, yMax]}
              xTicks={(w) => thin(ticks(0, 12, 2), w, 300)}
              yTicks={yT}
              xLabel="u₁ = √c₁"
              yLabel="u₂ = θ√c₂"
              height={tall}
              label={`Utility frontier (u1, u2) = (sqrt(c1), ${fmtN(theta)} sqrt(100 − c1)) and the isowelfare curve through the optimum (${fixed(o.u1, 3)}, ${fixed(o.u2, 3)}) where W = ${fixed(o.W, 3)}. The optimum is where the isowelfare curve touches the frontier.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={frontier} c={c} series="lib-c1" width={3} />
                    <Trace pts={iso} c={c} series="lib-c2" width={2.25} />
                  </ClipBox>
                  <ChartMarker c={c} at={[o.u1, o.u2]} series="lib-c3" size={6} />
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Left: W as a function of c₁; right: the utility frontier' },
          { series: 'lib-c2', text: 'Isowelfare curve through the optimum (all (u₁, u₂) with the same W)' },
          { series: 'lib-c3', text: 'Optimum: best split of the 100' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Income c₁" value={fixed(o.c1, 1)} />
        <Stat label="Income c₂" value={fixed(o.c2, 1)} />
        <Stat label="Dial position" value={o.dial} emphasis />
        <Stat label="Utility u₁" value={fixed(o.u1, 3)} />
        <Stat label="Utility u₂" value={fixed(o.u2, 3)} />
        <Stat label="Welfare W" value={fixed(o.W, 3)} />
        <Stat label="min(u₁, u₂)" value={fixed(o.min, 3)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f18-2 ───────────────────────── */

const LAMBDA_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const U10 = ticks(0, 10, 2)

function F182Fig() {
  const sq0 = F182_STATUS_QUO
  return (
    <Fig
      id="f18-2"
      number="18.3"
      title="The utility possibility frontier shrinks as the bucket leaks, and the best point moves."
      note="Each curve shows the utility pairs reachable by taking T dollars from the rich person when a share lambda of each dollar leaks. The straight lines have slope −1: they are the utilitarian isowelfare curves. A leakier bucket pulls the frontier inward and moves the utilitarian optimum back toward the status quo."
    >
      <ChartPlot
        x={[0, 10]}
        y={[0, 10]}
        xTicks={(w) => thin(U10, w, 300)}
        yTicks={U10}
        xLabel="Rich person's utility u_R"
        yLabel="Poor person's utility u_P"
        height={sq}
        label="Utility frontiers (sqrt(80 − T), sqrt(20 + (1 − lambda)T)) for leak rates 0, 0.2 and 0.4, all starting at the status quo (8.944, 4.472). The lambda = 0 frontier is a quarter circle ending at (0, 10); lambda = 0.2 ends at (0, 9.165); lambda = 0.4 ends at (0, 8.246). Utilitarian optima (filled): (7.071, 7.071), (7.638, 6.110), (8.416, 5.050). Rawlsian points (hollow squares) on the dashed 45-degree line: (7.071, 7.071), (6.831, 6.831), (6.519, 6.519). The straight lines u_R + u_P = 13.416 through the status quo and u_R + u_P = 13.748 tangent to the lambda = 0.2 frontier have slope −1."
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Seg c={c} a={[0, 13.416]} b={[13.416, 0]} series="muted" width={1} />
              <Seg c={c} a={[0, 13.748]} b={[13.748, 0]} series="muted" width={1} />
              <Seg c={c} a={[0, 0]} b={[10, 10]} series="muted" width={1.25} dashed />
              {F182.map((f, i) => (
                <Trace key={f.lambda} pts={Array.from({ length: 121 }, (_, j) => frontierPt(80, 20, f.lambda, (80 * j) / 120))} c={c} series={LAMBDA_SERIES[i]} width={3} />
              ))}
            </ClipBox>
            {F182.map((f, i) => (
              <g key={f.lambda}>
                <HollowSquare c={c} at={f.rawls} series={LAMBDA_SERIES[i]} size={4.5} />
                <ChartMarker c={c} at={f.util} series={LAMBDA_SERIES[i]} size={4} />
              </g>
            ))}
            <ChartMarker c={c} at={sq0} series="lib-ink" size={5.5} />
            <Lbl c={c} at={sq0} dx={-8} dy={-8} anchor="end" series="lib-ink" bold size={11}>
              status quo
            </Lbl>
            <Lbl c={c} at={[10, 0]} dx={-4} dy={-8} anchor="end" series="muted" bold size={11}>
              45°
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'λ = 0 (no leak): quarter circle u_R² + u_P² = 100; optimum T = 30 at (7.071, 7.071)' },
          { series: 'lib-c2', text: 'λ = 0.2: optimum T = 21.667 at (7.638, 6.110); Rawlsian T = 33.333 at (6.831, 6.831)' },
          { series: 'lib-c3', text: 'λ = 0.4: optimum T = 9.167 at (8.416, 5.050); Rawlsian T = 37.5 at (6.519, 6.519)' },
          { series: 'lib-ink', text: 'Status quo (8.944, 4.472), filled black; filled coloured dots: utilitarian optima; hollow squares: Rawlsian points on the dashed 45° line; thin grey lines of slope −1: u_R + u_P = 13.416 (through the status quo) and 13.748 (tangent to the λ = 0.2 frontier)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i18-2 ───────────────────────── */

function I182Fig() {
  const D = I182_DEFAULT
  const [lambda, setLambda] = useState<number>(D.lambda)
  const [R, setR] = useState<number>(D.R)
  const [P0, setP0] = useState<number>(D.P)
  const P = P0 >= R ? R - 1 : P0
  const o = leaky(R, P, lambda)
  const kk = 1 - lambda
  const f3 = (v: number) => fixed(v, 3)
  const wCurve = Array.from({ length: 161 }, (_, i) => {
    const T = (R * i) / 160
    return [T, welfare(R, P, lambda, T)] as Pt
  })
  const front = Array.from({ length: 161 }, (_, i) => frontierPt(R, P, lambda, (R * i) / 160))
  const wLo = Math.min(...wCurve.map(([, y]) => y))
  const wHi = Math.max(...wCurve.map(([, y]) => y))
  const wPad = Math.max(0.05 * (wHi - wLo), 0.01)
  const yLo = Math.max(0, Math.floor((wLo - wPad) * 2) / 2)
  const yHi = Math.ceil((wHi + wPad) * 2) / 2
  const uMax = Math.ceil(Math.max(Math.sqrt(R), Math.sqrt(P + kk * R)))
  const uT = ticks(0, uMax, uMax > 12 ? 4 : 2)
  const [rU, pU] = o.utilFinal
  const [rR, pR] = o.rawlsFinal
  return (
    <Fig
      id="i18-2"
      number="18.4"
      kind="Interactive"
      title="How leaky can the bucket be before redistribution stops paying?"
      note="lambda is the share of each dollar taken that never reaches the poor. R and P are the incomes before any transfer. The utilitarian stops when the last dollar delivered is worth no more than the dollar taken."
    >
      <ControlGrid>
        <StrictSliderField name="Leak lambda" label="Leak λ" value={lambda} min={0} max={0.95} step={0.01} unit="share" onChange={setLambda} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="Rich income R" label="Rich income R" value={R} min={30} max={200} step={1} unit="dollars" onChange={setR} format={fmtN} />
        <StrictSliderField name="Poor income P" label="Poor income P" value={P} min={1} max={29} step={1} unit="dollars" onChange={setP0} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setLambda(D.lambda)
            setR(D.R)
            setP0(D.P)
          }}
        />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {P0 >= R ? <p>P must stay below R: P was reset to R − 1.</p> : null}
        {o.noTransfer ? <p>At this leak rate the utilitarian planner makes no transfer.</p> : null}
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Welfare W(T) = √(R − T) + √(P + kT)">
            <ChartPlot
              x={[0, R]}
              y={[yLo, yHi]}
              xTicks={(w) => thin(niceTicks0(R, 6), w, 340)}
              yTicks={ticks(yLo, yHi, yHi - yLo > 6 ? 1 : 0.5)}
              xLabel="Transfer T ($)"
              yLabel="Utilitarian welfare W"
              height={tall}
              label={`Utilitarian welfare W(T) for T from 0 to ${R}. W(0) = ${f3(o.W0)}; the maximum W = ${f3(o.Wutil)} is at the utilitarian transfer T = ${fixed(o.Tutil, 2)}. The Rawlsian transfer is T = ${fixed(o.Trawls, 2)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={wCurve} c={c} series="lib-c1" width={3} />
                  </ClipBox>
                  <VRule c={c} x={o.Trawls} series="lib-c4" width={1.5} />
                  <ChartMarker c={c} at={[0, o.W0]} shape="ring" series="lib-c2" size={5} />
                  <ChartMarker c={c} at={[o.Tutil, o.Wutil]} series="lib-c3" size={6} />
                  <Lbl c={c} at={[o.Trawls, yHi]} dx={4} dy={14} series="lib-c4" bold size={11}>
                    Rawls
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Utility frontier with both optima">
            <ChartPlot
              x={[0, uMax]}
              y={[0, uMax]}
              xTicks={(w) => thin(uT, w, 300)}
              yTicks={uT}
              xLabel="Rich person's utility"
              yLabel="Poor person's utility"
              height={sq}
              label={`Utility frontier (sqrt(R − T), sqrt(P + kT)) with k = ${fixed(kk, 2)}. Status quo (${f3(Math.sqrt(R))}, ${f3(Math.sqrt(P))}). Utilitarian optimum (${f3(Math.sqrt(rU))}, ${f3(Math.sqrt(pU))}); Rawlsian point on the 45-degree line (${f3(Math.sqrt(rR))}, ${f3(Math.sqrt(pR))}).`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Seg c={c} a={[0, 0]} b={[uMax, uMax]} series="muted" width={1.25} dashed />
                    <Trace pts={front} c={c} series="lib-c1" width={3} />
                  </ClipBox>
                  <ChartMarker c={c} at={[Math.sqrt(R), Math.sqrt(P)]} series="lib-ink" size={5} />
                  <ChartMarker c={c} at={[Math.sqrt(rU), Math.sqrt(pU)]} series="lib-c3" size={5.5} />
                  <HollowSquare c={c} at={[Math.sqrt(rR), Math.sqrt(pR)]} series="lib-c4" size={4.5} />
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'W(T) (left) and the frontier (right)' },
          { series: 'lib-c2', text: 'Hollow circle: W at T = 0' },
          { series: 'lib-c3', text: 'Utilitarian optimum' },
          { series: 'lib-c4', text: 'Rawlsian transfer (vertical line, left; hollow square on the dashed 45° line, right); filled black: status quo' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Break-even leak λ* = 1 − √(P/R)" value={f3(o.lambdaStar)} emphasis />
        <Stat label="Utilitarian transfer T_util" value={fixed(o.Tutil, 2)} />
        <Stat label="Rawlsian transfer T_rawls" value={fixed(o.Trawls, 2)} />
        <Stat label="W at T = 0" value={f3(o.W0)} />
        <Stat label="W at T_util" value={f3(o.Wutil)} />
        <Stat label="Rawlsian minimum utility" value={f3(o.minRawls)} />
        <Stat label="Final incomes, utilitarian (rich, poor)" value={`(${fixed(rU, 2)}, ${fixed(pU, 2)})`} />
        <Stat label="Final incomes, Rawlsian (rich, poor)" value={`(${fixed(rR, 2)}, ${fixed(pR, 2)})`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f18-3 ───────────────────────── */

const L1967 = lorenz(SHARES_1967)
const L2007 = lorenz(SHARES_2007)
const G1967 = giniOf(L1967)
const G2007 = giniOf(L2007)

function F183Fig() {
  return (
    <Fig
      id="f18-3"
      number="18.5"
      evidence="SYNTHESIS"
      title="Income shares by quintile, 1967 and 2007, and the Lorenz curves they imply."
      note="Bars show each fifth of households' share of total income. The Lorenz curve plots cumulative shares; the more it bows below the diagonal, the more unequal the distribution. The quintile-based Gini understates the official figure because it ignores inequality inside each fifth."
    >
      <PanelGrid>
        <Panel title="(a) Share of aggregate income by quintile">
          <ChartPlot
            x={[0, 5]}
            y={[0, 55]}
            xTicks={[0.5, 1.5, 2.5, 3.5, 4.5]}
            yTicks={ticks(0, 50, 10)}
            xFormat={(v) => String(Math.floor(v) + 1)}
            xLabel="Quintile (1 = lowest 20%, 5 = highest 20%)"
            yLabel="Share of income (%)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.9)))}
            label="Grouped bars of the share of aggregate income received by each fifth of households, 1967 and 2007. Lowest 20%: 4.0 and 3.4. Second: 10.8 and 9.7. Third: 17.3 and 14.8. Fourth: 24.2 and 22.4. Highest 20%: 43.8 and 49.7. A dashed line at 20 marks an equal share."
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={20} series="muted" width={1.25} />
                {SHARES_1967.map((v, i) => (
                  <g key={i}>
                    <SBar c={c} x={i + 0.3} w={0.34} to={v} series="lib-c1" title={`${QUINTILES[i]}, 1967: ${v}%`} />
                    <SBar c={c} x={i + 0.7} w={0.34} to={SHARES_2007[i]} series="lib-c2" title={`${QUINTILES[i]}, 2007: ${SHARES_2007[i]}%`} />
                  </g>
                ))}
                <Lbl c={c} at={[5, 20]} dx={-3} dy={-6} anchor="end" series="muted" bold size={11}>
                  equal 20
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="(b) Lorenz curves">
          <ChartPlot
            x={[0, 1]}
            y={[0, 1]}
            xTicks={(w) => thin(ticks(0, 1, 0.2), w, 300)}
            yTicks={ticks(0, 1, 0.2)}
            xLabel="Cumulative share of households"
            yLabel="Cumulative share of income"
            height={sq}
            label="Lorenz curves on the unit square against the dashed line of equality. 2007 points: (0.2, 0.034), (0.4, 0.131), (0.6, 0.279), (0.8, 0.503). 1967 points: (0.2, 0.0400), (0.4, 0.1479), (0.6, 0.3207), (0.8, 0.5624). The area between the 2007 curve and the line of equality is shaded. Quintile-based Gini: 1967 = 0.372, 2007 = 0.421."
          >
            {(c: ChartCtx) => (
              <g>
                <Area pts={L2007} c={c} series="lib-c2" opacity={0.15} />
                <Seg c={c} a={[0, 0]} b={[1, 1]} series="muted" width={1.25} dashed />
                <Trace pts={L1967} c={c} series="lib-c1" width={2.75} />
                <Trace pts={L2007} c={c} series="lib-c2" width={2.75} />
                {L1967.slice(1, 5).map(([x, y]) => (
                  <ChartMarker key={`a${x}`} c={c} at={[x, y]} series="lib-c1" size={3.5} />
                ))}
                {L2007.slice(1, 5).map(([x, y]) => (
                  <ChartMarker key={`b${x}`} c={c} at={[x, y]} series="lib-c2" size={3.5} />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: '1967' },
          { series: 'lib-c2', text: '2007; shaded: the area between the 2007 Lorenz curve and the line of equality (dashed)' },
        ]}
      />
      <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink">
        Gini (quintile approximation): 1967 = {fixed(G1967, 3)}, 2007 = {fixed(G2007, 3)}
      </p>
      <InsetTable caption="Income shares by quintile" head={['Quintile', '1967 (%)', '2007 (%)']} rows={QUINTILES.map((q, i) => [q, SHARES_1967[i].toFixed(1), SHARES_2007[i].toFixed(1)])} />
    </Fig>
  )
}

/* ───────────────────────── f18-4 ───────────────────────── */

const LEIS = ticks(0, 2000, 500)
const CONS = ticks(0, 40000, 10000)
const U_B = lnU(0.3, F184.B[1], F184.B[0])
const U_D = lnU(0.3, F184.D[1], F184.D[0])

function F184Fig() {
  const f = F184
  return (
    <Fig
      id="f18-4"
      number="18.6"
      title="How a guarantee and a tax change the consumption-leisure budget line, and what three workers do."
      note="Consumption against leisure for a worker with 2,000 hours to allocate and a wage of 20 an hour. The new line shows a tax of 20% on income above 20,000 and a transfer that tops income up to 10,000. Workers A and B stop working; C works 100 hours fewer."
    >
      <ChartPlot
        x={[0, TIME]}
        y={[0, 40000]}
        xTicks={(w) => thin(LEIS, w, 300)}
        yTicks={CONS}
        yFormat={k}
        xLabel="Leisure (hours)"
        yLabel="Consumption"
        height={(w) => Math.round(Math.min(470, Math.max(300, w * 0.85)))}
        label="Original budget line c = 20(2000 − leisure) from (0, 40,000) to (2000, 0), dashed with slope 20. New budget line: from (0, 36,000) to (1000, 20,000) with slope 16, then along the old line to (1500, 10,000), then flat at 10,000 to leisure 2000. Worker A moves from (1800, 4000) to D = (2000, 10,000); worker B from (1400, 12,000) to D; worker C from (800, 24,000) to E = (900, 21,600). The indifference curve through D lies above the one through B's old point: ln U 8.084 against 7.889."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          const curve = (u: number): Pt[] => sample((l) => indiff(0.3, u, l), 250, TIME, 120)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={curve(U_B)} c={c} series="muted" width={1.25} />
                <Trace pts={curve(U_D)} c={c} series="lib-c4" width={1.25} />
              </ClipBox>
              <Trace pts={[[0, oldBudget(0)], [TIME, 0]]} c={c} series="muted" width={1.75} dashed />
              <Trace pts={NEW_LINE} c={c} series="lib-c1" width={3.25} />
              <ChartMarker c={c} at={[1000, 20000]} shape="diamond" series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[1500, 10000]} shape="diamond" series="lib-c1" size={4.5} />
              <Arr c={c} from={f.A} to={[f.D[0] - 40, f.D[1] - 400]} series="muted" width={1.5} />
              <Arr c={c} from={f.B} to={[f.D[0] - 60, f.D[1] + 150]} series="muted" width={1.5} />
              <Arr c={c} from={f.C} to={[f.E[0] - 10, f.E[1] + 60]} series="muted" width={1.5} />
              {[['A', f.A], ['B', f.B], ['C', f.C]].map(([n, p]) => (
                <g key={n as string}>
                  <ChartMarker c={c} at={p as Pt} series="lib-c2" size={5.5} />
                  <Lbl c={c} at={p as Pt} dx={-8} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                    {n as string}
                  </Lbl>
                </g>
              ))}
              {[['D', f.D], ['E', f.E]].map(([n, p]) => (
                <g key={n as string}>
                  <ChartMarker c={c} at={p as Pt} series="lib-c3" size={5.5} />
                  <Lbl c={c} at={p as Pt} dx={n === 'D' ? -9 : 9} dy={n === 'D' ? -9 : -6} anchor={n === 'D' ? 'end' : 'start'} series="lib-c3" bold size={11}>
                    {n as string}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={[300, 34000]} dx={10} dy={-4} series="muted" bold size={11}>
                {short ? '20' : 'slope 20'}
              </Lbl>
              <Lbl c={c} at={[300, 31200]} dx={6} dy={22} series="lib-c1" bold size={11}>
                {short ? '16' : 'slope 16'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-ink', text: 'Original budget line (dashed), slope 20; thin grey curve: indifference curve through B\u2019s old point (ln U = 7.889)' },
          { series: 'lib-c1', text: 'New budget line (heavy): slope 16 above 20,000, the old line from (1000, 20,000) to (1500, 10,000), flat at 10,000 beyond; diamonds mark the kinks' },
          { series: 'lib-c2', text: 'Old choices: A (1800, 4,000), B (1400, 12,000), C (800, 24,000)' },
          { series: 'lib-c3', text: 'New choices: D (2000, 10,000) for A and B, E (900, 21,600) for C' },
          { series: 'lib-c4', text: 'Indifference curve through D (ln U = 8.084): higher than the one through B\u2019s old point' },
        ]}
      />
      <InsetTable
        caption="Three workers"
        head={['Worker', 'Cobb–Douglas α', 'Before', 'After']}
        rows={[
          ['A', '0.1', '(1800, 4,000)', 'D (2000, 10,000)'],
          ['B', '0.3', '(1400, 12,000)', 'D (2000, 10,000)'],
          ['C', '0.6', '(800, 24,000)', 'E (900, 21,600)'],
        ]}
      />
      <Reading items={[`B is better off at D: ln U rises from ${fixed(U_B, 3)} to ${fixed(U_D, 3)} (U = c^0.3 · leisure^0.7).`]} />
    </Fig>
  )
}

/* ───────────────────────── f18-5 ───────────────────────── */

function F185Fig() {
  const f = F185
  return (
    <Fig
      id="f18-5"
      number="18.7"
      title="The leak from taxing work: a deadweight-loss triangle and the Laffer curve."
      note="Left: the tax drives a wedge between what the employer pays and the worker keeps; the triangle is trade that no longer happens. Right: revenue is tax rate times hours, which peak and then fall as the base shrinks. In this linear model the peak is at 10 dollars per hour, half the 20-dollar wage."
    >
      <PanelGrid>
        <Panel title="(a) Labor market with a tax of 4 per hour">
          <ChartPlot
            x={[0, 2000]}
            y={[0, 40]}
            xTicks={(w) => thin(ticks(0, 2000, 500), w, 300)}
            yTicks={ticks(0, 40, 10)}
            xLabel="Hours L"
            yLabel="Wage w ($)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.9)))}
            label="Labor demand w = 30 − L/100 and supply w = 10 + L/100 cross at (1000, 20). With a tax of 4 per hour employment is 800; the employer pays 22 and the worker receives 18. The revenue rectangle from 0 to 800 hours between wages 18 and 22 has area 3,200. The deadweight-loss triangle (800, 18), (800, 22), (1000, 20) has area 400."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 380)
              return (
                <g>
                  <Area pts={[[0, 18], [800, 18], [800, 22], [0, 22]]} c={c} series="lib-c3" opacity={0.25} />
                  <Area pts={[[800, 18], [800, 22], [1000, 20]]} c={c} series="lib-c1" opacity={0.4} />
                  <ClipBox c={c}>
                    <Trace pts={[[0, 30], [2000, 10]]} c={c} series="lib-c1" width={3} />
                    <Trace pts={[[0, 10], [2000, 30]]} c={c} series="lib-c2" width={3} />
                  </ClipBox>
                  <Seg c={c} a={[800, 18]} b={[800, 22]} series="lib-ink" width={3} />
                  <Seg c={c} a={[0, 18]} b={[800, 18]} series="muted" width={1} dashed />
                  <Seg c={c} a={[0, 22]} b={[800, 22]} series="muted" width={1} dashed />
                  <ChartMarker c={c} at={[1000, 20]} shape="ring" series="lib-ink" size={5} />
                  <Lbl c={c} at={[400, 20]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
                    {short ? '3,200' : 'revenue 3,200'}
                  </Lbl>
                  <Lbl c={c} at={[880, 20]} dx={0} dy={-30} anchor="start" series="lib-c1" bold size={11}>
                    {short ? '400' : 'DWL 400'}
                  </Lbl>
                  <Lbl c={c} at={[0, 22]} dx={4} dy={-6} series="muted" bold size={11}>
                    22
                  </Lbl>
                  <Lbl c={c} at={[0, 18]} dx={4} dy={14} series="muted" bold size={11}>
                    18
                  </Lbl>
                  <Lbl c={c} at={[2000, 10]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                    D
                  </Lbl>
                  <Lbl c={c} at={[2000, 30]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                    S
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="(b) Laffer curve: R(t) = 1000t − 50t²">
          <ChartPlot
            x={[0, 20]}
            y={[0, 5500]}
            xTicks={(w) => thin(ticks(0, 20, 4), w, 300)}
            yTicks={ticks(0, 5000, 1000)}
            yFormat={k}
            xLabel="Tax per hour t ($)"
            yLabel="Revenue R(t)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.9)))}
            label="Revenue R(t) = 1000t − 50t² for t from 0 to 20: a parabola through (0, 0), (10, 5000) and (20, 0). At t = 4 revenue is 3,200. The region t below 10 is the correct side of the peak and t above 10 the wrong side."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 380)
              return (
                <g>
                  <Area pts={[[0, 0], [10, 0], [10, 5500], [0, 5500]]} c={c} series="lib-c3" opacity={0.1} />
                  <Area pts={[[10, 0], [20, 0], [20, 5500], [10, 5500]]} c={c} series="lib-c4" opacity={0.1} />
                  <Trace pts={sample(laffer, 0, 20, 100)} c={c} series="lib-c1" width={3} />
                  <Seg c={c} a={[4, 0]} b={[4, laffer(4)]} series="muted" width={1} dashed />
                  <Seg c={c} a={[0, laffer(4)]} b={[4, laffer(4)]} series="muted" width={1} dashed />
                  <ChartMarker c={c} at={[4, laffer(4)]} series="lib-c2" size={5.5} />
                  <ChartMarker c={c} at={[f.peakT, f.peakR]} series="lib-c3" size={6} />
                  <Lbl c={c} at={[4, laffer(4)]} dx={8} dy={16} series="lib-c2" bold size={11}>
                    {short ? '3,200' : 't = 4: 3,200'}
                  </Lbl>
                  <Lbl c={c} at={[f.peakT, f.peakR]} dx={0} dy={-10} anchor="middle" series="lib-c3" bold size={11}>
                    {short ? '5,000' : 'max 5,000'}
                  </Lbl>
                  <Lbl c={c} at={[0, 5500]} dx={4} dy={14} series="lib-c3" bold size={11}>
                    {short ? 'correct' : 'correct side'}
                  </Lbl>
                  <Lbl c={c} at={[20, 5500]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
                    {short ? 'wrong' : 'wrong side'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand w = 30 − L/100; hatch-free shading: deadweight-loss triangle 400' },
          { series: 'lib-c2', text: 'Supply w = 10 + L/100; right: the point t = 4, revenue 3,200' },
          { series: 'lib-c3', text: 'Shaded rectangle: revenue 3,200 (800 hours × wedge 4); right: peak (10, 5,000) and the correct side t < 10' },
          { series: 'lib-c4', text: 'Right: the wrong side t > 10' },
        ]}
      />
      <Reading items={[`The wedge (black segment) is 4: the employer pays 22, the worker keeps 18, employment falls from 1,000 to ${f.employment} hours.`]} />
    </Fig>
  )
}

/* ───────────────────────── f18-6 ───────────────────────── */

const Y5K = ticks(0, 45000, 5000)

function F186Fig() {
  const creditPts: Pt[] = [[0, 0], [EITC_KINK1, EITC_MAX], [EITC_KINK2, EITC_MAX], [EITC_END, 0], [45000, 0]]
  const netPts: Pt[] = [[0, 0], [EITC_KINK1, netEitc(EITC_KINK1)], [EITC_KINK2, netEitc(EITC_KINK2)], [EITC_END, netEitc(EITC_END)], [45000, 45000]]
  return (
    <Fig
      id="f18-6"
      number="18.8"
      title="The Earned Income Tax Credit rewards work at the bottom and is withdrawn above 16,400."
      note="The credit schedule is drawn for the family type used in the lecture's figure. Panel (b) compares net income under the credit with the guarantee of Section 18.5: the guarantee is flat up to 10,000 of earnings (a 100% implicit tax) while the credit rises with every dollar earned until 12,570."
    >
      <PanelGrid>
        <Panel title="(a) The credit schedule">
          <ChartPlot
            x={[0, 45000]}
            y={[0, 6000]}
            xTicks={(w) => thin(Y5K, w, 380)}
            yTicks={ticks(0, 6000, 1000)}
            xFormat={k}
            yFormat={(v) => (v === 0 ? '0' : `${v / 1000}k`)}
            xLabel="Earnings y ($)"
            yLabel="EITC credit ($)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.9)))}
            label="Credit = 0.40y up to earnings 12,570, where it reaches 5,028; flat at 5,028 from 12,570 to 16,400; then falling by 0.21 per dollar of earnings to reach 0 at 40,343. Slopes 0.40, 0 and −0.21; kinks at 12,570, 16,400 and 40,343."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 400)
              return (
                <g>
                  <Trace pts={creditPts} c={c} series="lib-c1" width={3} />
                  {[[EITC_KINK1, EITC_MAX], [EITC_KINK2, EITC_MAX], [EITC_END, 0]].map(([x, y]) => (
                    <ChartMarker key={x} c={c} at={[x, y]} shape="diamond" series="lib-c1" size={4.5} />
                  ))}
                  <Lbl c={c} at={[6000, 2400]} dx={-6} dy={10} anchor="start" series="lib-c1" bold size={11}>
                    {short ? '0.40' : 'slope 0.40'}
                  </Lbl>
                  <Lbl c={c} at={[14500, EITC_MAX]} dy={-8} anchor="middle" series="lib-c1" bold size={11}>
                    0
                  </Lbl>
                  <Lbl c={c} at={[28000, 2500]} dx={6} dy={-4} series="lib-c1" bold size={11}>
                    {short ? '−0.21' : 'slope −0.21'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="(b) Net income with the credit and with a guarantee">
          <ChartPlot
            x={[0, 45000]}
            y={[0, 50000]}
            xTicks={(w) => thin(Y5K, w, 380)}
            yTicks={ticks(0, 50000, 10000)}
            xFormat={k}
            yFormat={k}
            xLabel="Earnings y ($)"
            yLabel="Net income ($)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.9)))}
            label="Net income against earnings: the dashed 45-degree line (earnings only); earnings plus the credit, 0 at 0, 14,000 at 10,000, 21,428 at 16,400, 32,172 at 30,000 and 40,343 at 40,343; and the guarantee, flat at 10,000 until earnings reach 10,000 and then equal to earnings. At earnings 16,400 net income is 21,428 and at 16,500 it is 21,507, a gain of 79 from 100 more earned."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 400)
              return (
                <g>
                  <Seg c={c} a={[0, 0]} b={[45000, 45000]} series="muted" width={1.25} dashed />
                  <Trace pts={[[0, 10000], [10000, 10000], [20000, 20000]]} c={c} series="lib-c2" width={2.75} />
                  <Trace pts={netPts} c={c} series="lib-c1" width={3} />
                  <ChartMarker c={c} at={[EITC_KINK2, netEitc(EITC_KINK2)]} series="lib-c4" size={5} />
                  <Lbl c={c} at={[EITC_KINK2, netEitc(EITC_KINK2)]} dx={-8} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                    {short ? '+79' : '+100 earned: +79'}
                  </Lbl>
                  <Lbl c={c} at={[45000, 45000]} dx={-6} dy={14} anchor="end" series="muted" bold size={11}>
                    45°
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Credit (a) and net income with the credit, earnings plus credit (b); diamonds: kinks at 12,570, 16,400 and 40,343' },
          { series: 'lib-c2', text: 'Guarantee: net income max(y, 10,000), flat up to earnings of 10,000' },
          { series: 'lib-c4', text: 'The 100-dollar example: at y = 16,400 net income is 21,428; at 16,500 it is 21,507, a gain of 79' },
        ]}
      />
      <InsetTable
        caption="Net income with the credit"
        head={['Earnings', 'Credit', 'Net income']}
        rows={[0, 10000, 16400, 16500, 30000, 40343].map((y) => [y.toLocaleString('en-US'), Math.round(eitc(y)).toLocaleString('en-US'), Math.round(netEitc(y)).toLocaleString('en-US')])}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181Fig />
    case 'i18-1':
      return <I181Fig />
    case 'f18-2':
      return <F182Fig />
    case 'i18-2':
      return <I182Fig />
    case 'f18-3':
      return <F183Fig />
    case 'f18-4':
      return <F184Fig />
    case 'f18-5':
      return <F185Fig />
    case 'f18-6':
      return <F186Fig />
    default:
      return null
  }
}
