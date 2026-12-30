import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { ClipBox, Diamond, Dot, EqualWrap, Fig, HRule, HistBars, Key, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, Reading, Seg, TextNumberField, Trace, VRule, countBars, equalHeight, equalMaxWidth, fixed, narrow, snum, thin, ticks, useReleaseHold } from './shared'
import { interval95 } from './math-ch09'
import { quantile } from './linalg'
import {
  F123_PI_Z,
  F124_ROWS,
  F125,
  I121_DEFAULT,
  I121_SEED,
  WORKERS,
  coveragePct,
  f121,
  f122,
  f125Ellipse,
  firstStageVerdict,
  labExact,
  labHistograms,
  lineTest,
  normalPdf,
  shortcutRatio,
  simulateLab,
  spreadOffsets,
  summary,
  type LabParams,
} from './math-ch12'

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-4':
      return <F124Fig />
    case 'f12-5':
      return <F125Fig />
    default:
      return null
  }
}

/* ───────── f12-1 ───────── */

function F121Fig() {
  const f = useMemo(() => f121(), [])
  const offA = useMemo(() => spreadOffsets(WORKERS.map((w) => `${w.z}|${w.s}`), 0.06), [])
  const offB = useMemo(() => spreadOffsets(WORKERS.map((w) => `${w.z}|${w.y}`), 0.06), [])
  const hat = (w: (typeof WORKERS)[number]) => (w.z === 0 ? 12 : 13)
  return (
    <Fig
      id="f12-1"
      number="12.1"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="Two-stage least squares by hand: the first stage keeps only the part of schooling the instrument explains, and the second stage fits a line through the two group means."
      note="Left: each worker's schooling against the instrument; the line through the two group means is the first stage, and its two points are the fitted values. Right: log wages against fitted schooling; the variation in schooling within each group has been discarded, and the line through the two column means has the 2SLS slope 0.15, the same as the Wald estimate."
    >
      <PanelGrid>
        <Panel title="A. First stage">
          <ChartPlot
            x={[-0.4, 1.4]}
            y={[10.5, 14.5]}
            xTicks={[0, 1]}
            xFormat={(v) => fixed(v, 0)}
            yTicks={ticks(11, 14, 1)}
            yFormat={(v) => fixed(v, 0)}
            xLabel="Instrument z (grew up near a college)"
            yLabel="Years of schooling S"
            height={(w) => Math.round(Math.min(400, Math.max(320, w * 0.9)))}
            label="First stage: years of schooling against the instrument for ten workers. The line from (0, 12) to (1, 13) has slope π̂ = 1; its end points, the fitted values Ŝ = 12 and Ŝ = 13, are the group means."
          >
            {(c) => (
              <g>
                <Trace pts={[[0, 12], [1, 13]]} c={c} series="lib-c3" width={2.75} />
                {WORKERS.map((w, i) => (
                  <Dot key={i} c={c} at={[w.z + offA[i], w.s]} r={4.5} series={w.z === 0 ? 'lib-c1' : 'lib-c2'} />
                ))}
                <Diamond c={c} at={[0, f.mS0]} hollow series="lib-c4" r={9} />
                <Diamond c={c} at={[1, f.mS1]} hollow series="lib-c4" r={9} />
                <Lbl c={c} at={[0, f.mS0]} dx={15} dy={20} size={11} bold>
                  Ŝ = 12
                </Lbl>
                <Lbl c={c} at={[1, f.mS1]} dx={-15} dy={-12} anchor="end" size={11} bold>
                  Ŝ = 13
                </Lbl>
                <Lbl c={c} at={[0.5, 12.5]} dx={10} dy={-4} size={11} series="lib-c3" bold>
                  slope π̂ = 1
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="B. Second stage" footer={<>OLS on actual schooling: slope {fixed(f.olsSlope, 3)}</>}>
          <ChartPlot
            x={[11.5, 13.5]}
            y={[2.25, 2.75]}
            xTicks={[11.5, 12, 12.5, 13, 13.5]}
            xFormat={(v) => fixed(v, 1)}
            yTicks={ticks(2.25, 2.75, 0.05)}
            yFormat={(v) => fixed(v, 2)}
            xLabel="Fitted schooling Ŝ"
            yLabel="Log wage y"
            height={(w) => Math.round(Math.min(400, Math.max(320, w * 0.9)))}
            label={`Second stage: log wage against fitted schooling, in two columns at 12 and 13. Column means (12, ${fixed(f.mY0, 2)}) and (13, ${fixed(f.mY1, 2)}); the line through them, y = ${fixed(f.intercept, 2)} + ${fixed(f.slope, 2)} Ŝ, has slope ${fixed(f.slope, 2)} = (2.57 − 2.42)/(13 − 12).`}
          >
            {(c) => (
              <g>
                <Trace pts={[[11.5, f.intercept + f.slope * 11.5], [13.5, f.intercept + f.slope * 13.5]]} c={c} series="lib-c3" width={2.75} />
                {WORKERS.map((w, i) => (
                  <Dot key={i} c={c} at={[hat(w) + offB[i], w.y]} r={4.5} series={w.z === 0 ? 'lib-c1' : 'lib-c2'} />
                ))}
                <Diamond c={c} at={[12, f.mY0]} series="lib-c4" r={8} />
                <Diamond c={c} at={[13, f.mY1]} series="lib-c4" r={8} />
                <Lbl c={c} at={[11.5, f.intercept + f.slope * 11.5]} dx={6} dy={-10} size={11} series="lib-c3" bold>
                  slope 0.15
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'z = 0 (grew up far from a college)' },
          { series: 'lib-c2', text: 'z = 1 (grew up near a college)' },
          { series: 'lib-c3', text: 'first-stage line and second-stage line' },
          { series: 'lib-c4', text: 'diamonds: fitted values (A) and column means (B)' },
        ]}
      />
      <Reading items={['Slope of the second-stage line: 0.15 = (2.57 − 2.42)/(13 − 12). Overlapping points are offset sideways by 0.06 so that each worker stays visible.']} />
    </Fig>
  )
}

/* ───────── f12-2 ───────── */

function F122Fig() {
  const f = useMemo(() => f121(), [])
  const r = useMemo(() => f122(), [])
  const offA = useMemo(() => spreadOffsets(WORKERS.map((w) => `${w.s}|${w.y}`), 0.1), [])
  const offB = useMemo(() => spreadOffsets(WORKERS.map((w) => `${r.sHat(w)}|${w.y}`), 0.1), [r])
  const lineAt = (s: number) => f.intercept + f.slope * s
  const panels = [
    { title: 'A. Structural residuals (correct)', off: offA, xOf: (w: (typeof WORKERS)[number]) => w.s, dashed: false, ssr: r.ssrStructural, se: r.seStructural },
    { title: 'B. Second-stage residuals (manual)', off: offB, xOf: (w: (typeof WORKERS)[number]) => r.sHat(w), dashed: true, ssr: r.ssrManual, se: r.seManual },
  ]
  return (
    <Fig
      id="f12-2"
      number="12.2"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="Same line, different residuals: structural residuals use actual schooling, second-stage residuals use fitted schooling."
      note="Both panels show the same 2SLS line. Moving each worker from actual to fitted schooling changes the vertical distance to the line; the manual second stage uses the right-hand distances, whose sum of squares (0.076) is nearly five times the correct one (0.016)."
    >
      <PanelGrid>
        {panels.map((pn, pi) => (
          <Panel
            key={pn.title}
            title={pn.title}
            footer={
              <>
                sum of squared residuals = {fixed(pn.ssr, 3)}, SE = {fixed(pn.se, 4)}
              </>
            }
          >
            <ChartPlot
              x={[10.5, 14.5]}
              y={[2.15, 2.8]}
              xTicks={ticks(11, 14, 1)}
              xFormat={(v) => fixed(v, 0)}
              yTicks={ticks(2.15, 2.8, 0.05)}
              yFormat={(v) => fixed(v, 2)}
              xLabel={pi === 0 ? 'Actual schooling S' : 'Fitted schooling Ŝ'}
              yLabel="Log wage y"
              height={(w) => Math.round(Math.min(420, Math.max(330, w * 0.95)))}
              label={`${pn.title}. The 2SLS line y = 0.62 + 0.15 s with the ten workers' vertical distances to it. Sum of squared residuals ${fixed(pn.ssr, 3)}, standard error ${fixed(pn.se, 4)}. Worker 1 (S = 11, y = 2.30) ${pi === 0 ? 'has residual +0.03' : 'is moved to Ŝ = 12 and has residual −0.12'}.`}
            >
              {(c) => {
                const wide = !narrow(c, 400)
                return (
                  <g>
                    <ClipBox c={c}>
                      <Trace pts={[[10.5, lineAt(10.5)], [14.5, lineAt(14.5)]]} c={c} series="lib-c3" width={2.75} />
                    </ClipBox>
                    {WORKERS.map((w, i) => {
                      const x = pn.xOf(w) + pn.off[i]
                      return <Seg key={`s${i}`} c={c} a={[x, w.y]} b={[x, lineAt(pn.xOf(w))]} series="lib-c4" width={2.25} dashed={pn.dashed} />
                    })}
                    {WORKERS.map((w, i) => (
                      <Dot key={i} c={c} at={[pn.xOf(w) + pn.off[i], w.y]} r={4.5} series={w.z === 0 ? 'lib-c1' : 'lib-c2'} />
                    ))}
                    <circle cx={c.sx(pn.xOf(WORKERS[0]))} cy={c.sy(WORKERS[0].y)} r={9} className="fill-none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
                    {pi === 0 ? (
                      <Lbl c={c} at={[11, 2.3]} dx={4} dy={24} size={11} bold>
                        residual +0.03
                      </Lbl>
                    ) : (
                      <Lbl c={c} at={[12, 2.3]} dx={0} dy={26} anchor="middle" size={11} bold>
                        {wide ? 'moved to Ŝ = 12: residual −0.12' : 'worker 1: −0.12'}
                      </Lbl>
                    )}
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
        ))}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'z = 0' },
          { series: 'lib-c2', text: 'z = 1' },
          { series: 'lib-c3', text: '2SLS line y = 0.62 + 0.15 s' },
          { series: 'lib-c4', text: 'residual segments (solid in A, dashed in B)' },
        ]}
      />
      <Reading items={['The ringed point is worker 1 (S = 11, y = 2.30). In B every z = 0 worker is moved to Ŝ = 12 and every z = 1 worker to Ŝ = 13. Duplicated points are offset sideways by 0.05.']} />
    </Fig>
  )
}

/* ───────── f12-3 ───────── */

const R_MIN = -0.9
const R_MAX = 0.9
const CURVES = [
  { piX: 0, series: 'lib-c1' as const },
  { piX: 0.5, series: 'lib-c2' as const },
  { piX: 1, series: 'lib-c3' as const },
]

function curvePieces(piX: number): [number, number][][] {
  const out: [number, number][][] = []
  let cur: [number, number][] = []
  for (let k = 0; k <= 720; k++) {
    const r = Number((R_MIN + (k * (R_MAX - R_MIN)) / 720).toFixed(6))
    const v = shortcutRatio(r, piX)
    if (v === null) {
      if (cur.length > 0) out.push(cur)
      cur = []
    } else if (cur.length > 0 && Math.sign(v) !== Math.sign(cur[cur.length - 1][1]) && Math.abs(v) > 20 && Math.abs(cur[cur.length - 1][1]) > 20) {
      // jump across the asymptote between grid points: start a new piece so no segment crosses it
      out.push(cur)
      cur = [[r, v]]
    } else cur.push([r, v])
  }
  if (cur.length > 0) out.push(cur)
  return out
}

function F123Fig() {
  const curves = useMemo(() => CURVES.map((cv) => ({ ...cv, pieces: curvePieces(cv.piX) })), [])
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="How wrong is the shortcut? The probability limit of 2SLS with the covariate left out of the first stage, relative to the truth."
      note="The vertical axis is the large-sample value of the shortcut estimator divided by the true effect, for a first stage S = 0.5 z + πx x + η. The curve is flat at 1 only when the covariate does not move the endogenous variable; otherwise the error grows with the correlation between covariate and instrument and can flip the sign of the estimate."
    >
      <ChartPlot
        x={[R_MIN, R_MAX]}
        y={[-2, 3]}
        xTicks={(w) => thin(ticks(-0.9, 0.9, 0.3), w, 300)}
        xFormat={(v) => snum(v, 1)}
        yTicks={ticks(-2, 3, 0.5)}
        yFormat={(v) => snum(v, 1)}
        xLabel="Correlation between covariate x and instrument z"
        yLabel="plim of shortcut / true effect"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.8)))}
        label={`Ratio of the shortcut's probability limit to the true effect against the correlation r between covariate and instrument, for first-stage covariate effects 0, 0.5 and 1 (instrument effect ${F123_PI_Z}). The curve for 0 is flat at 1. The curve for 0.5 is 1/(1 + r), from 2 at r = −0.5 to 0.53 at r = 0.9. The curve for 1 is 0.5/(0.5 + r), with a vertical asymptote at r = −0.5 where the simple first stage has zero slope; it equals 0.5 at r = 0.5, the defaults of the next interactive.`}
      >
        {(c) => {
          const short = narrow(c, 450)
          return (
            <g>
              <HRule c={c} y={1} series="muted" />
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <Lbl c={c} at={[R_MAX, 1]} dx={-4} dy={-6} anchor="end" size={11} bold>
                no error
              </Lbl>
              <VRule c={c} x={-0.5} series="muted" />
              <Lbl c={c} at={[-0.5, 3]} dx={6} dy={14} size={11}>
                {short ? 'r = −0.5' : 'no shortcut value at r = −0.5'}
              </Lbl>
              <ClipBox c={c}>
                {curves.map((cv) => cv.pieces.map((pc, i) => <Trace key={`${cv.piX}-${i}`} pts={pc} c={c} series={cv.series} width={2.5} />))}
              </ClipBox>
              <Dot c={c} at={[0.5, 0.5]} r={5.5} series="lib-ink" hollow />
              <Lbl c={c} at={[0.5, 0.5]} dx={-9} dy={-10} anchor="end" size={11} bold>
                {short ? 'i12-1 defaults' : 'i12-1 defaults: half the truth'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'πx = 0' },
          { series: 'lib-c2', text: 'πx = 0.5' },
          { series: 'lib-c3', text: 'πx = 1' },
          { series: 'lib-ink', text: 'covariate effect on S: πx = 0, 0.5, 1' },
        ]}
      />
      <Reading
        items={[
          'Thin dashed grey vertical line at r = −0.5: the simple first stage has zero slope there, so the shortcut has no value; the πx = 1 curve is drawn in two pieces, one on each side of it, and is clipped to the plotted range.',
          'Open circle at (0.5, 0.5) on the πx = 1 curve: the defaults of interactive i12-1, where the shortcut converges to half the truth. The dashed horizontal line at 1 is "no error"; the solid line at 0 marks a sign flip.',
        ]}
      />
    </Fig>
  )
}

/* ───────── i12-1 ───────── */

type Live121 = { params: LabParams; seed: number }
const LIVE121: Live121 = { params: I121_DEFAULT, seed: I121_SEED }
const PRESETS121: { label: string; patch: Partial<LabParams> }[] = [
  { label: 'Defaults', patch: {} },
  { label: 'Uncorrelated covariate', patch: { r: 0 } },
  { label: 'Weak instrument', patch: { piZ: 0.05 } },
  { label: 'No endogeneity', patch: { c: 0 } },
]
type EstKey = 'ols' | 'tsls' | 'shortcut' | 'naive'
const EST: { key: EstKey; label: string; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }[] = [
  { key: 'ols', label: 'OLS', series: 'lib-c1' },
  { key: 'tsls', label: '2SLS (correct)', series: 'lib-c2' },
  { key: 'shortcut', label: 'Shortcut (covariate left out of the first stage)', series: 'lib-c3' },
  { key: 'naive', label: 'Naive IV (ignores the covariate)', series: 'lib-c4' },
]
const orMsg = (v: number | null, msg: string, digits = 4): string => (v === null ? msg : fixed(v, digits))

function I121Fig() {
  const [live, setLive] = useState<Live121>(LIVE121)
  const [seedText, setSeedText] = useState(String(I121_SEED))
  const [show, setShow] = useState<Record<EstKey | 'theory', boolean>>({ ols: true, tsls: true, shortcut: true, naive: true, theory: true })
  const { held, settled, handlers } = useReleaseHold(live)
  const p = live.params
  const setP = (patch: Partial<LabParams>) => setLive((cur) => ({ ...cur, params: { ...cur.params, ...patch } }))
  const setSeed = (seed: number) => {
    setSeedText(String(seed))
    setLive((cur) => ({ ...cur, seed }))
  }
  const exact = labExact(p)
  const verdict = firstStageVerdict(exact.mu2)
  const sim = useMemo(() => simulateLab(held.params, held.seed), [held])
  const hp = held.params
  const heldExact = useMemo(() => labExact(hp), [hp])
  const valid = sim.tsls.length
  const win = useMemo((): [number, number] | null => {
    const pooled = [...sim.ols, ...sim.tsls, ...sim.shortcut, ...sim.naive]
    if (pooled.length === 0) return null
    const lo = quantile(pooled, 0.01)
    const hi = quantile(pooled, 0.99)
    const span = hi - lo
    if (!(span > 1e-9)) return [lo - 0.05, hi + 0.05]
    return [lo - 0.1 * span, hi + 0.1 * span]
  }, [sim])
  const hist = useMemo(() => (win ? labHistograms(sim, win[0], win[1]) : null), [sim, win])
  const stats = useMemo(() => ({ ols: summary(sim.ols), tsls: summary(sim.tsls), shortcut: summary(sim.shortcut), naive: summary(sim.naive), seC: summary(sim.seCorrect), seM: summary(sim.seManual) }), [sim])
  const maxCount = hist ? Math.max(1, ...EST.filter((e) => show[e.key]).flatMap((e) => hist.hists[e.key].counts)) : 1
  const binW = win ? (win[1] - win[0]) / 40 : 1
  const theory = hp.piZ !== 0 && heldExact.asymptoticSe !== null && show.theory && win !== null
  const theoryPeak = theory ? valid * binW * normalPdf(hp.rho, hp.rho, heldExact.asymptoticSe as number) : 0
  const top = Math.max(maxCount, theoryPeak) * 1.12
  const topTick = Math.ceil(top)
  const tickStep = Math.max(1, Math.ceil(topTick / 5))
  const outside = hist ? EST.reduce((s, e) => s + hist.hists[e.key].outside, 0) : 0
  const seedValid = /^\s*-?\d+\s*$/.test(seedText)
  const covC = coveragePct(sim.coverCorrect, valid)
  const covM = coveragePct(sim.coverManual, valid)
  const tooFew = valid < 100
  const noFirstStage = p.piZ === 0
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="2SLS laboratory: sampling distributions of OLS, correct 2SLS, the first-stage shortcut, and IV that ignores the covariate, with manual and correct standard errors."
      note="Each histogram shows the estimates from many simulated samples of the same population. The true effect is the black line; dashed lines are the values each estimator converges to. Change the correlation between covariate and instrument, or the strength of the instrument, and compare both the centres of the histograms and the coverage of the manual and correct confidence intervals."
    >
      <div {...handlers}>
        <ControlGrid max={3}>
          <StrictSliderField name="ρ" label="ρ (true effect of S)" value={p.rho} min={-0.5} max={0.5} step={0.01} onChange={(v) => setP({ rho: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="γ" label="γ (effect of covariate x on y)" value={p.gamma} min={-1} max={1} step={0.05} onChange={(v) => setP({ gamma: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="πz" label="πz (instrument strength)" value={p.piZ} min={0} max={2} step={0.01} onChange={(v) => setP({ piZ: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="πx" label="πx (covariate effect on S)" value={p.piX} min={-2} max={2} step={0.05} onChange={(v) => setP({ piX: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="r" label="r (corr(x, z))" value={p.r} min={-0.95} max={0.95} step={0.05} onChange={(v) => setP({ r: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="σu" label="σu (SD of structural error)" value={p.sigmaU} min={0.05} max={2} step={0.05} onChange={(v) => setP({ sigmaU: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="ση" label="ση (SD of first-stage error)" value={p.sigmaEta} min={0.1} max={4} step={0.1} onChange={(v) => setP({ sigmaEta: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="c" label="c (corr(u, η))" value={p.c} min={-0.95} max={0.95} step={0.05} onChange={(v) => setP({ c: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="n" label="n (sample size)" value={p.n} min={50} max={5000} step={50} onChange={(v) => setP({ n: v })} format={(v) => String(v)} />
          <StrictSliderField name="R" label="R (replications)" value={p.R} min={100} max={2000} step={100} onChange={(v) => setP({ R: v })} format={(v) => String(v)} />
        </ControlGrid>
      </div>
      <div className="mt-4 grid max-w-xs gap-2">
        <TextNumberField
          label="Seed (integer)"
          text={seedText}
          onText={(t) => {
            setSeedText(t)
            if (/^\s*-?\d+\s*$/.test(t)) setLive((cur) => ({ ...cur, seed: Number(t) }))
          }}
          error={seedValid ? null : 'Enter a whole number for the seed'}
        />
      </div>
      <ButtonRow label="Run and presets">
        <ActionButton onClick={() => setSeed(live.seed + 1)}>Run</ActionButton>
        {PRESETS121.map((pr) => (
          <ActionButton key={pr.label} onClick={() => setLive((cur) => ({ ...cur, params: { ...I121_DEFAULT, ...pr.patch } }))}>
            {pr.label}
          </ActionButton>
        ))}
        <ResetButton
          onClick={() => {
            setLive(LIVE121)
            setSeedText(String(I121_SEED))
          }}
        />
      </ButtonRow>
      <div className="mt-4 grid gap-2">
        {EST.map((e) => (
          <OnOff key={e.key} label={`Show ${e.label}`} value={show[e.key]} onChange={(v) => setShow((s) => ({ ...s, [e.key]: v }))} />
        ))}
        <OnOff label="Show theory (normal curve for 2SLS)" value={show.theory} onChange={(v) => setShow((s) => ({ ...s, theory: v }))} />
      </div>
      <div className="mt-6">
        {win && hist ? (
          <ChartPlot
            x={win}
            y={[0, top]}
            xTicks={(w) => thin(niceTickList(win[0], win[1], 7), w, 380)}
            xFormat={(v) => fixed(Number(v.toPrecision(3)), 2)}
            yTicks={ticks(0, topTick, tickStep).filter((v) => v <= top)}
            yFormat={(v) => fixed(v, 0)}
            xLabel="Estimated effect of S"
            yLabel="Number of samples"
            height={(w) => Math.round(Math.min(440, Math.max(310, w * 0.7)))}
            label={`Histograms of ${valid} replications of OLS (mean ${fixed(stats.ols?.mean ?? NaN, 4)}), 2SLS (mean ${fixed(stats.tsls?.mean ?? NaN, 4)}), the shortcut (mean ${fixed(stats.shortcut?.mean ?? NaN, 4)}) and naive IV (mean ${fixed(stats.naive?.mean ?? NaN, 4)}). The true effect is ${fixed(hp.rho, 2)}.${noFirstStage ? ' There is no true first stage.' : ''}`}
          >
            {(c) => (
              <g>
                {EST.map((e) => (show[e.key] ? <HistBars key={e.key} c={c} bars={countBars(hist.hists[e.key].counts, win[0], win[1])} series={e.series} opacity={0.45} gap={0.4} /> : null))}
                {theory ? <TheoryCurve c={c} win={win} mean={hp.rho} sd={heldExact.asymptoticSe as number} scale={valid * binW} /> : null}
                <ClipBox c={c}>
                  <VRule c={c} x={hp.rho} series="lib-ink" dashed={false} width={2.25} />
                  {show.ols ? <VRule c={c} x={heldExact.plimOls} series="lib-c1" width={2} /> : null}
                  {show.tsls && !noFirstStage ? <VRule c={c} x={heldExact.plim2sls} series="lib-c2" width={2} /> : null}
                  {show.shortcut && heldExact.plimShortcut !== null ? <VRule c={c} x={heldExact.plimShortcut} series="lib-c3" width={2} /> : null}
                  {show.naive && heldExact.plimNaiveIv !== null ? <VRule c={c} x={heldExact.plimNaiveIv} series="lib-c4" width={2} /> : null}
                </ClipBox>
                {hp.rho >= win[0] && hp.rho <= win[1] ? (
                  <Lbl c={c} at={[hp.rho, top]} dx={hp.rho > (win[0] + win[1]) / 2 ? -5 : 5} dy={14} anchor={hp.rho > (win[0] + win[1]) / 2 ? 'end' : 'start'} size={11} bold>
                    true ρ
                  </Lbl>
                ) : null}
                {noFirstStage ? (
                  <HaloText x={c.box.r - 4} y={c.box.t + 30} anchor="end" size={11} bold>
                    no true first stage
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        ) : (
          <p className="text-sm text-accent">No valid replications: every sample was singular.</p>
        )}
        <Key
          items={[
            ...EST.map((e) => ({ series: e.series, text: `${e.label} (dashed line: its exact plim)` })),
            { series: 'lib-ink', text: 'true ρ (solid black line); smooth black-edged curve: theory for 2SLS' },
          ]}
        />
      </div>
      <Lines>
        <p className={verdict === 'weak' ? 'text-accent' : ''}>{verdict === 'strong' ? 'Strong first stage' : verdict === 'moderate' ? 'Moderate first stage' : 'Weak first stage: expect bias towards OLS and poor coverage'} (μ² = {fixed(exact.mu2, 3)}; expected first-stage F is about {fixed(1 + exact.mu2, 1)})</p>
        {noFirstStage ? <p className="text-accent">Instrument has no effect: 2SLS not identified</p> : null}
        {exact.zeroSimpleSlope ? <p className="text-accent">Simple first stage has zero slope: shortcut and naive IV undefined</p> : null}
        {sim.dropped > 0 ? <p className="text-ink-muted">{sim.dropped} replications dropped (singular)</p> : null}
        {outside > 0 ? <p className="text-ink-muted">outside range: {outside} estimates (counted, not drawn)</p> : null}
        {tooFew && valid > 0 ? <p className="text-ink-muted">Too few valid replications for coverage ({valid} of {hp.R}).</p> : null}
        {settled ? null : <p className="text-ink-muted">The simulation runs when you release the slider (or press Run).</p>}
      </Lines>
      <p className="label-mono mt-4 text-ink-muted">Exact (population) values</p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="plim OLS" value={fixed(exact.plimOls, 4)} />
        <Stat label="plim 2SLS" value={noFirstStage ? 'not identified' : fixed(exact.plim2sls, 4)} />
        <Stat label="plim shortcut" value={orMsg(exact.plimShortcut, 'undefined')} />
        <Stat label="plim naive IV" value={orMsg(exact.plimNaiveIv, 'undefined')} />
        <Stat label="Asymptotic SE of 2SLS" value={orMsg(exact.asymptoticSe, 'not identified')} />
        <Stat label="plim manual SE" value={orMsg(exact.plimManualSe, 'not identified')} sub={exact.plimManualSe === null ? undefined : `ratio to correct SE ${fixed(exact.manualRatio, 4)}`} />
        <Stat label="Concentration μ²" value={fixed(exact.mu2, 3)} />
      </StatGrid>
      <p className="label-mono mt-4 text-ink-muted">
        Simulated ({valid} valid of {hp.R} replications, seed {held.seed})
      </p>
      <StatGrid cols={4} className="mt-2">
        {EST.flatMap((e) => [
          <Stat key={`${e.key}m`} label={`${e.label.split(' (')[0]} mean`} value={orMsg(stats[e.key]?.mean ?? null, '—')} />,
          <Stat key={`${e.key}s`} label={`${e.label.split(' (')[0]} std. dev.`} value={orMsg(stats[e.key]?.sd ?? null, '—')} />,
        ])}
        <Stat label="Average correct SE (2SLS)" value={orMsg(stats.seC?.mean ?? null, '—')} />
        <Stat label="Average manual SE (2SLS)" value={orMsg(stats.seM?.mean ?? null, '—')} />
        <Stat label="Coverage, correct SE" value={covC === null ? 'too few replications' : `${fixed(covC, 1)}%`} />
        <Stat label="Coverage, manual SE" value={covM === null ? 'too few replications' : `${fixed(covM, 1)}%`} />
      </StatGrid>
    </Fig>
  )
}

/** About `count` round tick values covering [lo, hi] (steps 1, 2, 5 × 10^k). */
function niceTickList(lo: number, hi: number, count: number): number[] {
  const raw = (hi - lo) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw
  const out: number[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toPrecision(10)))
  return out
}

function TheoryCurve({ c, win, mean, sd, scale }: { c: ChartCtx; win: [number, number]; mean: number; sd: number; scale: number }) {
  const pts = Array.from({ length: 241 }, (_, i) => {
    const x = win[0] + ((win[1] - win[0]) * i) / 240
    return [x, scale * normalPdf(x, mean, sd)] as [number, number]
  })
  return (
    <ClipBox c={c}>
      <Trace pts={pts} c={c} series="lib-ink" width={3.5} opacity={0.25} />
      <Trace pts={pts} c={c} series="lib-c2" width={2} />
    </ClipBox>
  )
}

/* ───────── f12-4 ───────── */

function F124Fig() {
  const rows = F124_ROWS.map((r, i) => ({ ...r, y: 2.5 - i * 0.95, ...(() => { const [lo, hi] = interval95(r.est, r.se); return { lo, hi } })(), series: (['lib-c1', 'lib-c3', 'lib-c2'] as const)[i] }))
  const ols = rows[0]
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="Card's estimates of the return to schooling: OLS, 2SLS with the manual standard error, and 2SLS with the correct standard error."
      note="Each bar is a 95 percent confidence interval from the Card printouts in the 14.32 recitation notes. The two 2SLS rows have the same estimate; only the standard error differs, and only the bottom row computes residuals with actual education."
    >
      <ChartPlot
        x={[0, 0.26]}
        y={[0, 3.1]}
        xTicks={(w) => thin(ticks(0, 0.26, 0.02), w, 520)}
        xFormat={(v) => fixed(v, 2)}
        yTicks={[]}
        xLabel="Return to a year of schooling (log points)"
        height={(w) => Math.round(Math.min(420, Math.max(330, w * 0.7)))}
        label={`Three 95 percent confidence intervals for the return to a year of schooling. ${rows.map((r) => `${r.label}: estimate ${fixed(r.est, 3)}, standard error ${fixed(r.se, 4)}, interval ${fixed(r.lo, 3)} to ${fixed(r.hi, 3)}`).join('; ')}.`}
      >
        {(c) => {
          const compact = narrow(c, 470)
          return (
            <g>
              <RectArea c={c} x0={ols.lo} x1={ols.hi} y0={0} y1={3.1} series="lib-c1" opacity={0.14} />
              {rows.map((r) => (
                <g key={r.key}>
                  <Seg c={c} a={[r.lo, r.y]} b={[r.hi, r.y]} series={r.series} width={4} dashed={r.key === 'manual'} />
                  <Seg c={c} a={[r.lo, r.y - 0.12]} b={[r.lo, r.y + 0.12]} series={r.series} width={3} />
                  <Seg c={c} a={[r.hi, r.y - 0.12]} b={[r.hi, r.y + 0.12]} series={r.series} width={3} />
                  <Dot c={c} at={[r.est, r.y]} r={6.5} series={r.series} />
                  <HaloText x={c.box.l + 4} y={c.sy(r.y) - 40} size={12} bold>
                    {compact && r.key !== 'ols' ? r.label.replace(', manual SE (wrong)', ', manual').replace(', SYSLIN SE (correct)', ', correct') : r.label}
                  </HaloText>
                  {compact ? (
                    <HaloText x={c.box.l + 4} y={c.sy(r.y) - 24} size={11}>
                      {fixed(r.lo, 3)} to {fixed(r.hi, 3)}, SE {fixed(r.se, 4)}
                    </HaloText>
                  ) : (
                    <g>
                      <HaloText x={c.sx(r.lo) - 6} y={c.sy(r.y) + 4} anchor="end" size={11}>
                        {fixed(r.lo, 3)}
                      </HaloText>
                      <HaloText x={c.sx(r.hi) + 6} y={c.sy(r.y) + 4} size={11}>
                        {fixed(r.hi, 3)}
                      </HaloText>
                      <HaloText x={c.sx(r.est)} y={c.sy(r.y) - 14} anchor="middle" size={11} series={r.series}>
                        SE {fixed(r.se, 4)}
                      </HaloText>
                    </g>
                  )}
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'OLS 0.052 (shaded band: OLS interval extended through all rows)' },
          { series: 'lib-c3', text: '2SLS, manual SE (wrong) — dashed bar' },
          { series: 'lib-c2', text: '2SLS, SYSLIN SE (correct)' },
        ]}
      />
      <Reading items={[`Estimates (SE): OLS ${fixed(rows[0].est, 5)} (${fixed(rows[0].se, 5)}); 2SLS manual ${fixed(rows[1].est, 5)} (${fixed(rows[1].se, 5)}); 2SLS SYSLIN ${fixed(rows[2].est, 6)} (${fixed(rows[2].se, 6)}). The manual interval is about ${fixed((1 - rows[1].se / rows[2].se) * 100, 0)} percent too narrow.`]} />
    </Fig>
  )
}

/* ───────── f12-5 ───────── */

function F125Fig() {
  const corr = useMemo(() => f125Ellipse(F125.V), [])
  const indep = useMemo(() => f125Ellipse(F125.V0), [])
  const a = useMemo(() => lineTest(F125.theta, F125.V), [])
  const b = useMemo(() => lineTest(F125.theta, F125.V0), [])
  const [ex, ey] = F125.theta
  return (
    <Fig
      id="f12-5"
      number="12.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Why correlation between two elasticity estimates matters for testing whether they are equal."
      note="The ellipses contain the points within 1.96 standard errors of the estimates, measured with (solid) or without (dashed) the correlation between the two estimates. A hypothesis that is a straight line is rejected at 5 percent exactly when the line misses the ellipse: it misses the solid ellipse and crosses the dashed one."
    >
      <EqualWrap maxWidth={equalMaxWidth(2.2, 1.6, 420, 76)}>
        <ChartPlot
          x={[-3, -0.8]}
          y={[-2, -0.4]}
          xTicks={(w) => thin(ticks(-3, -0.8, 0.2), w, 420)}
          xFormat={(v) => fixed(v, 1)}
          yTicks={ticks(-2, -0.4, 0.2)}
          yFormat={(v) => fixed(v, 1)}
          xLabel="Asian elasticity e_A"
          yLabel="White elasticity e_W"
          height={equalHeight(2.2, 1.6, 76, 60)}
          label={`Joint 95 percent ellipses for the Asian and White elasticity estimates (−2.00, −1.25). The solid ellipse uses the correlation 0.6 between the estimates; the dashed ellipse treats them as independent. The line e_W = e_A misses the solid ellipse (t squared ${fixed(a.min, 2)}) and crosses the dashed one (t squared ${fixed(b.min, 2)}).`}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[-3, -3], [-0.4, -0.4]]} c={c} series="lib-c4" width={2.5} />
                <Trace pts={corr} c={c} series="lib-c2" width={2.5} />
                <Trace pts={indep} c={c} series="lib-c3" width={2.5} dashed />
              </ClipBox>
              <Dot c={c} at={[a.t, a.t]} r={4.5} series="lib-c2" />
              <Dot c={c} at={[b.t, b.t]} r={4.5} series="lib-c3" hollow />
              <Dot c={c} at={[ex, ey]} r={5.5} series="lib-ink" />
              <Lbl c={c} at={[ex, ey]} dx={-8} dy={18} anchor="end" size={11} bold>
                (−2.00, −1.25)
              </Lbl>
              <Lbl c={c} at={[-1.53, -0.662]} dx={6} dy={-5} size={11} series="lib-c2" bold>
                t² = {fixed(a.min, 2)}
              </Lbl>
              <Lbl c={c} at={[-2, -0.662]} dx={-4} dy={-5} anchor="end" size={11} series="lib-c3" bold>
                t² = {fixed(b.min, 2)}
              </Lbl>
              <Lbl c={c} at={[-0.85, -0.85]} dx={0} dy={16} anchor="end" size={11} series="lib-c4" bold>
                e_W = e_A
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c2', text: 'correlation 0.6: t² = 5.31 (solid ellipse; the line misses it)' },
          { series: 'lib-c3', text: 'treated as independent: t² = 2.25 (dashed ellipse; the line crosses it)' },
          { series: 'lib-c4', text: 'equal elasticities, e_A = e_W' },
          { series: 'lib-ink', text: 'estimate (−2.00, −1.25)' },
        ]}
      />
      <Reading items={[`Small markers on the line are the closest points: (${fixed(a.t, 4)}, ${fixed(a.t, 4)}) for the correlated ellipse (filled) and (${fixed(b.t, 2)}, ${fixed(b.t, 2)}) for the independent one (open). The 5 % critical value is 3.84, so t² = ${fixed(a.min, 2)} rejects and t² = ${fixed(b.min, 2)} does not. Both axes use the same scale.`]} />
    </Fig>
  )
}
