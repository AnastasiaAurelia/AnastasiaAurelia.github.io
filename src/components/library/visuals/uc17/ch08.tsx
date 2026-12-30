import { useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { DragPoint, FnPlot, Plane, StrictSliderField, usePlane } from '@/components/library/viz-kit'
import { CLine, SDot } from '../uc07/shared'
import { OnOff } from '../uc12/shared'
import { Area, ChartMarker, ClipBox, Fig, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { StackedPlot, Link } from './stack'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import {
  F81_DOTS,
  F82_ISO,
  F82_POINTS,
  F82_TANGENTS,
  F83_OUTPUTS,
  F84_C,
  F84_COSTS,
  F84_E,
  F84_Q,
  F84_SLOPE,
  F85_PLANTS,
  I81_DEFAULT,
  I82_DEFAULT,
  I82_MAX,
  I82_LP_MIN,
  L_MAX,
  L_MIN,
  P_STATUS_TEXT,
  avcStatus,
  bakeryCosts,
  bakeryMinima,
  bap,
  bmp,
  bq,
  cdStart,
  costCurve,
  costMin,
  isoK,
  isoquantK,
  leontiefCorner,
  lrac,
  lrtc,
  mpStatus,
  pointP,
  srMinQ,
  srac,
  subsSeg,
  tangencyQ,
} from './math-ch08'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const half = (w: number) => Math.round(Math.min(330, Math.max(240, w * 0.8)))
const square = (w: number) => Math.round(Math.min(420, Math.max(260, w * 0.9)))

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="Total, marginal and average product of the bakery with one oven."
      note="The top panel shows output as bakers are added to one oven; its slope is the marginal product plotted below. Marginal product rises up to the third baker, then diminishes, and is negative after the sixth; it crosses average product exactly where average product is highest (4.5 bakers)."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <StackedPlot
        x={[0, 7]}
        xTicks={ticks(0, 7, 1)}
        xLabel="Bakers L per day"
        panels={[
          { y: [0, 120], yTicks: ticks(0, 120, 20), yLabel: 'Trays q' },
          { y: [-25, 30], yTicks: ticks(-25, 30, 5), yLabel: 'Trays per baker' },
        ]}
        heights={(w) => [Math.round(Math.min(230, Math.max(170, w * 0.4))), Math.round(Math.min(250, Math.max(190, w * 0.44)))]}
        label="Two aligned panels. Top: total product q = 9L² − L³ for one oven with dots at L = 0 … 7 (0, 8, 28, 54, 80, 100, 108, 98), the inflection at (3, 54) and the maximum at (6, 108). Bottom: marginal product 18L − 3L² (maximum 27 at L = 3, zero at L = 6, −21 at L = 7) and average product 9L − L² (maximum 20.25 at L = 4.5, where the two curves cross). Backgrounds mark increasing marginal returns up to 3, diminishing from 3 to 6, negative after 6. Dashed guides at L = 3, 4.5 and 6 run through both panels."
      >
        {([top, bot]) => {
          const wide = top.width >= 520
          const short = narrow(top, 440)
          const bands: { x0: number; x1: number; series: 'lib-c3' | 'lib-c4' | 'muted'; text: string }[] = [
            { x0: 0, x1: 3, series: 'lib-c3', text: 'increasing returns' },
            { x0: 3, x1: 6, series: 'lib-c4', text: 'diminishing returns' },
            { x0: 6, x1: 7, series: 'muted', text: 'negative' },
          ]
          return (
            <g>
              {([[top, 0, 120], [bot, -25, 30]] as [ChartCtx, number, number][]).map(([c, lo, hi], k) =>
                bands.map((b) => <Area key={`${k}${b.x0}`} pts={[[b.x0, lo], [b.x1, lo], [b.x1, hi], [b.x0, hi]]} c={c} series={b.series} opacity={b.series === 'muted' ? 0.1 : 0.1} />),
              )}
              {wide
                ? bands.map((b) => (
                    <Lbl key={b.text} c={top} at={[(b.x0 + b.x1) / 2, 120]} dy={16} anchor="middle" size={11}>
                      {b.text}
                    </Lbl>
                  ))
                : null}
              {[3, 4.5, 6].map((x) => (
                <Link key={x} a={[x, 120]} ca={top} b={[x, -25]} cb={bot} series="muted" dashed width={1} />
              ))}
              <ClipBox c={top}>
                <Trace pts={sampleFn(bq, 0, 7, 140)} c={top} series="lib-c1" width={2.75} />
              </ClipBox>
              {F81_DOTS.map(([L, q]) => (
                <ChartMarker key={L} c={top} at={[L, q]} series="lib-c1" size={3.5} />
              ))}
              <ChartMarker c={top} at={[3, 54]} shape="ring" series="lib-ink" size={6} />
              <ChartMarker c={top} at={[6, 108]} shape="ring" series="lib-ink" size={6} />
              <Lbl c={top} at={[3, 54]} dx={10} dy={20} bold size={11}>
                {short ? 'MP peak' : 'MP peaks (inflection)'}
              </Lbl>
              <Lbl c={top} at={[6, 108]} dx={-9} dy={-8} anchor="end" bold size={11}>
                {short ? 'max' : 'maximum output'}
              </Lbl>
              <Seg c={bot} a={[0, 0]} b={[7, 0]} series="muted" width={1.25} />
              <ClipBox c={bot}>
                <Trace pts={sampleFn(bmp, 0, 7, 140)} c={bot} series="lib-c1" width={2.75} />
                <Trace pts={sampleFn(bap, 0.02, 7, 140)} c={bot} series="lib-c2" width={2.75} />
              </ClipBox>
              <ChartMarker c={bot} at={[3, 27]} series="lib-c1" size={5} />
              <ChartMarker c={bot} at={[4.5, 20.25]} series="lib-c4" size={5.5} />
              <ChartMarker c={bot} at={[6, 0]} series="lib-c1" size={5} />
              <Lbl c={bot} at={[3, 27]} dx={-8} dy={4} anchor="end" bold size={11}>
                {short ? '27' : 'MP max 27'}
              </Lbl>
              <Lbl c={bot} at={[4.5, 20.25]} dx={9} dy={-8} bold size={11}>
                {short ? '20.25' : 'AP max 20.25'}
              </Lbl>
              <Lbl c={bot} at={[6, 0]} dx={-8} dy={-8} anchor="end" bold size={11}>
                {short ? '0' : 'MP = 0'}
              </Lbl>
              <Lbl c={bot} at={[7, -21]} dx={-6} dy={-6} anchor="end" series="lib-c1" bold size={11}>
                −21
              </Lbl>
              <Lbl c={bot} at={[7, 14]} dx={-6} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                14
              </Lbl>
              <Lbl c={bot} at={[1.6, 21]} dx={-9} dy={0} anchor="end" series="lib-c1" bold size={11}>
                MP_L
              </Lbl>
              <Lbl c={bot} at={[1.2, 9.5]} dx={8} dy={14} series="lib-c2" bold size={11}>
                AP_L
              </Lbl>
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Total product q = 9L² − L³ (top); marginal product MP_L = 18L − 3L² (bottom)' },
          { series: 'lib-c2', text: 'Average product AP_L = 9L − L²' },
          { series: 'lib-c3', text: 'Shaded 0 to 3 bakers: increasing marginal returns' },
          { series: 'lib-c4', text: 'Shaded 3 to 6 bakers: diminishing marginal returns (6 to 7: negative marginal returns, grey)' },
        ]}
      />
      <Reading items={['Dashed guides at L = 3 (MP peaks), 4.5 (MP = AP, the peak of AP) and 6 (MP = 0, maximum output) run through both panels. At L = 7: MP = −21, AP = 14.']} />
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82Fig() {
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="Isoquants of q = sqrt(KL) and the diminishing marginal rate of technical substitution."
      note="Each curve shows all input combinations that produce the same output. Along q = 2 the slope falls in size from 4 at A to 1 at B to 1/4 at C: the more labor-intensive the firm, the less capital one more worker can replace. The dashed chords give the arc slopes reported in the lecture."
    >
      <ChartPlot
        x={[0, 6]}
        y={[0, 6]}
        xTicks={ticks(0, 6, 1)}
        yTicks={ticks(0, 6, 1)}
        xLabel="Labor L"
        yLabel="Capital K"
        height={square}
        label="Isoquants K = q²/L of q = sqrt(KL) for q = 1, 2 and 3. On q = 2 the points A = (1, 4), B = (2, 2) and C = (4, 1) with tangent segments of slope −4, −1 and −1/4, and dashed chords A to B (slope −2) and B to C (slope −1/2)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          const P = F82_POINTS
          return (
            <g>
              <ClipBox c={c}>
                {F82_ISO.map((i) => (
                  <Trace key={i.q} pts={sampleFn((L) => isoK(i.q, L), i.L0, 6, 120)} c={c} series="lib-c1" width={i.q === 2 ? 3 : 1.75} opacity={i.q === 2 ? 1 : 0.7} />
                ))}
                <Seg c={c} a={P.A} b={P.B} series="lib-c4" width={1.75} dashed />
                <Seg c={c} a={P.B} b={P.C} series="lib-c4" width={1.75} dashed />
                {F82_TANGENTS.map((t) => (
                  <Seg key={t.at} c={c} a={t.a} b={t.b} series="lib-c3" width={2.5} />
                ))}
              </ClipBox>
              {F82_ISO.map((i) => (
                <Lbl key={i.q} c={c} at={[6, isoK(i.q, 6)]} dx={-4} dy={-7} anchor="end" series="lib-c1" bold size={11}>
                  {`q = ${i.q}`}
                </Lbl>
              ))}
              {(['A', 'B', 'C'] as const).map((n) => (
                <g key={n}>
                  <ChartMarker c={c} at={P[n]} series="lib-c2" size={5} />
                  <Lbl c={c} at={P[n]} dx={n === 'A' ? 9 : 9} dy={n === 'C' ? -10 : -9} bold size={11}>
                    {short ? n : `${n} (${P[n][0]}, ${P[n][1]})`}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={F82_TANGENTS[0].a} dx={-8} dy={4} anchor="end" series="lib-c3" bold size={11}>
                {short ? '−4' : 'slope −4'}
              </Lbl>
              <Lbl c={c} at={F82_TANGENTS[1].b} dx={4} dy={-8} series="lib-c3" bold size={11}>
                {short ? '−1' : 'slope −1'}
              </Lbl>
              <Lbl c={c} at={F82_TANGENTS[2].b} dx={-2} dy={-10} anchor="end" series="lib-c3" bold size={11}>
                {short ? '−1/4' : 'slope −1/4'}
              </Lbl>
              <Lbl c={c} at={[1.5, 3]} dx={8} dy={-2} series="lib-c4" bold size={11}>
                {short ? '−2' : 'arc slope −2'}
              </Lbl>
              <Lbl c={c} at={[3, 1.5]} dx={6} dy={-8} series="lib-c4" bold size={11}>
                {short ? '−1/2' : 'arc slope −1/2'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Isoquants K = q²/L for q = 1, 2 (thick) and 3' },
          { series: 'lib-c3', text: 'Tangent segments at A, B, C: slopes −4, −1, −1/4' },
          { series: 'lib-c4', text: 'Chords (dashed): A to B slope −2, B to C slope −1/2' },
          { series: 'lib-c2', text: 'Points A = (1, 4), B = (2, 2), C = (4, 1) on q = 2' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const qSeries = { 2: 'lib-c1', 4: 'lib-c2', 6: 'lib-c3' } as const

function F83Panel({ kind }: { kind: 'subs' | 'leon' | 'cd' }) {
  const descr = {
    subs: 'Perfect substitutes q = L + 2K: straight isoquants from (q, 0) to (0, q/2) for q = 2, 4, 6, slope −1/2.',
    leon: 'Fixed proportions q = min(2L, K): right-angled isoquants with corners (1, 2), (2, 4), (3, 6) on the dashed ray K = 2L.',
    cd: 'Cobb–Douglas q = sqrt(LK): smooth convex isoquants K = q²/L for q = 2, 4, 6.',
  }[kind]
  return (
    <ChartPlot
      x={[0, 8]}
      y={[0, 8]}
      xTicks={(w) => thin(ticks(0, 8, 2), w, 200)}
      yTicks={ticks(0, 8, 2)}
      xLabel="L"
      yLabel="K"
      height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.95)))}
      label={descr}
    >
      {(c: ChartCtx) => (
        <g>
          <ClipBox c={c}>
            {kind === 'leon' ? <Seg c={c} a={[0, 0]} b={[4, 8]} series="muted" width={1.25} dashed /> : null}
            {F83_OUTPUTS.map((q) => {
              const s = qSeries[q]
              if (kind === 'subs') return <Trace key={q} pts={subsSeg(q)} c={c} series={s} width={2.5} />
              if (kind === 'leon') {
                const k = leontiefCorner(q)
                return <Trace key={q} pts={[[8, k[1]], k, [k[0], 8]]} c={c} series={s} width={2.5} />
              }
              return <Trace key={q} pts={sampleFn((L) => isoK(q, L), cdStart(q), 8, 100)} c={c} series={s} width={2.5} />
            })}
          </ClipBox>
          {F83_OUTPUTS.map((q) => {
            const s = qSeries[q]
            const at: [number, number] = kind === 'subs' ? [q, 0] : kind === 'leon' ? [8, q] : [8, isoK(q, 8)]
            return (
              <Lbl key={q} c={c} at={at} dx={kind === 'subs' ? 0 : -3} dy={kind === 'subs' ? -9 : -6} anchor={kind === 'subs' ? 'middle' : 'end'} series={s} bold size={11}>
                {`q=${q}`}
              </Lbl>
            )
          })}
          {kind === 'leon' ? (
            <Lbl c={c} at={[4, 8]} dx={6} dy={14} bold size={11}>
              K = 2L
            </Lbl>
          ) : null}
        </g>
      )}
    </ChartPlot>
  )
}

function F83Fig() {
  return (
    <Fig
      id="f8-3"
      number="8.3"
      title="Three technologies: perfect substitutes, fixed proportions and Cobb–Douglas."
      note="Each panel shows isoquants for outputs 2, 4 and 6. With perfect substitutes one input replaces the other at a constant rate; with fixed proportions extra units of one input alone add nothing; Cobb–Douglas allows substitution at a rate that worsens as the mix becomes lopsided."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) perfect substitutes q = L + 2K" footer="MRTS = −1/2 everywhere">
          <F83Panel kind="subs" />
        </Panel>
        <Panel title="(b) fixed proportions q = min(2L, K)" footer="MRTS 0 or not defined (infinite); dashed ray K = 2L">
          <F83Panel kind="leon" />
        </Panel>
        <Panel title="(c) Cobb–Douglas q = sqrt(LK)" footer="MRTS = −K/L">
          <F83Panel kind="cd" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'q = 2' },
          { series: 'lib-c2', text: 'q = 4' },
          { series: 'lib-c3', text: 'q = 6' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81Fig() {
  const [s, setS] = useState<{ L: number; w: number; FC: number }>({ ...I81_DEFAULT })
  const k = bakeryCosts(s.L, s.w, s.FC)
  const mn = bakeryMinima(s.w, s.FC)
  const usd = (v: number) => `$${fixed(v, 2)}`
  return (
    <Fig
      id="i8-1"
      number="8.4"
      kind="Interactive"
      title="From product curves to cost curves: drag the number of bakers."
      note="Left: marginal and average product of labor with one oven; right: the matching cost per tray. Where marginal product peaks, marginal cost bottoms out; where average product peaks, average variable cost bottoms out. The wage scales every cost curve; the oven rent moves only average total cost."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ControlGrid>
        <StrictSliderField name="Bakers L" label="Bakers L" value={s.L} min={L_MIN} max={L_MAX} step={0.05} unit="bakers" onChange={(v) => setS({ ...s, L: v })} format={fmtN} />
        <StrictSliderField name="Wage w" label="Wage w ($ per baker-day)" value={s.w} min={30} max={150} step={5} unit="$" onChange={(v) => setS({ ...s, w: v })} format={fmtN} />
        <StrictSliderField name="Fixed cost FC (oven rent)" label="Fixed cost FC (oven rent, $ per day)" value={s.FC} min={0} max={1500} step={20} unit="$" onChange={(v) => setS({ ...s, FC: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I81_DEFAULT })} />
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Product per baker">
            <ChartPlot
              x={[0, 6]}
              y={[0, 30]}
              xTicks={ticks(0, 6, 1)}
              yTicks={ticks(0, 30, 10)}
              xLabel="Bakers L"
              yLabel="Output per baker"
              height={half}
              label={`Marginal product 18L − 3L² (peak 27 at L = 3) and average product 9L − L² (peak 20.25 at L = 4.5). Current L = ${fixed(s.L, 2)}: MP = ${fixed(k.mp, 2)}, AP = ${fixed(k.ap, 2)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={sampleFn(bmp, 0, 6, 120)} c={c} series="lib-c1" width={2.75} />
                    <Trace pts={sampleFn(bap, 0, 6, 120)} c={c} series="lib-c2" width={2.75} />
                  </ClipBox>
                  <VRule c={c} x={s.L} series="lib-c4" width={1.5} />
                  <ChartMarker c={c} at={[s.L, k.mp]} series="lib-c1" size={5} />
                  <ChartMarker c={c} at={[s.L, k.ap]} series="lib-c2" size={5} />
                  <Lbl c={c} at={[1.6, 21]} dx={-9} anchor="end" series="lib-c1" bold size={11}>
                    MP
                  </Lbl>
                  <Lbl c={c} at={[0.8, 7.2]} dx={10} dy={14} series="lib-c2" bold size={11}>
                    AP
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Cost per tray">
            <ChartPlot
              x={[0, 110]}
              y={[0, 30]}
              xTicks={(wd) => thin(ticks(0, 110, 10), wd, 400).filter((v) => v % 20 === 0 || v === 110 || wd >= 420)}
              yTicks={ticks(0, 30, 10)}
              xLabel="Trays per day q"
              yLabel="Dollars per tray"
              height={half}
              label={`Marginal cost w/MP, average variable cost w/AP and average total cost (FC + wL)/q against output, for wage ${s.w} and fixed cost ${s.FC}. Current: q = ${fixed(k.q, 2)}, MC = ${fixed(k.mc, 2)}, AVC = ${fixed(k.avc, 2)}, ATC = ${fixed(k.atc, 2)}. Minimum of MC at (${fixed(mn.mc[0], 2)}, ${fixed(mn.mc[1], 2)}); minimum of AVC at (${fixed(mn.avc[0], 2)}, ${fixed(mn.avc[1], 2)}); ${mn.atc ? `minimum of ATC at (${fixed(mn.atc[0], 2)}, ${fixed(mn.atc[1], 2)}).` : 'minimum of ATC beyond the plotted range.'}`}
            >
              {(c: ChartCtx) => {
                const short = narrow(c, 440)
                return (
                  <g>
                    <ClipBox c={c}>
                      <Trace pts={costCurve('atc', s.w, s.FC)} c={c} series="lib-c3" width={2.5} />
                      <Trace pts={costCurve('avc', s.w, s.FC)} c={c} series="lib-c2" width={2.5} />
                      <Trace pts={costCurve('mc', s.w, s.FC)} c={c} series="lib-c1" width={2.75} />
                    </ClipBox>
                    <VRule c={c} x={k.q} series="lib-c4" width={1.5} />
                    <ChartMarker c={c} at={[k.q, k.mc]} series="lib-c1" size={5} />
                    <ChartMarker c={c} at={[k.q, k.avc]} series="lib-c2" size={5} />
                    {s.FC > 0 ? <ChartMarker c={c} at={[k.q, k.atc]} series="lib-c3" size={5} /> : null}
                    <ChartMarker c={c} at={mn.mc} shape="diamond" series="lib-c1" size={6} />
                    <ChartMarker c={c} at={mn.avc} shape="diamond" series="lib-c2" size={6} />
                    {mn.atc ? <ChartMarker c={c} at={mn.atc} shape="diamond" series="lib-c3" size={6} /> : null}
                    <Lbl c={c} at={mn.mc} dx={-6} dy={-12} anchor="middle" series="lib-c1" bold size={11}>
                      {short ? 'MC' : 'min MC'}
                    </Lbl>
                    <Lbl c={c} at={mn.avc} dx={0} dy={22} anchor="middle" series="lib-c2" bold size={11}>
                      {short ? 'AVC' : 'min AVC'}
                    </Lbl>
                    {mn.atc ? (
                      <Lbl c={c} at={mn.atc} dx={-8} dy={-12} anchor="end" series="lib-c3" bold size={11}>
                        {short ? 'ATC' : 'min ATC (= MC)'}
                      </Lbl>
                    ) : null}
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'MP (left); MC = w/MP (right)' },
          { series: 'lib-c2', text: 'AP (left); AVC = w/AP (right)' },
          { series: 'lib-c3', text: 'ATC = (FC + wL)/q' },
          { series: 'lib-c4', text: 'Current L; diamonds mark the minima of MC, AVC and ATC' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Output q" value={fixed(k.q, 2)} sub="trays per day" />
        <Stat label="MP" value={fixed(k.mp, 2)} />
        <Stat label="AP" value={fixed(k.ap, 2)} />
        <Stat label="MC = w/MP" value={usd(k.mc)} />
        <Stat label="AVC = w/AP" value={usd(k.avc)} />
        <Stat label="AFC = FC/q" value={usd(k.afc)} />
        <Stat label="ATC = AVC + AFC" value={usd(k.atc)} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        <p>{mpStatus(s.L)}</p>
        <p>{avcStatus(k.mc, k.avc)}</p>
        {mn.noFixedCost ? <p>No fixed cost: ATC coincides with AVC</p> : null}
        {mn.beyond ? <p>ATC minimum lies beyond the plotted range (L &gt; 5.8)</p> : null}
        {k.mc > 30 || k.avc > 30 || k.atc > 30 ? <p>Values above 30 are off the plot; the readouts show them in full.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

/** Label on the expansion path ray, near its far end inside the plane (short text in narrow planes). */
function PathLabel({ slope }: { slope: number }) {
  const { width } = usePlane()
  const x = Math.min(I82_MAX * 0.9, (I82_MAX * 0.9) / Math.max(slope, 1))
  const left = x > 8
  return (
    <PlaneTextSafe at={[x, x * slope]} offset={[left ? -6 : 8, left ? -8 : 4]} anchor={left ? 'end' : 'start'} series="lib-c4">
      {width < 440 ? 'path' : 'expansion path'}
    </PlaneTextSafe>
  )
}

function PlaneTextSafe({ at, offset, anchor, children, series }: { at: [number, number]; offset: [number, number]; anchor?: 'start' | 'middle' | 'end'; children: ReactNode; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) {
  const { sx, sy } = usePlane()
  return (
    <text x={sx(at[0]) + offset[0]} y={sy(at[1]) + offset[1]} textAnchor={anchor} fontSize={12} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: series ? `var(--${series})` : 'var(--color-ink)' }}>
      {children}
    </text>
  )
}

function I82Fig() {
  const D = I82_DEFAULT
  const [s, setS] = useState<{ a: number; w: number; r: number; q: number; LP: number }>({ ...D })
  const [bars, setBars] = useState(true)
  const o = costMin(s.a, s.w, s.r, s.q)
  const p = pointP(s.a, s.w, s.r, s.q, s.LP)
  const yShown = Math.min(I82_MAX, p.K)
  const step = (e: React.KeyboardEvent<SVGGElement>) => {
    const k = e.shiftKey ? 1 : 0.1
    const moves: Record<string, number> = { ArrowRight: k, ArrowDown: k, ArrowLeft: -k, ArrowUp: -k }
    const m = moves[e.key]
    if (m === undefined) return
    e.preventDefault()
    e.stopPropagation()
    setS((v) => ({ ...v, LP: Math.min(I82_MAX, Math.max(I82_LP_MIN, Number((v.LP + m).toFixed(6)))) }))
  }
  const maxBar = Math.max(p.mpLw, p.mpKr, 1e-12)
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Isoquant meets isocost: find the cheapest way to produce a given output."
      note="The curve is the isoquant for the chosen output; straight lines are isocost lines with slope −w/r. Drag P along the isoquant: the cost falls until P reaches the point where an isocost line just touches the isoquant, and there the output per dollar is the same for both inputs. Raising the wage steepens the isocost lines and moves the optimum toward capital."
    >
      <ControlGrid>
        <StrictSliderField name="Labor share a" label="Labor share a" value={s.a} min={0.2} max={0.8} step={0.05} onChange={(v) => setS({ ...s, a: v })} format={fmtN} />
        <StrictSliderField name="Wage w" label="Wage w" value={s.w} min={1} max={20} step={0.5} unit="dollars" onChange={(v) => setS({ ...s, w: v })} format={fmtN} />
        <StrictSliderField name="Rental rate r" label="Rental rate r" value={s.r} min={1} max={20} step={0.5} unit="dollars" onChange={(v) => setS({ ...s, r: v })} format={fmtN} />
        <StrictSliderField name="Output target qbar" label="Output target qbar (units of output)" value={Number(s.q.toFixed(2))} min={1} max={8} step={0.01} unit="" onChange={(v) => setS({ ...s, q: v })} format={(v) => String(Number(v.toFixed(4)))} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <OnOff label="show bang-for-buck bars" value={bars} onChange={setBars} />
        <ResetButton
          onClick={() => {
            setS({ ...D })
            setBars(true)
          }}
        />
      </div>
      <div className="mt-5">
        <Plane
          x={[0, I82_MAX]}
          y={[0, I82_MAX]}
          tickStep={5}
          axisLabels={['L', 'K']}
          maxHeight={460}
          label={`Isoquant of q = L^${fixed(s.a, 2)} K^${fixed(1 - s.a, 2)} for output ${fixed(s.q, 2)}, isocost lines with slope −w/r, the cost-minimizing point E = (${fixed(o.Ls, 2)}, ${fixed(o.Ks, 2)}) with minimal cost ${fixed(o.Cs, 2)}, the draggable point P = (${fixed(p.L, 2)}, ${fixed(p.K, 2)}) with cost ${fixed(p.C, 2)}, and the expansion path K = ${fixed(o.pathSlope, 3)} L.`}
        >
          <CLine p={[0, 0]} d={[1, o.pathSlope]} series="lib-c4" width={1.75} dash="2 4" />
          <CLine p={[0, p.C / s.r]} d={[s.w, -s.r]} series="lib-c3" width={1.75} dash="6 5" />
          <CLine p={[0, o.Cs / s.r]} d={[s.w, -s.r]} series="lib-c2" width={2.25} />
          <FnPlot f={(L) => isoquantK(s.q, s.a, L)} series="lib-c1" samples={500} width={2.75} />
          <SDot at={[o.Ls, o.Ks]} series="lib-c2" r={7} />
          <PathLabel slope={o.pathSlope} />
          <PlaneTextSafe at={[o.Ls, o.Ks]} offset={[10, -10]} series="lib-c2">
            E
          </PlaneTextSafe>
          <PlaneTextSafe at={[Math.max(I82_MAX * 0.04, Math.min(I82_MAX - 4, Math.max(0.5, s.q * 0.6))), Math.min(I82_MAX - 1, isoquantK(s.q, s.a, Math.max(0.5, s.q * 0.6)))]} offset={[8, -8]} series="lib-c1">
            q = qbar
          </PlaneTextSafe>
          <g onKeyDownCapture={step}>
            <DragPoint at={[p.L, yShown]} label="Point P on the isoquant (labor input)" series="lib-c4" snap={0.1} step={0.1} onChange={(pt) => setS((v) => ({ ...v, LP: Math.min(I82_MAX, Math.max(I82_LP_MIN, pt[0])) }))} />
          </g>
          <PlaneTextSafe at={[p.L, yShown]} offset={[12, 20]} series="lib-c4">
            P
          </PlaneTextSafe>
        </Plane>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Isoquant q = qbar' },
          { series: 'lib-c2', text: 'Cost-minimizing point E and the minimal isocost line' },
          { series: 'lib-c4', text: 'P: drag it along the isoquant (arrow keys move it too); expansion path (dotted)' },
          { series: 'lib-c3', text: 'Isocost line through P (dashed)' },
        ]}
      />
      {bars ? (
        <div className="mt-3 space-y-2 text-sm" role="group" aria-label="Output per dollar at P">
          {[
            { name: 'MP_L / w', v: p.mpLw, series: 'lib-c1' },
            { name: 'MP_K / r', v: p.mpKr, series: 'lib-c2' },
          ].map((b) => (
            <div key={b.name} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-ink-muted">{b.name}</span>
              <div className="h-4 min-w-0 flex-1 rounded-sm bg-line/40">
                <div className="h-4 rounded-sm" style={{ width: `${Math.max(1, (b.v / maxBar) * 100)}%`, background: `var(--${b.series})` }} />
              </div>
              <span className="w-16 shrink-0 text-right tabular-nums">{fixed(b.v, 4)}</span>
            </div>
          ))}
        </div>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="P: labor L_P" value={fixed(p.L, 2)} />
        <Stat label="P: capital K_P" value={fixed(p.K, 2)} />
        <Stat label="Cost at P" value={fixed(p.C, 2)} emphasis />
        <Stat label="|MRTS| at P" value={fixed(p.mrts, 3)} sub={`w/r = ${fixed(p.ratio, 3)}`} />
        <Stat label="MP_L / w" value={fixed(p.mpLw, 4)} />
        <Stat label="MP_K / r" value={fixed(p.mpKr, 4)} />
        <Stat label="Optimum L*" value={fixed(o.Ls, 2)} />
        <Stat label="Optimum K*" value={fixed(o.Ks, 2)} />
        <Stat label="Minimal cost C*" value={fixed(o.Cs, 2)} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        <p>{P_STATUS_TEXT[p.status]}</p>
        {p.outside ? <p>P is outside the plotted area</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

function F84Fig() {
  return (
    <Fig
      id="f8-4"
      number="8.6"
      title="The expansion path and the long-run total cost curve it generates."
      note="Left: each output's cheapest input bundle is a tangency between its isoquant and an isocost line; joining them gives the expansion path. Right: the cost of each tangency, plotted against its output, is the long-run total cost curve. With constant returns, doubling output doubles cost."
    >
      <PanelGrid>
        <Panel title="Inputs: isoquants and isocost lines (w = 5, r = 10)">
          <ChartPlot
            x={[0, 32]}
            y={[0, 16]}
            xTicks={(wd) => thin(ticks(0, 30, 5), wd, 300)}
            yTicks={ticks(0, 15, 2.5)}
            yFormat={(v) => String(v)}
            xLabel="Labor L"
            yLabel="Capital K"
            height={half}
            label="Isoquants KL = 12.5, 50 and 112.5 (q = 3.536, 7.071, 10.607), isocost lines 5L + 10K = 50, 100 and 150, tangency points E1 = (5, 2.5), E2 = (10, 5) and E3 = (15, 7.5) on the expansion path K = L/2."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={[[0, 0], [32, 16]]} c={c} series="lib-c4" width={1.75} dotted />
                    {F84_COSTS.map((C) => (
                      <Seg key={C} c={c} a={[0, C / 10]} b={[C / 5, 0]} series="lib-c3" width={1.75} />
                    ))}
                    {F84_C.map((k) => (
                      <Trace key={k} pts={sampleFn((L) => k / L, k / 16, 32, 120)} c={c} series="lib-c1" width={2.5} />
                    ))}
                  </ClipBox>
                  {F84_C.map((k) => (
                    <Lbl key={k} c={c} at={[k / 15, 15]} dx={6} dy={4} series="lib-c1" bold size={11}>
                      {short ? String(k) : `KL = ${k}`}
                    </Lbl>
                  ))}
                  {F84_COSTS.map((C) => (
                    <Lbl key={C} c={c} at={[C / 5, 0]} dx={-3} dy={-8} anchor="end" series="lib-c3" bold size={11}>
                      {`$${C}`}
                    </Lbl>
                  ))}
                  {F84_E.map((e, i) => (
                    <g key={i}>
                      <ChartMarker c={c} at={e} series="lib-c2" size={5} />
                      <Lbl c={c} at={e} dx={4} dy={-10} bold size={11}>
                        {`E${i + 1}`}
                      </Lbl>
                    </g>
                  ))}
                  <Lbl c={c} at={[32, 16]} dx={-4} dy={20} anchor="end" series="lib-c4" bold size={11}>
                    {short ? 'path' : 'expansion path K = L/2'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="Costs: long-run total cost">
          <ChartPlot
            x={[0, 12]}
            y={[0, 170]}
            xTicks={(wd) => thin(ticks(0, 12, 2), wd, 300)}
            yTicks={ticks(0, 150, 25)}
            xLabel="Output q"
            yLabel="Cost C ($)"
            height={half}
            label="Long-run total cost LRTC = 14.142 q, a straight line from the origin, with the points (3.536, 50), (7.071, 100) and (10.607, 150) matching the three tangencies E1, E2 and E3."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={[[0, 0], [12, lrtc(12)]]} c={c} series="lib-c1" width={2.75} />
                  </ClipBox>
                  {F84_Q.map((q, i) => (
                    <g key={i}>
                      <VRule c={c} x={q} y0={0} y1={F84_COSTS[i]} series="muted" dotted />
                      <ChartMarker c={c} at={[q, F84_COSTS[i]]} series="lib-c2" size={5} />
                      <Lbl c={c} at={[q, F84_COSTS[i]]} dx={-8} dy={-8} anchor="end" bold size={11}>
                        {short ? `E${i + 1}` : `E${i + 1}: $${F84_COSTS[i]}`}
                      </Lbl>
                    </g>
                  ))}
                  <Lbl c={c} at={[12, 120]} dx={-4} dy={20} anchor="end" series="lib-c1" bold size={11}>
                    {short ? 'LRTC' : `LRTC = ${fixed(F84_SLOPE, 2)} q`}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Isoquants KL = 12.5, 50, 112.5 (left); LRTC = 14.14 q (right)' },
          { series: 'lib-c3', text: 'Isocost lines 5L + 10K = 50, 100, 150' },
          { series: 'lib-c2', text: 'Tangencies E1, E2, E3 (left) and their costs against output (right)' },
          { series: 'lib-c4', text: 'Expansion path K = L/2 (dotted)' },
        ]}
      />
      <Reading items={['E1, E2, E3 mark the same three bundles in both panels: outputs q = 3.536, 7.071, 10.607 cost $50, $100, $150.']} />
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

function F85Fig() {
  const cols = ['lib-c2', 'lib-c3', 'lib-c4'] as const
  return (
    <Fig
      id="f8-5"
      number="8.7"
      title="The long-run average cost curve as the lower envelope of short-run average cost curves."
      note="The thick curve is long-run average cost when the plant can be chosen freely; the thin curves are short-run average costs for three fixed plants. Each thin curve touches the thick one only where its plant is the right size, and the hollow circles show that the cheapest point of each short-run curve is not on the long-run curve."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 36]}
        y={[0, 16]}
        xTicks={(wd) => thin(ticks(0, 36, 4), wd, 330)}
        yTicks={ticks(0, 16, 2)}
        xLabel="Output q"
        yLabel="Average cost ($)"
        height={(w) => Math.round(Math.min(420, Math.max(270, w * 0.72)))}
        label="Long-run average cost LRAC = 3 q^(1/3) (thick) and short-run average cost curves for plants Kbar = 1, 16 and 81. Tangency points T1 = (1, 3), T2 = (8, 6), T3 = (27, 9), where each plant is optimal. Short-run minima M1 = (0.707, 2.828), M2 = (5.657, 5.657), M3 = (19.092, 8.485) lie above the LRAC curve, with dotted vertical gaps to it."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <ClipBox c={c}>
                {F85_PLANTS.map((p, i) => (
                  <Trace key={p.K} pts={sampleFn((q) => srac(q, p.K), p.q0, p.q1, 140)} c={c} series={cols[i]} width={1.75} />
                ))}
                <Trace pts={sampleFn(lrac, 0.01, 36, 200)} c={c} series="lib-c1" width={3.5} />
              </ClipBox>
              {F85_PLANTS.map((p, i) => {
                const qm = srMinQ(p.K)
                const qt = tangencyQ(p.K)
                return (
                  <g key={p.K}>
                    <VRule c={c} x={qm} y0={lrac(qm)} y1={srac(qm, p.K)} series="muted" dotted />
                    <ChartMarker c={c} at={[qt, lrac(qt)]} series="lib-c1" size={5} />
                    <ChartMarker c={c} at={[qm, srac(qm, p.K)]} shape="ring" series={cols[i]} size={5.5} />
                    <Lbl c={c} at={[qt, lrac(qt)]} dx={i === 2 ? -8 : 8} dy={i === 2 ? 16 : 16} anchor={i === 2 ? 'end' : 'start'} bold size={11}>
                      {`T${i + 1}`}
                    </Lbl>
                    <Lbl c={c} at={[qm, srac(qm, p.K)]} dx={-8} dy={-8} anchor="end" series={cols[i]} bold size={11}>
                      {`M${i + 1}`}
                    </Lbl>
                  </g>
                )
              })}
              <Lbl c={c} at={[36, lrac(36)]} dx={-4} dy={18} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'LRAC' : 'LRAC = 3 q^(1/3)'}
              </Lbl>
              <Lbl c={c} at={[2.6, srac(2.6, 1)]} dx={8} dy={-6} series="lib-c2" bold size={11}>
                {short ? 'K=1' : 'SRAC, Kbar = 1'}
              </Lbl>
              <Lbl c={c} at={[11, srac(11, 16)]} dx={8} dy={-8} series="lib-c3" bold size={11}>
                {short ? 'K=16' : 'Kbar = 16'}
              </Lbl>
              <Lbl c={c} at={[32, srac(32, 81)]} dx={-2} dy={-10} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'K=81' : 'Kbar = 81'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'LRAC = 3 q^(1/3) (thick); filled dots T1, T2, T3: plant optimal here (q = 1, 8, 27)' },
          { series: 'lib-c2', text: 'SRAC for plant Kbar = 1' },
          { series: 'lib-c3', text: 'SRAC for plant Kbar = 16' },
          { series: 'lib-c4', text: 'SRAC for plant Kbar = 81' },
        ]}
      />
      <Reading
        items={[
          'Hollow circles M1, M2, M3 are the SRAC minima: (0.707, 2.828), (5.657, 5.657), (19.092, 8.485). Each has a short dotted vertical line down to the LRAC curve, which is lower there: 2.673, 5.345, 8.018.',
          'Because LRAC is rising, each minimum lies to the left of the tangency point of its plant.',
        ]}
      />
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-1':
      return <I81Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-4':
      return <F84Fig />
    case 'f8-5':
      return <F85Fig />
    default:
      return null
  }
}
