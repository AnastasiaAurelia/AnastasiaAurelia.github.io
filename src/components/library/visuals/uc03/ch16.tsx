import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { BoxClip, CheckField, ChoiceRow, Curve, Fig, Panel, PanelGrid, Pt, STROKE, Seg, Status, SW, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  DOSE_X,
  DOSE_Y,
  F161_B0,
  F161_X,
  F161_Y,
  F162_VAR,
  F162_W,
  F162_X,
  F162_Y,
  F163_N,
  F164_RIGHT_RATIO,
  F164_X,
  F164_Y,
  I161_DEFAULT,
  I162_DEFAULT,
  SEPARATION_TEXT,
  SEP_X,
  SEP_Y,
  SINGULAR_TEXT,
  STATUS_TEXT,
  dataOf,
  f161,
  f161Hat,
  f161Newton,
  f161d1,
  f161q,
  f162Fits,
  f163Series,
  f164Left,
  f164Right,
  irlsStates,
  log10Safe,
  oneParam,
  quadModel,
  runIterations,
  sci2,
  sigmoid,
  type DataSetId,
  type IterRun,
  type MethodChoice,
  type MethodId,
  type ModelId,
  type StartId,
  type V2,
} from './math-ch16'

const trim = (v: number) => String(Number(v.toFixed(2))).replace('-', '−')
const ticksFor = (lo: number, hi: number, n = 5) => niceTicks(lo, hi, n).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const sci4 = (v: number | null) => (v === null || !Number.isFinite(v) ? '—' : v === 0 ? '0' : v.toExponential(3).replace('e+', 'e').replace(/-/g, '−'))

/** Small generic table with monospaced numbers. */
function DataTable({ caption, head, rows }: { caption?: string; head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="max-w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm text-ink">
        {caption ? <caption className="mb-1 text-left text-ink-muted">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-line-strong text-left text-ink-muted">
            {head.map((h, i) => (
              <th key={i} className="py-1 pr-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-mono">
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line">
              {r.map((c, j) => (
                <td key={j} className="py-1 pr-3 whitespace-nowrap">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Arrow head at the end of a segment (data coordinates), drawn in pixel space. */
function ArrowSeg({ c, a, b, series }: { c: ChartCtx; a: V2; b: V2; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) {
  const x1 = c.sx(a[0])
  const y1 = c.sy(a[1])
  const x2 = c.sx(b[0])
  const y2 = c.sy(b[1])
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const h = 8
  const p = (t: number): string => `${(x2 - h * Math.cos(ang + t)).toFixed(1)},${(y2 - h * Math.sin(ang + t)).toFixed(1)}`
  const col = series ? seriesColour(series) : 'var(--color-ink-muted)'
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: col }} strokeWidth={2} />
      <polygon points={`${x2.toFixed(1)},${y2.toFixed(1)} ${p(0.4)} ${p(-0.4)}`} style={{ fill: col }} />
    </g>
  )
}

/* ───────────────────────── f16-1 ───────────────────────── */

function F161Fig() {
  const clip = useSvgId()
  const b1 = f161Newton(F161_B0)
  const hat = f161Hat()
  const curve = useMemo(() => sample(f161, F161_X[0], F161_X[1], 240), [])
  const para = useMemo(() => sample((b) => f161q(b), F161_X[0], F161_X[1], 240), [])
  const slope = f161d1(F161_B0)
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="One Newton step: the parabola that matches the log-likelihood's height, slope and curvature at the current point, and its peak."
      note="The dashed parabola has the same value, slope and curvature as the log-likelihood at β⁽⁰⁾ = 1. Newton's next iterate is the top of the parabola, β⁽¹⁾ = −1.192, already much closer to the maximum at −0.847 than the start."
    >
      <ChartPlot
        x={F161_X}
        y={F161_Y}
        xTicks={[-3, -2, -1, 0, 1, 2, 3]}
        yTicks={[-2.5, -2, -1.5, -1, -0.5]}
        xFormat={trim}
        yFormat={trim}
        xLabel="β"
        yLabel="log-likelihood / n"
        height={(w) => Math.min(380, Math.max(260, w * 0.62))}
        label={`The log-likelihood per observation 0.3β − ln(1 + e^β) for β from −3 to 3, with its quadratic approximation at β⁽⁰⁾ = 1 (value ${fx(f161(1), 4)}, slope ${fx(slope, 4)}). The parabola peaks at β⁽¹⁾ = ${fx(b1, 3)}; the true maximum is at β = ${fx(hat, 3)}.`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <VLine c={c} x={b1} dash="2 3" width={1.5} muted={false} />
              <VLine c={c} x={hat} width={1} />
              <Curve c={c} pts={para} series="lib-c2" dash="7 5" width={2.25} />
              <Curve c={c} pts={curve} series="lib-c1" width={2.75} />
              <Seg c={c} a={[0.4, f161(1) + slope * (0.4 - 1)]} b={[1.6, f161(1) + slope * 0.6]} series="lib-c3" width={2.5} />
            </g>
            <Pt c={c} x={1} y={f161(1)} series="lib-c1" r={5} />
            <Pt c={c} x={b1} y={f161(b1)} series="lib-c1" r={5} />
            <Tag c={c} x={1.1} y={-0.82} size={12}>
              current β⁽⁰⁾ = 1
            </Tag>
            <Tag c={c} x={b1 - 0.06} y={-0.5} anchor="end" size={12}>
              Newton step β⁽¹⁾
            </Tag>
            <Tag c={c} x={hat + 0.06} y={-0.5} anchor="start" size={12}>
              maximum
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'log-likelihood / n' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'quadratic approximation at β⁽⁰⁾' },
          { swatch: lineSwatch(STROKE[2]), label: `tangent at β⁽⁰⁾ (slope ${fx(slope, 3)})` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

const METHOD_NAME: Record<MethodId, string> = { newton: 'Newton', fisher: 'Fisher scoring' }
const METHOD_OPTIONS: { value: MethodChoice; label: string }[] = [
  { value: 'newton', label: 'Newton' },
  { value: 'fisher', label: 'Fisher' },
  { value: 'both', label: 'Both' },
]
const MODEL_OPTIONS: { value: ModelId; label: string }[] = [
  { value: 'A', label: 'A: logistic intercept' },
  { value: 'B', label: 'B: Poisson, identity link' },
]
const noRow = (r: IterRun) => r.status === 'left-space' || r.status === 'halving-failed'
const revealAt = (r: IterRun) => r.rows.length - 1 + (noRow(r) ? 1 : 0)

function I161Fig() {
  const clipTop = useSvgId()
  const clipBot = useSvgId()
  const [model, setModel] = useState<ModelId>(I161_DEFAULT.model)
  const [ybar, setYbar] = useState<number>(I161_DEFAULT.ybar)
  const [startA, setStartA] = useState<number>(I161_DEFAULT.startA)
  const [startB, setStartB] = useState<number>(I161_DEFAULT.startB)
  const [method, setMethod] = useState<MethodChoice>(I161_DEFAULT.method)
  const [halving, setHalving] = useState<boolean>(I161_DEFAULT.halving)
  const [steps, setSteps] = useState(0)
  const reset = () => {
    setModel(I161_DEFAULT.model)
    setYbar(I161_DEFAULT.ybar)
    setStartA(I161_DEFAULT.startA)
    setStartB(I161_DEFAULT.startB)
    setMethod(I161_DEFAULT.method)
    setHalving(I161_DEFAULT.halving)
    setSteps(0)
  }
  const start = model === 'A' ? startA : startB
  const yb = model === 'A' ? ybar : 0.3
  const methods: MethodId[] = method === 'both' ? ['newton', 'fisher'] : [method]
  const runs = useMemo(() => methods.map((m) => runIterations(model, yb, start, m, halving)), [model, yb, start, halving, method]) // eslint-disable-line react-hooks/exhaustive-deps
  const m = useMemo(() => oneParam(model, yb), [model, yb])
  const maxReveal = Math.max(...runs.map(revealAt))
  const s = Math.min(steps, maxReveal)
  const shown = runs.map((r) => r.rows.slice(0, s + 1))
  const xDom: V2 = model === 'A' ? [-8, 8] : [0, 6]
  const curve = useMemo(() => sample(m.f, model === 'A' ? -8 : 0.02, xDom[1], 320), [m, model]) // eslint-disable-line react-hooks/exhaustive-deps
  const fMax = Math.max(...curve.map((p) => p[1]))
  const span = model === 'A' ? 7 : 16
  const yTop = fMax + span * 0.06
  const yDom: V2 = [yTop - span, yTop]
  const colour = (id: MethodId): 'lib-c3' | 'lib-c4' => (id === 'newton' ? 'lib-c3' : 'lib-c4')
  const current = shown[0][shown[0].length - 1]
  const reachedAll = runs.map((r, i) => s >= revealAt(r) && (r.status !== 'max-iter' || s >= r.rows.length - 1) && (i >= 0))
  const statusLines = runs.flatMap((r, i) => (reachedAll[i] && r.status !== 'converged' && r.status !== 'max-iter' ? [STATUS_TEXT[r.status](METHOD_NAME[methods[i]])] : []))
  const quads = methods.map((id, i) => {
    const last = shown[i][shown[i].length - 1]
    return Number.isFinite(last.f) ? { id, q: quadModel(model, yb, last.beta, id), beta: last.beta } : null
  })
  const errPts = (rows: typeof shown[0]): [number, number][] => rows.map((r) => [r.k, log10Safe(r.err)])
  return (
    <Fig
      id="i16-1"
      number="16.2"
      kind="Interactive"
      title="Newton–Raphson versus Fisher scoring on two one-parameter likelihoods."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Dots are iterates; the dashed curve is the quadratic model used for the next step. In model A the two methods coincide because the logit link is canonical; in model B (identity link) Fisher scoring reaches the maximum in one step while Newton converges quadratically only from starts in (0, 4)."
    >
      <ChoiceRow label="Model" value={model} options={MODEL_OPTIONS} onChange={(v) => setModel(v)} />
      <div className="mt-3">
        <ControlGrid max={2}>
          {model === 'A' ? <SliderField label="Sample mean ȳ (model A)" value={ybar} min={0.05} max={0.95} step={0.05} onChange={setYbar} format={(v) => v.toFixed(2)} /> : null}
          {model === 'A' ? (
            <SliderField label="Starting value β⁽⁰⁾" value={startA} min={-6} max={6} step={0.05} onChange={setStartA} format={(v) => v.toFixed(2)} />
          ) : (
            <SliderField label="Starting value β⁽⁰⁾" value={startB} min={0.1} max={6} step={0.05} onChange={setStartB} format={(v) => v.toFixed(2)} />
          )}
        </ControlGrid>
      </div>
      <div className="mt-3 grid gap-3">
        <ChoiceRow label="Method" value={method} options={METHOD_OPTIONS} onChange={setMethod} />
        <CheckField label="Step-halving" checked={halving} onChange={setHalving} />
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setSteps(s + 1)} disabled={s >= maxReveal}>
          Step
        </ActionButton>
        <ActionButton onClick={() => setSteps(maxReveal)} disabled={s >= maxReveal}>
          Run
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Panel title={model === 'A' ? 'Log-likelihood per observation and the quadratic model' : 'Log-likelihood (constant dropped) and the quadratic model'}>
          <ChartPlot
            x={xDom}
            y={yDom}
            xTicks={model === 'A' ? [-8, -4, 0, 4, 8] : [0, 1, 2, 3, 4, 5, 6]}
            yTicks={ticksFor(yDom[0], yDom[1], 5)}
            xFormat={trim}
            yFormat={trim}
            xLabel="β"
            yLabel="log-likelihood"
            height={(w) => Math.min(360, Math.max(250, w * 0.6))}
            label={`Model ${model}: the log-likelihood on the β axis from ${xDom[0]} to ${xDom[1]}, the quadratic model of ${methods.map((id) => METHOD_NAME[id]).join(' and ')} at the current iterate, and the ${shown[0].length} iterate${shown[0].length === 1 ? '' : 's'} shown. The maximizer is β = ${fx(m.hat, 4)}.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipTop} />
                <g clipPath={`url(#${clipTop})`}>
                  <VLine c={c} x={m.hat} width={1} dash="3 3" />
                  {quads.map((q, i) =>
                    q ? <Curve key={q.id} c={c} pts={sample(q.q, xDom[0], xDom[1], 160)} series="lib-c2" dash={i === 0 ? '7 5' : '2 4'} width={2} /> : null,
                  )}
                  <Curve c={c} pts={curve} series="lib-c1" width={2.75} />
                </g>
                {methods.map((id, i) => {
                  const dotSize = method === 'both' && id === 'fisher' ? 7 : 4.5
                  return (
                    <g key={id}>
                      {shown[i].map((r, j) => {
                        const x = c.sx(r.beta)
                        const y = c.sy(r.f)
                        if (!Number.isFinite(y) || x < c.box.l || x > c.box.r || y < c.box.t || y > c.box.b) return null
                        const lab = method !== 'both' || id === 'newton' ? y - 9 : y + 19
                        return (
                          <g key={j}>
                            <Pt c={c} x={r.beta} y={r.f} series={colour(id)} r={dotSize} />
                            {j < 7 ? (
                              <HaloText x={x} y={lab} anchor="middle" size={11} series={colour(id)}>
                                {r.k}
                              </HaloText>
                            ) : null}
                          </g>
                        )
                      })}
                    </g>
                  )
                })}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <div className="mt-4">
          <Panel title="Error: log₁₀ |β⁽ᵏ⁾ − β̂| against the iteration k">
            <ChartPlot
              x={[0, 12]}
              y={[-16, 1]}
              xTicks={[0, 2, 4, 6, 8, 10, 12]}
              yTicks={[-16, -12, -8, -4, 0]}
              xFormat={trim}
              yFormat={trim}
              xLabel="iteration k"
              yLabel="log₁₀ error"
              height={(w) => Math.min(300, Math.max(220, w * 0.45))}
              label={`Base-10 logarithm of the error against the iteration number for ${methods.map((id) => METHOD_NAME[id]).join(' and ')}; errors are floored at 1e−16.`}
            >
              {(c) => (
                <g>
                  <BoxClip c={c} id={clipBot} />
                  <g clipPath={`url(#${clipBot})`}>
                    {methods.map((id, i) => (
                      <Curve key={id} c={c} pts={errPts(shown[i])} series={colour(id)} width={2} dash={method === 'both' && id === 'fisher' ? '2 4' : undefined} />
                    ))}
                  </g>
                  {methods.map((id, i) => shown[i].map((r) => (r.err < 1e3 ? <Pt key={`${id}${r.k}`} c={c} x={r.k} y={log10Safe(r.err)} series={colour(id)} r={id === 'fisher' && method === 'both' ? 5.5 : 3.5} /> : null)))}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'log-likelihood' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'quadratic model at the current iterate (Fisher: curvature −I)' },
          ...methods.map((id) => ({ swatch: <span className={`block h-2.5 w-2.5 rounded-full ${SW[id === 'newton' ? 2 : 3]}`} />, label: `${METHOD_NAME[id]} iterates` })),
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Maximizer β̂" value={fx(m.hat, 7)} emphasis />
        <Stat label={`Current β⁽ᵏ⁾ (${METHOD_NAME[methods[0]]})`} value={Number.isFinite(current.beta) ? fx(current.beta, 7) : '—'} />
        {model === 'B' ? <Stat label="Observed info 20/β²" value={fx(-m.d2(current.beta), 4)} /> : null}
        {model === 'B' ? <Stat label="Expected info 10/β" value={fx(m.info(current.beta), 4)} /> : null}
      </StatGrid>
      <PanelGrid cols={2}>
        {methods.map((id, i) => (
          <Panel key={id} title={`${METHOD_NAME[id]}${model === 'A' && method === 'both' ? ' (identical to the other method)' : ''}`}>
            <DataTable
              head={['k', 'β⁽ᵏ⁾', model === 'A' ? 'f(β⁽ᵏ⁾)' : 'l(β⁽ᵏ⁾)', '|β⁽ᵏ⁾ − β̂|']}
              rows={shown[i].map((r) => [r.k, fx(r.beta, 7), fx(r.f, 6), sci2(r.err)])}
            />
          </Panel>
        ))}
      </PanelGrid>
      {statusLines.map((t) => (
        <Status key={t}>{t}</Status>
      ))}
      {model === 'B' ? <p className="mt-2 text-xs text-ink-faint">Model B: Poisson data x = (1, 2, 3, 4), Y = (2, 3, 7, 8) (author-created); l(β) = 20 ln β − 10β, additive constant dropped.</p> : null}
      {halving ? <p className="mt-2 text-xs text-ink-faint">Step-halving: if the new point is outside the parameter space or lowers the log-likelihood, the step is halved (at most 30 times).</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

function F162Fig() {
  const clip = useSvgId()
  const fits = useMemo(f162Fits, [])
  const { ols, wls } = fits
  const line = (f: { intercept: number; slope: number }, x: number) => f.intercept + f.slope * x
  return (
    <Fig
      id="f16-2"
      number="16.3"
      title="Weighted least squares trusts the precise observations: ordinary and weighted fits to heteroscedastic data."
      evidence={['SYNTHESIS']}
      note="Error bars show one standard deviation. Weighted least squares divides each squared residual by the variance of that observation; ordinary least squares treats them equally and follows the noisy left-hand points."
    >
      <ChartPlot
        x={[0, 11]}
        y={[-4, 18]}
        xTicks={[0, 2, 4, 6, 8, 10]}
        yTicks={[-4, 0, 4, 8, 12, 16]}
        xFormat={trim}
        yFormat={trim}
        xLabel="x"
        yLabel="y"
        height={(w) => Math.min(400, Math.max(280, w * 0.7))}
        label={`Ten points at x = 1 to 10 around the true line y = 2 + 0.5x. The five left points have standard deviation 10 and weight 1/100; the five right points have standard deviation 1 and weight 1. The ordinary least-squares line has intercept ${fx(ols.intercept, 2)} and slope ${fx(ols.slope, 4)}; the weighted line has intercept ${fx(wls.intercept, 4)} and slope ${fx(wls.slope, 4)}.`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <Seg c={c} a={[0, 2]} b={[11, 7.5]} width={1} opacity={0.8} />
              <Seg c={c} a={[0, line(ols, 0)]} b={[11, line(ols, 11)]} series="lib-c2" dash="7 5" width={2.25} />
              <Seg c={c} a={[0, line(wls, 0)]} b={[11, line(wls, 11)]} series="lib-c3" width={2.5} />
              {F162_X.map((x, i) => {
                const sd = Math.sqrt(F162_VAR[i])
                const left = F162_W[i] < 1
                return <Seg key={x} c={c} a={[x, F162_Y[i] - sd]} b={[x, F162_Y[i] + sd]} series="lib-c1" width={left ? 2 : 2.5} opacity={left ? 0.4 : 1} />
              })}
            </g>
            {F162_X.map((x, i) => (
              <Pt key={x} c={c} x={x} y={F162_Y[i]} series="lib-c1" r={4.5} open={F162_W[i] < 1} />
            ))}
            <Tag c={c} x={0.2} y={-3.4} size={11}>
              x = 1…5: variance 100, weight 1/100
            </Tag>
            <Tag c={c} x={0.2} y={-1.9} size={11}>
              x = 6…10: variance 1, weight 1
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink-muted'), label: 'true line y = 2 + 0.5x' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: `ordinary least squares (slope ${fx(ols.slope, 2)})` },
          { swatch: lineSwatch(STROKE[2]), label: `weighted least squares (slope ${fx(wls.slope, 2)})` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

const F163_ALL = [0, 1, 2, 5, 10, 20, 50, 100, 200]
const F163_FEW = [0, 1, 5, 20, 100, 200]

function F163Fig() {
  const clip = useSvgId()
  const s = useMemo(f163Series, [])
  const xs = (k: number) => Math.log10(k + 1)
  const irls = s.irls.map((p): [number, number] => [xs(p[0]), log10Safe(p[1])])
  const grad = s.grad.map((p): [number, number] => [xs(p[0]), log10Safe(p[1])])
  const thr = Math.log10(1 / 6)
  const last = s.irls[s.irls.length - 1]
  return (
    <Fig
      id="f16-3"
      number="16.4"
      title="Speed of convergence on the dose-response data: IRLS (Newton) against gradient ascent."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Vertical axis: number of correct digits (negative log10 of the distance to the MLE). IRLS reaches 1e-8 in five steps; gradient ascent needs about 200 steps to get within 0.006."
    >
      <ChartPlot
        x={[0, xs(F163_N)]}
        y={[-16, 1]}
        xTicks={(w) => (w < 440 ? F163_FEW : F163_ALL).map(xs)}
        yTicks={[-16, -12, -8, -4, 0]}
        xFormat={(v) => String(Math.round(10 ** v - 1))}
        yFormat={trim}
        xLabel="iteration k (logarithmic scale for k + 1)"
        yLabel="log₁₀ ‖β⁽ᵏ⁾ − β̂‖"
        height={(w) => Math.min(400, Math.max(280, w * 0.65))}
        label={`Base-10 logarithm of the Euclidean distance to the maximum likelihood estimate against the iteration k on a logarithmic axis. IRLS falls from ${fx(log10Safe(s.irls[0][1]), 2)} to ${fx(log10Safe(last[1]), 1)} in ${last[0]} steps; gradient ascent with step 0.2 falls to ${fx(log10Safe(s.grad[F163_N][1]), 2)} after 200 steps. A dotted line marks the lecture's stopping threshold 1/n = 1/6.`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <Seg c={c} a={[0, thr]} b={[xs(F163_N), thr]} dash="2 4" width={1.25} />
              <Curve c={c} pts={grad} series="lib-c2" width={2.5} />
              <Curve c={c} pts={irls} series="lib-c1" width={2.5} />
            </g>
            {irls.map((p, i) => (
              <Pt key={i} c={c} x={p[0]} y={p[1]} series="lib-c1" r={4} />
            ))}
            <Tag c={c} x={xs(F163_N)} y={thr + 0.6} anchor="end" size={11}>
              lecture's stopping threshold 1/n
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'IRLS (Newton), k = 0 … 5' },
          { swatch: lineSwatch(STROKE[1]), label: 'gradient ascent, step 0.2, k = 0 … 200' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'lecture’s stopping threshold 1/n = 1/6' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i16-2 ───────────────────────── */

const DATA_OPTIONS: { value: DataSetId; label: string }[] = [
  { value: 'A', label: 'A: dose-response' },
  { value: 'B', label: 'B: separated' },
]
const START_OPTIONS: { value: StartId; label: string }[] = [
  { value: 'zero', label: 'β = 0' },
  { value: 'mu', label: 'μ⁽⁰⁾ = (Y + ½)/2' },
]

function I162Fig() {
  const clipL = useSvgId()
  const clipR = useSvgId()
  const [data, setData] = useState<DataSetId>(I162_DEFAULT.data)
  const [start, setStart] = useState<StartId>(I162_DEFAULT.start)
  const [k, setK] = useState(0)
  const states = useMemo(() => irlsStates(data, start), [data, start])
  const last = states.length - 1
  const kk = Math.min(k, last)
  const st = states[kk]
  const { x, y } = dataOf(data)
  const xDom: V2 = data === 'A' ? [-0.5, 5.5] : [-0.5, 2.5]
  const xTicks = data === 'A' ? [0, 1, 2, 3, 4, 5] : [0, 1, 2]
  const canStep = kk < last && st.next !== null
  const reset = () => {
    setData(I162_DEFAULT.data)
    setStart(I162_DEFAULT.start)
    setK(0)
  }
  const lineDraw = (b: V2, dash?: string, series: 'lib-c2' | 'lib-c3' = 'lib-c2', c?: ChartCtx) =>
    c ? <Seg c={c} a={[xDom[0], b[0] + b[1] * xDom[0]]} b={[xDom[1], b[0] + b[1] * xDom[1]]} series={series} dash={dash} width={2.25} /> : null
  const prob = useMemo(() => (st.beta ? sample((t) => sigmoid(st.beta![0] + st.beta![1] * t), xDom[0], xDom[1], 200) : []), [st, xDom[0], xDom[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const terminal =
    st.status === 'separated' ? SEPARATION_TEXT : st.status === 'singular' ? SINGULAR_TEXT : st.status === 'converged' ? 'Converged: ‖β⁽ᵏ⁾ − β⁽ᵏ⁻¹⁾‖ < 1e-10; the new (solid) line coincides with the current (dashed) line.' : st.status === 'max-iter' ? 'Stopped after 25 iterations without ‖β⁽ᵏ⁺¹⁾ − β⁽ᵏ⁾‖ < 1e-10.' : null
  return (
    <Fig
      id="i16-2"
      number="16.5"
      kind="Interactive"
      title="Step through iteratively reweighted least squares on the dose-response data."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: the regression IRLS actually performs, on the scale of the linear predictor, with disc areas equal to the weights. Right: the same fit on the probability scale. When the solid and dashed lines coincide, IRLS has converged."
    >
      <div className="grid gap-3">
        <ChoiceRow label="Data set" value={data} options={DATA_OPTIONS} onChange={(v) => { setData(v); setK(0) }} />
        <ChoiceRow label="Start" value={start} options={START_OPTIONS} onChange={(v) => { setStart(v); setK(0) }} />
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setK(kk + 1)} disabled={!canStep}>
          Step
        </ActionButton>
        <ActionButton onClick={() => setK(last)} disabled={!canStep}>
          Run to convergence
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Linear-predictor scale: working responses Z (disc area ∝ weight W)">
            <ChartPlot
              x={xDom}
              y={[-6, 6]}
              xTicks={xTicks}
              yTicks={[-6, -3, 0, 3, 6]}
              xFormat={trim}
              yFormat={trim}
              xLabel="x"
              yLabel="η, Z"
              height={(w) => Math.min(340, Math.max(240, w * 0.8))}
              label={`Iteration ${kk}: working responses Z as discs with area proportional to the weights, the current line η = β₀ + β₁x (dashed) and the new weighted-least-squares line (solid). Z values: ${st.z.map((v) => (Number.isFinite(v) ? fx(v, 2) : 'undefined')).join(', ')}.`}
            >
              {(c) => (
                <g>
                  <BoxClip c={c} id={clipL} />
                  <g clipPath={`url(#${clipL})`}>
                    <Seg c={c} a={[xDom[0], 0]} b={[xDom[1], 0]} width={1} opacity={0.5} />
                    {st.beta ? lineDraw(st.beta, '7 5', 'lib-c2', c) : null}
                    {st.next ? lineDraw(st.next, undefined, 'lib-c3', c) : null}
                  </g>
                  {x.map((xi, i) => {
                    const z = st.z[i]
                    if (!Number.isFinite(z)) return null
                    const px = c.sx(xi)
                    if (z > 6 || z < -6) {
                      const up = z > 0
                      const by = up ? c.box.t + 2 : c.box.b - 2
                      const d = up ? 10 : -10
                      return <polygon key={i} points={`${px},${by} ${px - 6},${by + d} ${px + 6},${by + d}`} style={{ fill: 'var(--lib-c1)' }} />
                    }
                    const r = Math.max(1.5, 10 * Math.sqrt(st.w[i] / 0.25))
                    return <circle key={i} cx={px} cy={c.sy(z)} r={r} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.5, stroke: 'var(--lib-c1)' }} strokeWidth={1.5} />
                  })}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Probability scale: fitted curve p(x)">
            <ChartPlot
              x={xDom}
              y={[-0.05, 1.05]}
              xTicks={xTicks}
              yTicks={[0, 0.25, 0.5, 0.75, 1]}
              xFormat={trim}
              yFormat={trim}
              xLabel="x"
              yLabel="probability"
              height={(w) => Math.min(340, Math.max(240, w * 0.8))}
              label={`The 0/1 data and the fitted probability curve for the current coefficients${st.beta ? ` β = (${fx(st.beta[0], 4)}, ${fx(st.beta[1], 4)})` : ' (not defined yet at iteration 0 of the μ(0) start)'}.`}
            >
              {(c) => (
                <g>
                  <BoxClip c={c} id={clipR} />
                  <g clipPath={`url(#${clipR})`}>
                    <Curve c={c} pts={prob} series="lib-c3" width={2.75} />
                  </g>
                  {x.map((xi, i) => (
                    <Pt key={i} c={c} x={xi} y={y[i]} series="lib-c4" r={4.5} />
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: <span className={`block h-3 w-3 rounded-full ${SW[0]}`} />, label: 'working responses Z (area ∝ W)' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'current line η = β₀ + β₁x' },
          { swatch: lineSwatch(STROKE[2]), label: 'new weighted-least-squares line / fitted curve' },
          { swatch: <span className={`block h-2.5 w-2.5 rounded-full ${SW[3]}`} />, label: 'data Y' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Iteration k" value={String(kk)} emphasis />
        <Stat label="β₀" value={st.beta ? fx(st.beta[0], 6) : '—'} />
        <Stat label="β₁" value={st.beta ? fx(st.beta[1], 6) : '—'} />
        <Stat label="Log-likelihood" value={st.loglik !== null ? fx(st.loglik, 6) : '—'} />
        <Stat label="‖gradient‖" value={sci4(st.grad)} />
        <Stat label="‖β⁽ᵏ⁾ − β⁽ᵏ⁻¹⁾‖" value={sci4(st.delta)} />
      </StatGrid>
      <div className="mt-3">
        <DataTable
          head={['i', 'xᵢ', 'Yᵢ', 'ηᵢ', 'pᵢ', 'Wᵢ', 'Zᵢ']}
          rows={x.map((xi, i) => [i + 1, xi, y[i], fx(st.eta[i], 4), fx(st.p[i], 4), fx(st.w[i], 4), Number.isFinite(st.z[i]) ? fx(st.z[i], 4) : '—'])}
        />
      </div>
      {st.beta === null ? <p className="mt-2 text-xs text-ink-faint">Iteration 0 of the μ⁽⁰⁾ start: η = logit(μ⁽⁰⁾) and W = μ⁽⁰⁾(1 − μ⁽⁰⁾) come from the guess, so there is no coefficient vector, log-likelihood or fitted curve yet. Press Step.</p> : null}
      {terminal ? <Status>{terminal}</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f16-4 ───────────────────────── */

function Inset({ c, xs, ys }: { c: ChartCtx; xs: number[]; ys: number[] }) {
  const w = Math.max(60, (c.box.r - c.box.l) * 0.3)
  const h = Math.max(40, (c.box.b - c.box.t) * 0.24)
  const x0 = c.box.r - w - 6
  const y0 = c.box.b - h - 6
  const lo = Math.min(...xs)
  const hi = Math.max(...xs)
  return (
    <g>
      <title>Inset: the 0/1 data against x</title>
      <rect x={x0} y={y0} width={w} height={h} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-line-strong)' }} />
      <line x1={x0 + 6} x2={x0 + w - 6} y1={y0 + h - 8} y2={y0 + h - 8} style={{ stroke: 'var(--color-line-strong)' }} />
      <line x1={x0 + 6} x2={x0 + w - 6} y1={y0 + 8} y2={y0 + 8} style={{ stroke: 'var(--color-line-strong)' }} strokeDasharray="2 3" />
      {xs.map((xi, i) => (
        <circle key={i} cx={x0 + 10 + ((xi - lo) / (hi - lo)) * (w - 20)} cy={ys[i] === 1 ? y0 + 8 : y0 + h - 8} r={3} style={{ fill: 'var(--lib-c4)' }} />
      ))}
    </g>
  )
}

function F164Fig() {
  const clipL = useSvgId()
  const clipR = useSvgId()
  const left = useMemo(() => sample(f164Left, F164_X[0], F164_X[1], 240), [])
  const right = useMemo(() => sample(f164Right, F164_X[0], F164_X[1], 240), [])
  const mle = useMemo(() => f163Series().hat[1], [])
  const yTicks = [-4, -3, -2, -1, 0]
  return (
    <Fig
      id="f16-4"
      number="16.6"
      title="Overlapping data have a maximum likelihood estimate; perfectly separated data do not."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each curve is the log-likelihood along a line of parameters on which the fitted curve stays centred between the groups (β₀ = −2.5β₁ left, β₀ = −1.5β₁ right). With overlap the curve peaks; with separation it rises towards 0 without a maximum."
    >
      <PanelGrid cols={2}>
        <Panel title="Overlapping data (dose-response)">
          <ChartPlot
            x={F164_X}
            y={F164_Y}
            xTicks={[0, 1, 2, 3, 4, 5, 6]}
            yTicks={yTicks}
            xFormat={trim}
            yFormat={trim}
            xLabel="slope β₁"
            yLabel="log-likelihood"
            height={(w) => Math.min(340, Math.max(250, w * 0.85))}
            label={`Log-likelihood of the dose-response data along β = (−2.5β₁, β₁) for β₁ from 0 to 6. It starts at ${fx(f164Left(0), 4)}, peaks at β₁ = ${fx(mle, 3)} with value ${fx(f164Left(mle), 6)} and then falls.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipL} />
                <g clipPath={`url(#${clipL})`}>
                  <VLine c={c} x={mle} dash="5 4" width={1.5} muted={false} />
                  <Curve c={c} pts={left} series="lib-c1" width={2.75} />
                </g>
                <Pt c={c} x={mle} y={f164Left(mle)} series="lib-c1" r={5} />
                <Tag c={c} x={mle + 0.1} y={-0.6} size={12}>
                  MLE β₁ = {fx(mle, 3)}
                </Tag>
                <Inset c={c} xs={DOSE_X} ys={DOSE_Y} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Perfectly separated data">
          <ChartPlot
            x={F164_X}
            y={F164_Y}
            xTicks={[0, 1, 2, 3, 4, 5, 6]}
            yTicks={yTicks}
            xFormat={trim}
            yFormat={trim}
            xLabel="slope β₁"
            yLabel="log-likelihood"
            height={(w) => Math.min(340, Math.max(250, w * 0.85))}
            label={`Log-likelihood of the separated data along β = (−1.5β₁, β₁) for β₁ from 0 to 6. It rises from ${fx(f164Right(0), 4)} at 0 towards 0 and has no maximum; the supremum 0 is never reached.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipR} />
                <g clipPath={`url(#${clipR})`}>
                  <Seg c={c} a={[F164_X[0], 0]} b={[F164_X[1], 0]} dash="2 4" width={1.5} />
                  <Curve c={c} pts={right} series="lib-c1" width={2.75} />
                </g>
                <ArrowSeg c={c} a={[0.9, f164Right(0.9) - 0.3]} b={[2.3, f164Right(2.3) - 0.3]} series="lib-c2" />
                <Tag c={c} x={0.95} y={-2.3} series="lib-c2" size={12}>
                  keeps increasing
                </Tag>
                <Tag c={c} x={5.95} y={-0.95} anchor="end" size={11}>
                  supremum 0, never reached
                </Tag>
                <Inset c={c} xs={SEP_X} ys={SEP_Y} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: `log-likelihood along β₀ = −2.5β₁ (left) and β₀ = ${F164_RIGHT_RATIO}β₁ (right)` },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'supremum 0 (right)' },
          { swatch: <span className={`block h-2.5 w-2.5 rounded-full ${SW[3]}`} />, label: 'inset: the 0/1 data against x' },
        ]}
      />
    </Fig>
  )
}

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'i16-1':
      return <I161Fig />
    case 'f16-2':
      return <F162Fig />
    case 'f16-3':
      return <F163Fig />
    case 'i16-2':
      return <I162Fig />
    case 'f16-4':
      return <F164Fig />
    default:
      return null
  }
}
