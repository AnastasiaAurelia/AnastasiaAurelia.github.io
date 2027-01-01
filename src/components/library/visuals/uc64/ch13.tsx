import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Seg, Trace, VRule, ClipBox, f, roleColour, thousands, type Role } from './shared'
import { Card } from './blocks'
import { Link } from './eval-blocks'
import { StatusLine, Swatch, tint } from './marks'
import { CAP_DEFAULT, TASK_TURNS, TOKENS_DEFAULT, capStats, gapStats, meanTurnsCurve, scoreStairs } from './math-ch13'

/* ───────────────────────── f13-1 ───────────────────────── */

function F131() {
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="One rollout of an agent task: the request enters once, the agent and environment alternate, the stopping rule watches, and the scorer acts once at the end."
      evidence={['SYNTHESIS']}
      note="Time runs from the top (narrow screens) or the left (wide screens). The agent and environment exchange actions and observations until the stopping rule fires; the scorer then reads the final state once. Each of the four parts changes the score if you change it."
    >
      <div className="@container" role="img" aria-label="Task rollout: request, agent and environment loop watched by a stopping rule, scorer reading the final state and producing a reward between 0 and 1. The agent's own account of what it did is not graded by default.">
        <Card role="c3" dashed className="mx-auto max-w-xl text-center">
          <p className="font-semibold">Stopping rule</p>
          <p>turn cap T_max, time or cost budget, or the agent submits</p>
        </Card>
        <p aria-hidden className="mx-auto h-4 w-0 border-l-2 border-dashed" style={{ borderColor: roleColour('c3') }} />
        <div className="grid grid-cols-1 items-stretch @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,2.4fr)_auto_minmax(0,1fr)]">
          <Card role="c1" title="Request q" className="flex flex-col justify-center text-center">
            <p className="text-ink-muted">the task, given once</p>
          </Card>
          <Link label="once, at start" role="c1" />
          <div className="min-w-0 rounded-sm border-2 border-dashed p-2" style={{ borderColor: roleColour('c3') }}>
            <div className="grid grid-cols-1 gap-1 @min-[30rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @min-[30rem]:items-stretch">
              <Card role="c2" title="Agent (model + scaffold)" className="flex flex-col justify-center text-center">
                <p className="text-ink-muted">chooses the next action</p>
              </Card>
              <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center text-xs leading-tight text-ink-muted">
                <span>
                  <span aria-hidden className="text-lg" style={{ color: roleColour('c2') }}>
                    ⇄
                  </span>
                </span>
                <span>action →</span>
                <span>← observation + new state</span>
                <span className="font-semibold text-ink">↻ repeat for many turns</span>
              </div>
              <Card role="c2" title="Environment E" className="flex flex-col justify-center text-center">
                <p className="text-ink-muted">start state s0, tools, rules</p>
              </Card>
            </div>
          </div>
          <Link label="final state s_final" role="c4" thick />
          <div className="flex min-w-0 flex-col gap-2">
            <Card role="c4" title="Scorer R" className="text-center">
              <p className="text-ink-muted">reads the final state once</p>
            </Card>
            <p className="rounded-full border-2 px-3 py-2 text-center font-mono text-sm text-ink" style={{ borderColor: roleColour('c4') }}>
              reward r in [0, 1]
            </p>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm leading-snug text-ink">
          <span aria-hidden className="mt-0.5 shrink-0 text-lg font-black" style={{ color: roleColour('c1') }}>
            ⊘
          </span>
          <span>
            <span className="font-semibold">Agent → scorer, crossed out:</span> the agent&apos;s own account of what it did is not graded by default; the scorer looks at the world the agent left behind.
          </span>
        </p>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">request</Swatch>
        <Swatch role="c2">agent and environment loop</Swatch>
        <Swatch role="c3">stopping rule</Swatch>
        <Swatch role="c4">scorer</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

interface FileRow {
  path: string
  indent?: boolean
  agent: { text: string; on: boolean }
  grading: { text: string; role: Role | null }
  part: string
}
const FILES: FileRow[] = [
  { path: 'task.toml', agent: { text: 'partly (execution settings)', on: true }, grading: { text: 'yes (settings)', role: 'c4' }, part: 'stopping rule + metadata' },
  { path: 'instruction.md', agent: { text: 'yes', on: true }, grading: { text: 'no', role: null }, part: 'request' },
  { path: 'environment/Dockerfile', agent: { text: 'builds the machine', on: true }, grading: { text: 'no', role: null }, part: 'environment' },
  { path: 'environment/humaneval_0.py', agent: { text: 'yes', on: true }, grading: { text: 'no', role: null }, part: 'environment (initial asset)' },
  { path: 'tests/test.sh', agent: { text: 'no', on: false }, grading: { text: 'yes', role: 'c4' }, part: 'scorer' },
  { path: 'tests/test_outputs.py', agent: { text: 'no', on: false }, grading: { text: 'yes', role: 'c4' }, part: 'scorer' },
  { path: 'solution/solve.sh', agent: { text: 'no', on: false }, grading: { text: 'only the oracle run uses it', role: 'c3' }, part: 'not part of the tuple (oracle)' },
]

function Cell({ role, label, children }: { role: Role | null; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 border-t border-line px-2 py-1.5 text-sm leading-snug text-ink @min-[40rem]:border-t-0" style={role ? { background: tint(role, 20) } : undefined}>
      <span className="mr-1 text-xs text-ink-muted @min-[40rem]:hidden">{label}:</span>
      {children}
    </div>
  )
}

function F132() {
  return (
    <Fig
      id="f13-2"
      number="13.2"
      title="Where each file of the humaneval-0 task sits in the 4-tuple, and who can see it when."
      evidence={['SYNTHESIS']}
      note="The agent works with the instruction and the machine built from the Dockerfile. The tests are brought in after the agent stops, and the solution is used only to prove the task is solvable."
    >
      <div className="@container" role="img" aria-label={`Files of the humaneval-0 task. ${FILES.map((r) => `${r.path}: agent sees it: ${r.agent.text}; grading: ${r.grading.text}; tuple part: ${r.part}`).join(". ")}.`}>
        <div role="row" className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-x-2 border-b-2 border-line-strong pb-1 text-xs font-semibold text-ink @min-[40rem]:grid">
          <span role="columnheader">File</span>
          <span role="columnheader">Agent can see it during the run</span>
          <span role="columnheader">Used at grading time</span>
          <span role="columnheader">Tuple part</span>
        </div>
        {FILES.map((r) => (
          <div key={r.path} role="row" className="mt-2 grid grid-cols-1 gap-x-2 rounded-sm border border-line @min-[40rem]:mt-0 @min-[40rem]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] @min-[40rem]:rounded-none @min-[40rem]:border-0 @min-[40rem]:border-b">
            <div role="rowheader" className="min-w-0 px-2 py-1.5 font-mono text-sm font-semibold text-ink [overflow-wrap:anywhere]">
              {r.path}
            </div>
            <Cell role={r.agent.on ? 'c1' : null} label="Agent sees it">
              {r.agent.text}
            </Cell>
            <Cell role={r.grading.role} label="Grading">
              {r.grading.text}
            </Cell>
            <Cell role={null} label="Tuple part">
              {r.part}
            </Cell>
          </div>
        ))}
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">visible to the agent</Swatch>
        <Swatch role="c4">grading only</Swatch>
        <Swatch role="c3">oracle only</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

const T_MAX = 60
const FINITE_TURNS = TASK_TURNS.filter((t) => Number.isFinite(t))
const TURNS_SCALE = 30

function I131() {
  const [T, setT] = useState(CAP_DEFAULT)
  const [tok, setTok] = useState(TOKENS_DEFAULT)
  const reset = () => {
    setT(CAP_DEFAULT)
    setTok(TOKENS_DEFAULT)
  }
  const s = capStats(T, tok)
  const stairs = useMemo(() => scoreStairs(T_MAX), [])
  const turnsCurve = useMemo(() => meanTurnsCurve(T_MAX).map(([x, v]) => [x, v / TURNS_SCALE] as [number, number]), [])
  const nothing = s.costPerSolved === null
  return (
    <Fig
      id="i13-1"
      number="13.3"
      kind="Interactive"
      title="The same agent scores 0.5, 0.7 or 0.9 depending on the turn cap, and costs more as the cap grows."
      note="The horizontal axis is the turn cap. The step curve is the score (left axis) and the smooth curve is the mean number of turns actually used (right axis). Between steps the score is flat while cost keeps rising. Dots along the bottom mark the turns each task needs."
    >
      <ControlGrid max={2}>
        <SliderField label="Turn cap T" unit="turns" value={T} min={1} max={60} step={1} format={(v) => String(v)} onChange={setT} />
        <SliderField label="Tokens per turn" unit="tokens" value={tok} min={500} max={10000} step={100} format={(v) => thousands(v)} onChange={setTok} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, T_MAX]}
          y={[-0.1, 1]}
          xTicks={(w) => (w < 430 ? [0, 20, 40, 60] : [0, 10, 20, 30, 40, 50, 60])}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          yFormat={(v) => f(v, 1)}
          xLabel="turn cap T (turns)"
          yLabel="score"
          padRight={44}
          height={(w) => Math.round(Math.min(380, Math.max(290, w * 0.7)))}
          label={`Score and mean turns used against the turn cap. At cap ${T}: score ${f(s.score, 2)}, ${s.solved} of 10 tasks solved, mean turns used ${f(s.meanTurns, 1)}. Ten dots mark the turns each task needs: ${FINITE_TURNS.join(', ')} and one task that is never solved.`}
        >
          {(c: ChartCtx) => (
            <g>
              {[0, 10, 20, 30].map((v) => (
                <text key={v} x={c.box.r + 6} y={c.sy(v / TURNS_SCALE) + 4} fontSize={11} style={{ fill: 'var(--lib-c2)' }}>
                  {v}
                </text>
              ))}
              <Trace pts={turnsCurve} c={c} series="lib-c2" width={2.5} />
              <Trace pts={stairs} c={c} series="lib-c1" width={3} />
              <VRule c={c} x={T} series="lib-ink" />
              <Seg c={c} a={[0, -0.05]} b={[T_MAX, -0.05]} series="muted" width={0.75} dotted />
              {FINITE_TURNS.map((t, i) => (
                <circle key={i} cx={c.sx(t)} cy={c.sy(-0.05)} r={4} style={{ fill: t <= T ? 'var(--lib-c1)' : 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={1.5} />
              ))}
              <polygon points={`${c.sx(T_MAX)},${c.sy(-0.05)} ${c.sx(T_MAX) - 8},${c.sy(-0.05) - 5} ${c.sx(T_MAX) - 8},${c.sy(-0.05) + 5}`} style={{ fill: 'var(--color-ink-muted)' }} />
              <Lbl c={c} at={[T_MAX, -0.05]} dx={-12} dy={-8} anchor="end" size={11}>
                never
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'score (left axis)' },
          { series: 'lib-c2', text: 'mean turns used (right axis, 0 to 30)' },
          { series: 'lib-ink', text: 'chosen cap' },
        ]}
      />
      <Reading items={['Filled dots are tasks solved at the chosen cap; open dots need more turns than the cap allows. The task marked "never" is not solved at any cap, so it always uses the full cap and never counts as solved.']} />
      {nothing ? <StatusLine tone="warn">No task solved at this cap: there is no cost per solved task.</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Score (solved / 10)" value={f(s.score, 2)} />
          <Stat label="Tasks solved" value={String(s.solved)} />
          <Stat label="Mean turns used" value={f(s.meanTurns, 1)} />
          <Stat label="Mean tokens per task" value={thousands(s.meanTokens)} />
          <Stat label="Cost per solved task (tokens)" value={nothing ? 'no task solved' : thousands(s.costPerSolved ?? 0)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

const N_DEFAULT = 100
const P1_DEFAULT = 0.7
const P2_DEFAULT = 0.67
const signed3 = (v: number): string => (v > 0 ? `+${f(v, 3)}` : f(v, 3))

function I132() {
  const [n, setN] = useState(N_DEFAULT)
  const [p1, setP1] = useState(P1_DEFAULT)
  const [p2, setP2] = useState(P2_DEFAULT)
  const reset = () => {
    setN(N_DEFAULT)
    setP1(P1_DEFAULT)
    setP2(P2_DEFAULT)
  }
  const g = gapStats(n, p1, p2)
  const verdict = g.within === null ? 'normal approximation unavailable: zero observed variance' : g.within ? 'gap within noise' : 'gap larger than noise at the 95% level'
  const bar = (c: ChartCtx, p: number, se: number, y: number, series: 'lib-c1' | 'lib-c2', name: string) => {
    const side = p < 0.2 ? 'start' : p > 0.8 ? 'end' : 'middle'
    return (
      <g>
        <ClipBox c={c}>
          <Seg c={c} a={[p - 1.96 * se, y]} b={[p + 1.96 * se, y]} series={series} width={3} />
          <Seg c={c} a={[p - 1.96 * se, y - 0.12]} b={[p - 1.96 * se, y + 0.12]} series={series} width={2} />
          <Seg c={c} a={[p + 1.96 * se, y - 0.12]} b={[p + 1.96 * se, y + 0.12]} series={series} width={2} />
        </ClipBox>
        <circle cx={c.sx(p)} cy={c.sy(y)} r={6} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={2} />
        <Lbl c={c} at={[p, y]} dy={-14} anchor={side} series={series} bold size={12}>
          {`${name} ${f(p, 2)}`}
        </Lbl>
      </g>
    )
  }
  return (
    <Fig
      id="i13-2"
      number="13.4"
      kind="Interactive"
      title="Is the gap between two scores larger than noise?"
      note="Bars show 95% error bars for each pass rate; the lower panel shows the gap and its interval, clipped at the edge of the panel. If the interval crosses zero, the data do not show which agent is better. The calculation treats the two runs as independent."
    >
      <ControlGrid max={3}>
        <SliderField label="Tasks per agent n" unit="tasks" value={n} min={20} max={5000} step={10} format={(v) => thousands(v)} onChange={setN} />
        <SliderField label="Pass rate of agent 1, p1" value={p1} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setP1} />
        <SliderField label="Pass rate of agent 2, p2" value={p2} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setP2} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 3]}
          xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          yTicks={[]}
          xFormat={(v) => f(v, 1)}
          xLabel="pass rate"
          height={(w) => Math.round(Math.min(220, Math.max(170, w * 0.4)))}
          label={`Pass rates with 95 percent error bars: agent 1 ${f(p1, 2)} plus or minus ${f(1.96 * g.se1, 3)}, agent 2 ${f(p2, 2)} plus or minus ${f(1.96 * g.se2, 3)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {bar(c, p1, g.se1, 2.1, 'lib-c1', 'Agent 1')}
              {bar(c, p2, g.se2, 0.9, 'lib-c2', 'Agent 2')}
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-2">
        <ChartPlot
          x={[-0.3, 0.3]}
          y={[0, 1]}
          xTicks={(w) => (w < 430 ? [-0.3, 0, 0.3] : [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3])}
          yTicks={[]}
          xFormat={(v) => (v === 0 ? '0' : `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}`)}
          xLabel="gap d = p1 − p2"
          height={(w) => Math.round(Math.min(170, Math.max(130, w * 0.3)))}
          label={`Gap d = ${f(g.d, 3)} with 95 percent interval from ${f(g.lo, 3)} to ${f(g.hi, 3)}. ${verdict}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <VRule c={c} x={0} series="lib-c4" dashed={false} width={2} />
              <ClipBox c={c}>
                <Seg c={c} a={[g.lo, 0.5]} b={[g.hi, 0.5]} series="lib-c3" width={3} />
                <Seg c={c} a={[g.lo, 0.35]} b={[g.lo, 0.65]} series="lib-c3" width={2} />
                <Seg c={c} a={[g.hi, 0.35]} b={[g.hi, 0.65]} series="lib-c3" width={2} />
              </ClipBox>
              {Math.abs(g.d) <= 0.3 ? <circle cx={c.sx(g.d)} cy={c.sy(0.5)} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={2} /> : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'agent 1 with 95% error bar' },
          { series: 'lib-c2', text: 'agent 2 with 95% error bar' },
          { series: 'lib-c3', text: 'gap d with 95% interval' },
          { series: 'lib-c4', text: 'zero gap' },
        ]}
      />
      <p role="status" className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm font-semibold text-ink">
        Verdict: {verdict}
      </p>
      {g.zeroVariance ? <StatusLine tone="warn">Zero observed variance: the normal approximation is unreliable at the extremes.</StatusLine> : null}
      {Math.abs(g.d) > 0.3 ? <StatusLine>The gap lies outside the plotted range of −0.3 to 0.3.</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="SE of agent 1" value={f(g.se1, 4)} />
          <Stat label="SE of agent 2" value={f(g.se2, 4)} />
          <Stat label="Gap d" value={signed3(g.d)} />
          <Stat label="SE of gap" value={f(g.seD, 4)} />
          <Stat label="z" value={g.z === null ? 'no value (zero variance)' : f(g.z, 3)} />
          <Stat label="Two-sided p-value" value={g.pValue === null ? 'no value (zero variance)' : f(g.pValue, 3)} />
          <Stat label="95% interval of the gap" value={`[${f(g.lo, 3)}, ${f(g.hi, 3)}]`} />
          <Stat label="Required n per agent" value={g.requiredN === null ? (Math.abs(g.d) < 1e-12 ? 'no gap to detect' : 'not defined (zero variance)') : thousands(g.requiredN)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131 />
    case 'f13-2':
      return <F132 />
    case 'i13-1':
      return <I131 />
    case 'i13-2':
      return <I132 />
    default:
      return null
  }
}
