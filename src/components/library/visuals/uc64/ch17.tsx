import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Seg, Trace, VRule, ClipBox, Area, f, roleColour, type Role } from './shared'
import { Card, Tag } from './blocks'
import { ActionButton, StatusLine, Swatch, tint } from './marks'
import { COSTS_DEFAULT, MOMENTS, TAU_THEORY, bestTop, confusion, decide, euInterrupt, euQuiet, metrics, oddsUpdate, pStar, utility, utilityByTop, windowCount, yRange, type Costs } from './math-ch17'

/* ───────────────────────── f17-1 ───────────────────────── */

function Glyph({ narrow, wide, role = 'ink' }: { narrow: string; wide: string; role?: Role }) {
  return (
    <span aria-hidden className="text-3xl font-black leading-none" style={{ color: roleColour(role) }}>
      <span className="@min-[36rem]:hidden">{narrow}</span>
      <span className="hidden @min-[36rem]:inline">{wide}</span>
    </span>
  )
}

function F171() {
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="The proactive loop: perceive, model, predict, act, and the feedback that closes it."
      evidence={['SYNTHESIS']}
      note="The four verbs are the lecture's loop. The gate between predicting and acting is the component that is new compared with a reactive agent; the feedback arrow is how the user model improves."
    >
      <div className="@container" role="img" aria-label="A four-step cycle, clockwise from top left: Perceive (interactions, everyday computer use; tags Trigger and Environment), Model (preferences, knowledge, goals, habits; tag Memory), Predict (what the user will do and need next; tags Planning and reasoning, LLM core), Act (whether, when and how to help; tags Tools, Agent actions). Between Predict and Act sits the interrupt gate, speak up or stay quiet. A feedback arrow of accepted and rejected suggestions returns from Act to Perceive.">
        <div className="grid grid-cols-1 items-center gap-2 @min-[36rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Card role="c1" title="1 Perceive" className="@min-[36rem]:col-start-1 @min-[36rem]:row-start-1">
            <p className="text-ink-muted">interactions, everyday computer use</p>
            <p className="mt-1 flex flex-wrap gap-1">
              <Tag role="c1">Trigger</Tag>
              <Tag role="c1">Environment</Tag>
            </p>
          </Card>
          <p className="flex justify-center @min-[36rem]:col-start-2 @min-[36rem]:row-start-1">
            <Glyph narrow="↓" wide="→" />
          </p>
          <Card role="c1" title="2 Model" className="@min-[36rem]:col-start-3 @min-[36rem]:row-start-1">
            <p className="text-ink-muted">preferences, knowledge, goals, habits</p>
            <p className="mt-1 flex flex-wrap gap-1">
              <Tag role="c1">Memory</Tag>
            </p>
          </Card>
          <p className="flex justify-center @min-[36rem]:col-start-3 @min-[36rem]:row-start-2">
            <Glyph narrow="↓" wide="↓" />
          </p>
          <Card role="c1" title="3 Predict" className="@min-[36rem]:col-start-3 @min-[36rem]:row-start-3">
            <p className="text-ink-muted">what the user will do and need next</p>
            <p className="mt-1 flex flex-wrap gap-1">
              <Tag role="c1">Planning and reasoning</Tag>
              <Tag role="c1">LLM core</Tag>
            </p>
          </Card>
          <div className="flex flex-col items-center gap-1 text-center @min-[36rem]:col-start-2 @min-[36rem]:row-start-3">
            <Glyph narrow="↓" wide="←" />
            <span className="flex items-center gap-1 text-xs font-semibold leading-tight text-ink">
              <span aria-hidden className="inline-block h-3 w-3 rotate-45 shrink-0" style={{ background: roleColour('c3') }} />
              Interrupt gate: speak up, or stay quiet?
            </span>
          </div>
          <Card role="c1" title="4 Act" className="@min-[36rem]:col-start-1 @min-[36rem]:row-start-3">
            <p className="text-ink-muted">whether, when and how to help</p>
            <p className="mt-1 flex flex-wrap gap-1">
              <Tag role="c1">Interrupt gate</Tag>
              <Tag role="c1">Tools</Tag>
              <Tag role="c1">Agent actions</Tag>
            </p>
          </Card>
          <div className="flex flex-col items-center gap-1 text-center @min-[36rem]:col-start-1 @min-[36rem]:row-start-2">
            <Glyph narrow="↺" wide="↑" role="c2" />
            <span className="text-xs font-semibold leading-tight" style={{ color: roleColour('c2') }}>
              feedback: accepted and rejected suggestions
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">loop stage, with the lecture's components as tags</Swatch>
        <Swatch role="c2">feedback to Perceive</Swatch>
        <Swatch role="c3">interrupt gate (new compared with a reactive agent)</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f17-2 ───────────────────────── */

const NEW_CONF = 0.6
const UPDATED = oddsUpdate(NEW_CONF, 3)

function F172() {
  const tickLeft = (v: number) => `${v * 100}%`
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="One screen observation becomes a revised proposition: observe and audit, propose, retrieve, revise."
      evidence={['SYNTHESIS']}
      note={
        <>
          Confidence is a number attached to each natural-language proposition; the example update is the odds-form Bayes rule with likelihood ratio 3 (odds 1.5 × 3 = 4.5, confidence 4.5/5.5 = {f(UPDATED, 4)}). Auditing happens before anything is stored.
        </>
      }
    >
      <div className="@container">
        <ol className="grid grid-cols-1 gap-3 @min-[36rem]:grid-cols-2 @min-[60rem]:grid-cols-4">
          <li className="min-w-0">
            <Card role="c1" title="1 Observe and audit">
              <p className="mt-1 rounded-sm border border-line-strong px-2 py-1 text-xs">screenshot: message “where are your talk slides?”</p>
              <p className="mt-2 rounded-sm border border-dashed border-line-strong px-2 py-1 text-xs text-ink-muted line-through">bank statement</p>
              <p className="mt-1 text-xs text-ink-muted">excluded by the privacy audit</p>
            </Card>
          </li>
          <li className="min-w-0">
            <Card role="c1" title="2 Propose">
              <p className="mt-1 rounded-sm border-2 px-2 py-1 text-sm" style={{ borderColor: roleColour('c2'), background: tint('c2', 14) }}>
                procrastinated on the talk slides
              </p>
              <p className="mt-2">
                <Tag role="c2">confidence {f(NEW_CONF, 2)}</Tag>
              </p>
            </Card>
          </li>
          <li className="min-w-0">
            <Card role="c1" title="3 Retrieve similar">
              <p className="mt-1 rounded-sm border-2 px-2 py-1 text-sm" style={{ borderColor: roleColour('c2'), background: tint('c2', 14) }}>
                works with a collaborator on GUMs <Tag role="c2">0.80</Tag>
              </p>
              <p className="mt-2 rounded-sm border-2 px-2 py-1 text-sm" style={{ borderColor: roleColour('c2'), background: tint('c2', 14) }}>
                likes making funny slide decks <Tag role="c2">0.80</Tag>
              </p>
            </Card>
          </li>
          <li className="min-w-0">
            <Card role="c1" title="4 Revise">
              <p className="mt-1 flex flex-wrap gap-1.5 text-sm">
                <span className="rounded-sm border px-2 py-0.5 text-ink-muted" style={{ borderColor: 'var(--color-line-strong, currentColor)' }}>
                  skip
                </span>
                <span className="rounded-sm border px-2 py-0.5 text-ink-muted" style={{ borderColor: 'var(--color-line-strong, currentColor)' }}>
                  merge
                </span>
                <span className="rounded-sm border-2 px-2 py-0.5 font-semibold text-ink" style={{ borderColor: roleColour('c3'), background: tint('c3', 24) }}>
                  update
                </span>
              </p>
              <p className="mt-2 text-sm">
                confidence {f(NEW_CONF, 2)} → <span className="font-semibold">{f(UPDATED, 2)}</span>
              </p>
            </Card>
          </li>
        </ol>
        <p className="mb-6 mt-5 text-sm font-semibold text-ink">Confidence of the new proposition</p>
        <div role="img" aria-label={`A bar from 0 to 1 with ticks at ${f(NEW_CONF, 1)} and ${f(UPDATED, 4)}: the confidence rises from 0.6 to 0.8182.`} className="relative mx-3 h-4 rounded-sm border border-line-strong" style={{ background: tint('c1', 12) }}>
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => (
            <span key={t} aria-hidden className="absolute -bottom-6 -translate-x-1/2 font-mono text-xs text-ink-muted" style={{ left: tickLeft(t) }}>
              {t === 0 || t === 1 ? t : f(t, 1)}
            </span>
          ))}
          <span aria-hidden className="absolute -top-1 bottom-[-4px] w-1 -translate-x-1/2 rounded-sm" style={{ left: tickLeft(NEW_CONF), background: roleColour('c2') }} />
          <span aria-hidden className="absolute -top-1 bottom-[-4px] w-1 -translate-x-1/2 rounded-sm" style={{ left: tickLeft(UPDATED), background: roleColour('c3') }} />
        </div>
        <p className="mt-9 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
          <Swatch role="c2">before: {f(NEW_CONF, 2)}</Swatch>
          <Swatch role="c3">after the update: {f(UPDATED, 4)}</Swatch>
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f17-3 ───────────────────────── */

const T_EVENTS = 10
const K_CTX = 2
const H_TGT = 1

function Strip({ ctx, tgt, label }: { ctx?: [number, number]; tgt?: [number, number]; label: string }) {
  return (
    <div role="img" aria-label={label} className="grid grid-cols-10 gap-0.5">
      {Array.from({ length: T_EVENTS }, (_, i) => {
        const e = i + 1
        const isCtx = ctx && e >= ctx[0] && e <= ctx[1]
        const isTgt = tgt && e >= tgt[0] && e <= tgt[1]
        const role: Role | null = isCtx ? 'c1' : isTgt ? 'c3' : null
        return (
          <span
            key={e}
            className="flex h-8 min-w-0 items-center justify-center overflow-hidden rounded-sm border font-mono text-xs text-ink"
            style={{ borderColor: role ? roleColour(role) : 'var(--color-line-strong, currentColor)', background: role ? tint(role, 30) : tint('muted', 10), borderWidth: role ? 2 : 1 }}
          >
            {e}
          </span>
        )
      })}
    </div>
  )
}

function F173() {
  const count = windowCount(T_EVENTS, K_CTX, H_TGT)
  return (
    <Fig
      id="f17-3"
      number="17.3"
      title="A recording of T events is cut into overlapping (context, target) windows for next action prediction."
      note="The model sees the context and predicts the target; the target of one window appears in the context of later windows. Windows are therefore overlapping and strongly correlated."
    >
      <p className="mb-1 text-sm font-semibold text-ink">The recording: T = {T_EVENTS} events, numbered by event index e</p>
      <Strip label="The recording: ten events, numbered 1 to 10." />
      <div className="mt-4 space-y-3">
        {[
          { t: 3, ctx: [1, 3] as [number, number], tgt: [4, 4] as [number, number] },
          { t: 4, ctx: [2, 4] as [number, number], tgt: [5, 5] as [number, number] },
        ].map((w) => (
          <div key={w.t}>
            <p className="mb-1 text-sm text-ink">
              Window t = {w.t}: context e{w.ctx[0]} to e{w.ctx[1]}, target e{w.tgt[0]}
            </p>
            <Strip ctx={w.ctx} tgt={w.tgt} label={`Window at t = ${w.t}: context events ${w.ctx[0]} to ${w.ctx[1]}, target event ${w.tgt[0]}.`} />
          </div>
        ))}
        <p aria-hidden className="text-center text-lg leading-none text-ink-muted">
          ⋮ windows t = 5 to 8
        </p>
        <div>
          <p className="mb-1 text-sm text-ink">Window t = 9, the last: context e7 to e9, target e10</p>
          <Strip ctx={[7, 9]} tgt={[10, 10]} label="Window at t = 9: context events 7 to 9, target event 10." />
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">
          context, k + 1 = {K_CTX + 1} (past)
        </Swatch>
        <Swatch role="c3">target, h = {H_TGT} (future)</Swatch>
      </p>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm leading-snug text-ink">
        allowed t: 3, 4, …, 9 = {count} windows = T − h − k = {T_EVENTS} − {H_TGT} − {K_CTX}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f17-4 and i17-1: the expected-utility plot ───────────────────────── */

const FIG_COSTS: Costs = { B: 1, cFP: 0.5, cFN: 0.25 }

function EuPlot({ costs, y, label, children, height }: { costs: Costs; y: [number, number]; label: string; children?: (c: ChartCtx) => ReactNode; height?: (w: number) => number }) {
  const lineI: [number, number][] = [
    [0, euInterrupt(0, costs)],
    [1, euInterrupt(1, costs)],
  ]
  const lineQ: [number, number][] = [
    [0, euQuiet(0, costs)],
    [1, euQuiet(1, costs)],
  ]
  const star = pStar(costs)
  const ticks = [y[0], y[1]]
  const yTicks: number[] = []
  const step = y[1] - y[0] > 4 ? 1 : y[1] - y[0] > 1.6 ? 0.5 : 0.25
  for (let v = Math.ceil(ticks[0] / step) * step; v <= ticks[1] + 1e-9; v += step) yTicks.push(Number(v.toFixed(6)))
  return (
    <ChartPlot
      x={[0, 1]}
      y={y}
      xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
      yTicks={yTicks}
      xFormat={(v) => (v === 0 || v === 1 ? String(v) : f(v, 1))}
      yFormat={(v) => f(v, 2)}
      xLabel="confidence P"
      yLabel="expected utility"
      height={height ?? ((w) => Math.round(Math.min(380, Math.max(280, w * 0.66))))}
      label={label}
    >
      {(c: ChartCtx) => (
        <g>
          {star !== null ? (
            <g>
              <Area pts={[[0, y[0]], [star, y[0]], [star, y[1]], [0, y[1]]]} c={c} series="muted" opacity={0.12} />
            </g>
          ) : null}
          <ClipBox c={c}>
            <Trace pts={lineI} c={c} series="lib-c1" width={2.75} />
            <Trace pts={lineQ} c={c} series="lib-c2" width={2.75} />
          </ClipBox>
          {star !== null ? (
            <g>
              <VRule c={c} x={star} series="lib-c3" width={1.75} />
              <circle cx={c.sx(star)} cy={c.sy(euInterrupt(star, costs))} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            </g>
          ) : null}
          {children?.(c)}
        </g>
      )}
    </ChartPlot>
  )
}

const F174_Y: [number, number] = [-0.6, 1.1]

function F174() {
  const star = pStar(FIG_COSTS) as number
  const alt: Costs = { B: 1, cFP: 3, cFN: 0.25 }
  const altStar = pStar(alt) as number
  const pts = [0.2, 0.4]
  return (
    <Fig
      id="f17-4"
      number="17.4"
      title="Expected utility of interrupting versus staying quiet, as a function of the confidence P."
      note="Axes show confidence and expected utility in the same arbitrary units as B, C_FP, C_FN. Only the ratios of the three costs move the crossing point."
    >
      <EuPlot
        costs={FIG_COSTS}
        y={F174_Y}
        label={`Expected utility against confidence P for B = 1, C_FP = 0.5, C_FN = 0.25. Interrupt: 1.5 P minus 0.5. Stay quiet: minus 0.25 P. They cross at P star ${f(star, 4)} (2/7), utility ${f(euInterrupt(star, FIG_COSTS), 4)}. Below P star stay quiet; above it interrupt. At P 0.2 interrupt is ${f(euInterrupt(0.2, FIG_COSTS), 2)} and quiet ${f(euQuiet(0.2, FIG_COSTS), 2)}; at P 0.4 interrupt is ${f(euInterrupt(0.4, FIG_COSTS), 2)} and quiet ${f(euQuiet(0.4, FIG_COSTS), 2)}. With C_FP = 3 the crossing moves to ${f(altStar, 3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={[[0, euInterrupt(0, alt)], [1, euInterrupt(1, alt)]]} c={c} series="muted" width={1.75} dashed opacity={0.8} />
            </ClipBox>
            {pts.map((p) => (
              <g key={p}>
                <circle cx={c.sx(p)} cy={c.sy(euInterrupt(p, FIG_COSTS))} r={4.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
                <circle cx={c.sx(p)} cy={c.sy(euQuiet(p, FIG_COSTS))} r={4.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
              </g>
            ))}
            <Lbl c={c} at={[0.02, 1.0]} series="muted" bold size={11}>
              {c.width < 430 ? 'quiet' : 'stay quiet'}
            </Lbl>
            <Lbl c={c} at={[0.98, 1.0]} anchor="end" series="muted" bold size={11}>
              interrupt
            </Lbl>
            <Lbl c={c} at={[star, 0.55]} dx={6} series="lib-c3" bold size={11}>
              P* = {f(star, 3)}
            </Lbl>
            <Seg c={c} a={[0.7059, -0.6]} b={[0.7059, -0.5]} series="muted" width={2} />
          </g>
        )}
      </EuPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'interrupt: 1.5 P − 0.5' },
          { series: 'lib-c2', text: 'stay quiet: −0.25 P' },
          { series: 'lib-c3', text: 'crossing at P* = 2/7 = 0.2857 (EU = −1/14 = −0.0714)' },
        ]}
      />
      <Reading
        items={[
          'Shaded region: P below P*, where staying quiet has the higher expected utility. Open dots: the worked-example points P = 0.2 (interrupt −0.200, quiet −0.050) and P = 0.4 (interrupt 0.100, quiet −0.100).',
          `Faint dashed line: the interrupt line for C_FP = 3 (4 P − 3), which leaves the plot at the bottom; with C_FP = 3 the crossing is at P* = ${f(altStar, 3)}, off to the right of the visible crossing. The short grey tick at the bottom marks P = 0.706.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i17-1 ───────────────────────── */

const I171_DEFAULT = { P: 0.4, ...COSTS_DEFAULT }
const signed3 = (v: number): string => f(v, 3)

function I171() {
  const [P, setP] = useState(I171_DEFAULT.P)
  const [B, setB] = useState(I171_DEFAULT.B)
  const [cFP, setCFP] = useState(I171_DEFAULT.cFP)
  const [cFN, setCFN] = useState(I171_DEFAULT.cFN)
  const reset = () => {
    setP(I171_DEFAULT.P)
    setB(I171_DEFAULT.B)
    setCFP(I171_DEFAULT.cFP)
    setCFN(I171_DEFAULT.cFN)
  }
  const costs: Costs = { B, cFP, cFN }
  const star = pStar(costs)
  const ei = euInterrupt(P, costs)
  const eq = euQuiet(P, costs)
  const decision = decide(P, costs)
  const y = yRange(costs)
  const note =
    cFP === 0
      ? P === 0
        ? 'P star = 0: always interrupt for any P greater than 0; at P = 0 both utilities are 0, indifferent'
        : 'P star = 0: always interrupt (any P greater than 0)'
      : null
  const role: Role = decision === 'INTERRUPT' ? 'c1' : decision === 'STAY QUIET' ? 'c2' : 'muted'
  return (
    <Fig
      id="i17-1"
      number="17.5"
      kind="Interactive"
      title="Move the costs and the confidence, and see when the agent should interrupt."
      note="Lines are the expected utilities of the two choices as a function of the confidence P; the crossing point is the threshold. Dragging a cost changes the lines; dragging P only moves the marker."
    >
      <ControlGrid max={2}>
        <SliderField label="Confidence P" value={P} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setP} />
        <SliderField label="Benefit of a wanted interruption B" unit="utility" value={B} min={0.1} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setB} />
        <SliderField label="Cost of a false interruption C_FP" unit="utility" value={cFP} min={0} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setCFP} />
        <SliderField label="Cost of a missed need C_FN" unit="utility" value={cFN} min={0} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setCFN} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <p role="status" className="mt-4 rounded-sm border-2 px-3 py-2 text-center text-base font-bold text-ink" style={{ borderColor: roleColour(role), background: tint(role, 16) }}>
        {decision}
      </p>
      <div className="mt-3">
        <EuPlot
          costs={costs}
          y={y}
          label={`Expected utility against confidence P. Interrupt: ${f(B, 2)} P minus ${f(cFP, 2)} (1 minus P). Stay quiet: minus ${f(cFN, 2)} P. Threshold P star ${star === null ? 'undefined' : f(star, 4)}. At P = ${f(P, 2)}: interrupt ${f(ei, 3)}, stay quiet ${f(eq, 3)}. Decision: ${decision}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <VRule c={c} x={P} series="muted" dashed={false} width={1.5} />
              <circle cx={c.sx(P)} cy={c.sy(ei)} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
              <circle cx={c.sx(P)} cy={c.sy(eq)} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            </g>
          )}
        </EuPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'EU interrupt = P·B − (1 − P)·C_FP' },
          { series: 'lib-c2', text: 'EU stay quiet = −P·C_FN' },
          { series: 'lib-c3', text: 'crossing: the threshold P*; grey shading is the region below it' },
        ]}
      />
      {note ? <StatusLine>{note}</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="P star = C_FP / (B + C_FP + C_FN)" value={star === null ? '—' : f(star, 4)} emphasis />
          <Stat label="EU interrupt" value={signed3(ei)} />
          <Stat label="EU stay quiet" value={signed3(eq)} />
          <Stat label="Advantage of interrupting = EU interrupt − EU quiet" value={signed3(ei - eq)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i17-2 ───────────────────────── */

const TAU_DEFAULT = TAU_THEORY

function I172() {
  const [tau, setTau] = useState(TAU_DEFAULT)
  const [B, setB] = useState(COSTS_DEFAULT.B)
  const [cFP, setCFP] = useState(COSTS_DEFAULT.cFP)
  const [cFN, setCFN] = useState(COSTS_DEFAULT.cFN)
  const reset = () => {
    setTau(TAU_DEFAULT)
    setB(COSTS_DEFAULT.B)
    setCFP(COSTS_DEFAULT.cFP)
    setCFN(COSTS_DEFAULT.cFN)
  }
  const costs: Costs = { B, cFP, cFN }
  const cm = confusion(tau)
  const m = metrics(cm)
  const u = utility(cm, costs)
  const bars = useMemo(() => utilityByTop(costs), [B, cFP, cFN]) // eslint-disable-line react-hooks/exhaustive-deps
  const best = bestTop(costs)
  const allZero = B === 0 && cFP === 0 && cFN === 0
  const uMin = Math.min(0, ...bars)
  const uMax = Math.max(0, ...bars)
  const span = uMax - uMin || 1
  const f3 = (v: number | null) => (v === null ? 'n/a' : f(v, 3))
  const never = bars[0]
  const always = bars[MOMENTS.length]
  return (
    <Fig
      id="i17-2"
      number="17.6"
      kind="Interactive"
      title="Sweep the interruption threshold over ten scored moments and watch precision, recall, F1 and utility."
      note="Each dot is one moment; a filled dot means the agent interrupted. The bars show the total utility for flagging the top m moments. The best threshold on these labels is lower than the theoretical one because the lowest-confidence “yes” moment is under-confident."
      evidence={['SYNTHESIS']}
    >
      <ControlGrid max={2}>
        <SliderField label="Threshold tau" value={tau} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setTau} />
        <SliderField label="Benefit B" unit="utility" value={B} min={0} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setB} />
        <SliderField label="Cost of a false interruption C_FP" unit="utility" value={cFP} min={0} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setCFP} />
        <SliderField label="Cost of a missed need C_FN" unit="utility" value={cFN} min={0} max={5} step={0.05} format={(v) => f(v, 2)} onChange={setCFN} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap gap-2">
        <ActionButton onClick={() => setTau(TAU_THEORY)}>Set tau to theory P star</ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <p className="mt-2 text-xs text-ink-muted">Theory P* = C_FP / (B + C_FP + C_FN) = 2/7 at the default costs; the field shows it rounded to 0.29.</p>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 3]}
          xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
          yTicks={[]}
          xFormat={(v) => (v === 0 || v === 1 ? String(v) : f(v, 1))}
          xLabel="confidence"
          height={(w) => Math.round(Math.min(200, Math.max(150, w * 0.34)))}
          label={`Ten moments on a confidence axis: ${MOMENTS.map((x) => `${f(x.conf, 2)} ${x.need ? 'help needed' : 'no help needed'}, ${x.conf >= tau - 1e-9 ? 'flagged' : 'not flagged'}`).join('; ')}. Threshold tau ${f(tau, 2)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <VRule c={c} x={tau} series="lib-c3" dashed={false} width={2.25} />
              {MOMENTS.map((x, i) => {
                const flagged = x.conf >= tau - 1e-9
                const series = x.need ? 'var(--lib-c1)' : 'var(--lib-c2)'
                const row = x.need ? 2 : 1
                return (
                  <g key={i}>
                    {x.need ? (
                      <circle cx={c.sx(x.conf)} cy={c.sy(row)} r={7} style={{ fill: flagged ? series : 'var(--color-paper)', stroke: series }} strokeWidth={2.25} />
                    ) : (
                      <rect x={c.sx(x.conf) - 6.5} y={c.sy(row) - 6.5} width={13} height={13} style={{ fill: flagged ? series : 'var(--color-paper)', stroke: series }} strokeWidth={2.25} />
                    )}
                  </g>
                )
              })}
              <Lbl c={c} at={[0.01, 2]} dy={-14} series="lib-c1" bold size={11}>
                help needed
              </Lbl>
              <Lbl c={c} at={[0.01, 1]} dy={24} series="lib-c2" bold size={11}>
                not needed
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'circle: help needed (yes)' },
          { series: 'lib-c2', text: 'square: no help needed' },
          { series: 'lib-c3', text: 'threshold tau; filled marks are flagged (confidence at least tau)' },
        ]}
      />
      <p className="label-mono mb-1 mt-5 text-ink-muted">Utility of flagging the top m moments (m = 0 to 10)</p>
      <ChartPlot
        x={[-0.5, 10.5]}
        y={[uMin - span * 0.12, uMax + span * 0.12]}
        xTicks={[0, 2, 4, 6, 8, 10]}
        yTicks={[uMin, 0, uMax].filter((v, i, a) => a.indexOf(v) === i)}
        yFormat={(v) => f(v, 1)}
        xLabel="moments flagged m"
        height={(w) => Math.round(Math.min(260, Math.max(190, w * 0.42)))}
        label={`Utility for flagging the top m moments, m = 0 to 10: ${bars.map((b, i) => `m ${i} ${f(b, 3)}`).join(', ')}. Current m ${cm.flagged}. Best m ${best.m} with utility ${f(best.u, 3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Seg c={c} a={[-0.5, 0]} b={[10.5, 0]} series="muted" width={1.25} />
            {bars.map((b, i) => {
              const on = i === cm.flagged
              const x0 = c.sx(i - 0.38)
              const x1 = c.sx(i + 0.38)
              const y0 = c.sy(0)
              const y1 = c.sy(b)
              return <rect key={i} x={x0} y={Math.min(y0, y1)} width={x1 - x0} height={Math.max(1, Math.abs(y1 - y0))} style={{ fill: 'var(--lib-c3)', fillOpacity: on ? 0.7 : 0.2, stroke: 'var(--lib-c3)' }} strokeWidth={on ? 3 : 1} />
            })}
          </g>
        )}
      </ChartPlot>
      {allZero ? <StatusLine>All utilities are zero; choose positive costs.</StatusLine> : null}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-0 border-collapse text-center text-sm text-ink">
          <caption className="sr-only">Confusion matrix at the current threshold</caption>
          <thead>
            <tr>
              <th className="border border-line-strong p-1.5" />
              <th scope="col" className="border border-line-strong p-1.5">
                flagged
              </th>
              <th scope="col" className="border border-line-strong p-1.5">
                not flagged
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="border border-line-strong p-1.5 text-left">
                help needed
              </th>
              <td className="border border-line-strong p-1.5">TP {cm.tp}</td>
              <td className="border border-line-strong p-1.5">FN {cm.fn}</td>
            </tr>
            <tr>
              <th scope="row" className="border border-line-strong p-1.5 text-left">
                not needed
              </th>
              <td className="border border-line-strong p-1.5">FP {cm.fp}</td>
              <td className="border border-line-strong p-1.5">TN {cm.tn}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Flagged moments" value={String(cm.flagged)} />
          <Stat label="Precision" value={f3(m.precision)} />
          <Stat label="Recall" value={f3(m.recall)} />
          <Stat label="F1" value={f3(m.f1)} />
          <Stat label="Utility" value={f(u, 3)} emphasis />
          <Stat label="Best utility over all thresholds" value={f(best.u, 3)} sub={`flagging the top ${best.m} moments`} />
          <Stat label="Never interrupting" value={f(never, 3)} />
          <Stat label="Always interrupting" value={f(always, 3)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch17Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f17-1':
      return <F171 />
    case 'f17-2':
      return <F172 />
    case 'f17-3':
      return <F173 />
    case 'f17-4':
      return <F174 />
    case 'i17-1':
      return <I171 />
    case 'i17-2':
      return <I172 />
    default:
      return null
  }
}
