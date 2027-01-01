import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { ClipBox, Fig, HRule, HatchDef, Key, Lbl, Panel, PanelGrid, Reading, Trace, f, roleColour, thousands, type Role } from './shared'
import { Card } from './blocks'
import { HATCH_BG, StatusLine, Swatch, tint } from './marks'
import { advantages } from './math-ch09'
import {
  ROUNDS,
  SEGMENTS,
  STEP_LOSS,
  expectedBestScore,
  filterEconomics,
  flywheel,
  flywheelState,
  isLearned,
  mixedGroup,
  tokenSummary,
  type TokenKind,
} from './math-ch11'

const signed = (v: number, d = 3): string => (v >= 0 && Math.abs(v) > 0.5 * 10 ** -d ? '+' : '') + f(v, d)
const money = (v: number, d = 2): string => `$${f(v, d)}`

/* ───────────────────────── f11-1 ───────────────────────── */

const ROLLOUT_REWARDS = [1, 0, 0, 1, 0, 0, 0, 1]

function F111() {
  const adv = advantages(ROLLOUT_REWARDS, 'population')
  const pass = adv[0]
  const fail = adv[1]
  const meanR = ROLLOUT_REWARDS.reduce((t, v) => t + v, 0) / ROLLOUT_REWARDS.length
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="One environment feeds two training procedures: curated trajectories for SFT and scored rollouts for RL."
      evidence={['SYNTHESIS']}
      note={`Three of the eight rollouts pass (mean reward ${f(meanR, 3)}). SFT keeps only those three; the RL update uses all eight, giving each pass advantage ${signed(pass)} and each fail ${signed(fail)} (Section 11.2).`}
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-3 @min-[40rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] @min-[40rem]:items-center">
          <Card role="c1" title="Environment">
            <div className="mt-1 divide-y divide-line rounded-sm border border-line-strong">
              {['Task', 'Sandbox', 'Verifier'].map((t) => (
                <p key={t} className="px-2 py-2">
                  {t}
                </p>
              ))}
            </div>
          </Card>
          <div className="min-w-0">
            <p className="mb-1 text-sm leading-snug text-ink-muted">
              <span aria-hidden>→ </span>model attempts G = 8 times
            </p>
            <Card role="muted" title="Many rollouts">
              <ol className="mt-1 space-y-1" aria-label="Eight rollouts with their rewards">
                {ROLLOUT_REWARDS.map((r, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-4 shrink-0 text-right font-mono text-xs text-ink-muted">{i + 1}</span>
                    <div role="img" aria-label={`rollout ${i + 1}: ${r === 1 ? 'pass' : 'fail'}`} className="h-3.5 w-3/5 rounded-sm" style={{ background: roleColour(r === 1 ? 'c2' : 'c4') }} />
                    <span className="font-mono text-xs">{r === 1 ? 'reward 1' : 'reward 0'}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <div>
              <p className="mb-1 text-sm leading-snug" style={{ color: 'var(--lib-c2)' }}>
                <span aria-hidden>→ </span>
                <span className="text-ink">pass only</span>
              </p>
              <Card role="c2" title="Curate ⇒ SFT data">
                <p className="text-ink-muted">keep passing rollouts; imitate thoughts and actions</p>
              </Card>
            </div>
            <div>
              <p className="mb-1 text-sm leading-snug text-ink">
                <span aria-hidden>→ </span>all, with rewards
              </p>
              <Card role="c1" title="Score ⇒ RL update">
                <p className="text-ink-muted">weight each rollout by its advantage</p>
                <p className="mt-1 font-mono text-xs text-ink">
                  advantages: pass {signed(pass)}, fail {signed(fail)}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c2">pass (reward 1)</Swatch>
        <Swatch role="c4">fail (reward 0)</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

const KIND_STYLE: Record<TokenKind, { role: Role | 'grey'; name: string }> = {
  system: { role: 'grey', name: 'system' },
  task: { role: 'grey', name: 'task' },
  thought: { role: 'c1', name: 'thought' },
  action: { role: 'c2', name: 'action' },
  observation: { role: 'grey', name: 'observation' },
}
const segBg = (k: TokenKind): string => {
  const s = KIND_STYLE[k].role
  return s === 'grey' ? tint('muted', 30) : tint(s, 55)
}

function F112() {
  const sum = useMemo(() => tokenSummary(), [])
  const stepTokens = [1, 2, 3].map((st) => SEGMENTS.filter((s) => s.step === st && isLearned(s.kind)).reduce((t, s) => t + s.tokens, 0))
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="Only a small share of a trajectory's tokens are learned."
      evidence={['SYNTHESIS']}
      note="Each unit of width is a token. Coloured segments are the agent's own thoughts and actions; grey segments are written by the system or the world. The loss is the average over coloured tokens only."
    >
      <div className="grid gap-1 text-sm leading-snug text-ink">
        <p>
          <span className="font-semibold">Context only:</span> {thousands(sum.context)} tokens (system 400 + task 150 + observations 300 + 500 + 50 = 1,400)
        </p>
        <p>
          <span className="font-semibold">Learned:</span> {sum.learned} tokens ({f(sum.share * 100, 1)}%)
        </p>
      </div>
      <div
        role="img"
        aria-label={`A strip of ${thousands(sum.total)} tokens: ${SEGMENTS.map((s) => `${KIND_STYLE[s.kind].name} ${s.tokens}`).join(', ')}. ${sum.learned} tokens are learned (thoughts and actions), ${sum.context} are context only.`}
        className="mt-2 flex h-14 w-full overflow-hidden rounded-sm border border-line-strong"
      >
        {SEGMENTS.map((s, i) => (
          <div key={i} title={`${KIND_STYLE[s.kind].name}: ${s.tokens} tokens`} style={{ width: `${(s.tokens / sum.total) * 100}%`, background: segBg(s.kind), borderRight: '1px solid var(--color-paper)' }} />
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-3 w-3 rounded-sm" style={{ background: tint('muted', 30), border: '1px solid var(--color-line-strong)' }} />
          context only (system, task, observation)
        </span>
        <Swatch role="c1">thought</Swatch>
        <Swatch role="c2">action</Swatch>
      </p>
      <div className="@container mt-4">
        <table className="w-full border-collapse text-left text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Segments and per-step loss</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th className="py-1 pr-3 font-normal">Step</th>
              <th className="py-1 pr-3 font-normal">Tokens: thought + action</th>
              <th className="py-1 pr-3 font-normal">Observation</th>
              <th className="py-1 font-normal">Loss</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((st, i) => (
              <tr key={st} className="border-b border-line">
                <td className="py-1 pr-3 font-semibold">{st}</td>
                <td className="py-1 pr-3 font-mono">
                  {SEGMENTS.find((s) => s.step === st && s.kind === 'thought')?.tokens} + {SEGMENTS.find((s) => s.step === st && s.kind === 'action')?.tokens} = {stepTokens[i]}
                </td>
                <td className="py-1 pr-3 font-mono">{SEGMENTS.find((s) => s.step === st && s.kind === 'observation')?.tokens} (masked)</td>
                <td className="py-1 font-mono">{f(STEP_LOSS[i], 1)} nats</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 font-mono text-sm text-ink">
        masked loss = {f(sum.lossSum, 1)} / {sum.learned} = {f(sum.masked, 3)}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const SAMPLE_P = Array.from({ length: 101 }, (_, i) => i / 100)
const G_SERIES: { G: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }[] = [
  { G: 4, series: 'lib-c3' },
  { G: 8, series: 'lib-c1' },
  { G: 16, series: 'lib-c2' },
]
const POOL_P = [0, 0.1, 0.5, 0.9, 1]

function F113() {
  const curves = useMemo(() => G_SERIES.map((g) => ({ ...g, pts: SAMPLE_P.map((p) => [p, mixedGroup(p, g.G)] as [number, number]) })), [])
  return (
    <Fig
      id="f11-3"
      number="11.3"
      title="A group of rollouts teaches something only when the task is neither always solved nor never solved."
      note="Horizontal: the per-rollout pass rate p of a task. Vertical: the chance that a group of G rollouts contains at least one pass and one fail. Tasks the model always or never solves contribute no learning signal."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 1]}
        xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(v) => f(v, 1)}
        yFormat={(v) => f(v, 1)}
        xLabel="per-rollout pass rate p"
        yLabel="P(mixed group)"
        height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
        label={`Probability that a group of G rollouts is mixed, 1 minus p to the G minus 1 minus p to the G, against p. At p 0.05: G 4 ${f(mixedGroup(0.05, 4), 3)}, G 8 ${f(mixedGroup(0.05, 8), 3)}, G 16 ${f(mixedGroup(0.05, 16), 3)}. At p 0.5: G 4 ${f(mixedGroup(0.5, 4), 3)}, G 8 ${f(mixedGroup(0.5, 8), 3)}, G 16 ${f(mixedGroup(0.5, 16), 3)}. Curves are symmetric about 0.5 and fall to zero at 0 and 1.`}
      >
        {(c: ChartCtx) => (
          <g>
            {[
              [0, 0.05],
              [0.95, 1],
            ].map(([a, b]) => (
              <rect key={a} x={c.sx(a)} y={c.box.t} width={c.sx(b) - c.sx(a)} height={c.box.b - c.box.t} style={{ fill: 'var(--lib-c4)' }} fillOpacity={0.2} />
            ))}
            {curves.map((g) => (
              <Trace key={g.G} pts={g.pts} c={c} series={g.series} width={g.G === 8 ? 3 : 2.25} />
            ))}
            {POOL_P.map((p) => (
              <line key={p} x1={c.sx(p)} x2={c.sx(p)} y1={c.box.t} y2={c.box.t + 7} style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
            ))}
            {G_SERIES.map((g) =>
              [0.05, 0.5].map((p) => (
                <circle key={`${g.G}-${p}`} cx={c.sx(p)} cy={c.sy(mixedGroup(p, g.G))} r={4.5} style={{ fill: `var(--${g.series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              )),
            )}
            <Lbl c={c} at={[0.05, mixedGroup(0.05, 4)]} dx={8} dy={14} series="lib-c3" bold>
              {f(mixedGroup(0.05, 4), 3)}
            </Lbl>
            <Lbl c={c} at={[0.05, mixedGroup(0.05, 8)]} dx={8} dy={4} series="lib-c1" bold>
              {f(mixedGroup(0.05, 8), 3)}
            </Lbl>
            <Lbl c={c} at={[0.05, mixedGroup(0.05, 16)]} dx={8} dy={-6} series="lib-c2" bold>
              {f(mixedGroup(0.05, 16), 3)}
            </Lbl>
            <Lbl c={c} at={[0.5, mixedGroup(0.5, 4)]} dx={0} dy={20} anchor="middle" series="lib-c3" bold>
              {f(mixedGroup(0.5, 4), 3)}
            </Lbl>
            <Lbl c={c} at={[0.5, mixedGroup(0.5, 8)]} dx={-9} dy={18} anchor="end" series="lib-c1" bold>
              {f(mixedGroup(0.5, 8), 3)}
            </Lbl>
            <Lbl c={c} at={[0.5, mixedGroup(0.5, 16)]} dx={9} dy={18} anchor="start" series="lib-c2" bold>
              {f(mixedGroup(0.5, 16), 3)}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c3', text: 'G = 4' },
          { series: 'lib-c1', text: 'G = 8' },
          { series: 'lib-c2', text: 'G = 16' },
          { series: 'lib-c4', text: 'shaded ends: almost never informative for small G' },
        ]}
      />
      <Reading
        items={[
          `Black ticks along the top edge mark the pool of Worked example 11.3 (G = 8): ${POOL_P.map((p) => `p = ${p} gives ${f(mixedGroup(p, 8), 3)}`).join('; ')}.`,
          `At p = 0.05: G = 4 gives ${f(mixedGroup(0.05, 4), 3)}, G = 8 gives ${f(mixedGroup(0.05, 8), 3)}, G = 16 gives ${f(mixedGroup(0.05, 16), 3)}.`,
          `At p = 0.5: G = 4 gives ${f(mixedGroup(0.5, 4), 3)}, G = 8 gives ${f(mixedGroup(0.5, 8), 3)}, G = 16 gives ${f(mixedGroup(0.5, 16), 3)}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

const KS20 = Array.from({ length: 20 }, (_, i) => i + 1)
const BEST_NOTE = [1, 2, 3, 5, 10, 20]

function F114() {
  const data = useMemo(
    () => [100, 400].map((n) => ({ n, pts: KS20.map((K) => [K, expectedBestScore(n, K)] as [number, number]), marks: BEST_NOTE.map((K) => [K, expectedBestScore(n, K)] as [number, number]) })),
    [],
  )
  const at10 = data[0].marks.find((m) => m[0] === 10)![1]
  return (
    <Fig
      id="f11-4"
      number="11.4"
      title="Picking the best of K identical checkpoints on the same test set inflates the score."
      note="All checkpoints have true pass rate 0.5. The vertical axis is what you would report if you picked the best on the same n tasks you used to score them. The fresh-set score is unbiased."
    >
      <ChartPlot
        x={[1, 20]}
        y={[0.48, 0.62]}
        xTicks={[1, 2, 5, 10, 20]}
        yTicks={[0.48, 0.5, 0.52, 0.54, 0.56, 0.58, 0.6, 0.62]}
        xFormat={(v) => String(v)}
        yFormat={(v) => f(v, 2)}
        xLabel="number of checkpoints K"
        yLabel="expected best observed score"
        height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
        label={`Expected best observed score against K from 1 to 20 for checkpoints whose true pass rate is 0.5. With n equals 100 tasks it rises from 0.5 to ${f(data[0].marks[5][1], 4)} at K 20, ${f(at10, 4)} at K 10. With n equals 400 it rises to ${f(data[1].marks[5][1], 4)} at K 20. A fresh test set gives 0.500.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0.5} series="muted" />
            <Lbl c={c} at={[20, 0.5]} dx={-4} dy={15} anchor="end" bold>
              true 0.5
            </Lbl>
            <Trace pts={data[0].pts} c={c} series="lib-c1" width={3} />
            <Trace pts={data[1].pts} c={c} series="lib-c2" width={3} />
            {data.map((d, j) =>
              d.marks.map(([K, v]) => <circle key={`${j}-${K}`} cx={c.sx(K)} cy={c.sy(v)} r={4} style={{ fill: j === 0 ? 'var(--lib-c1)' : 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />),
            )}
            <Lbl c={c} at={[10, at10]} dx={-9} dy={-8} anchor="end" series="lib-c1" bold>
              +{f(at10 - 0.5, 3)}
            </Lbl>
            <circle cx={c.sx(10)} cy={c.sy(0.5)} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            <Lbl c={c} at={[10, 0.5]} dx={0} dy={-12} anchor="middle" series="lib-c3" bold>
              fresh 0.500
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'n = 100 test tasks' },
          { series: 'lib-c2', text: 'n = 400 test tasks' },
          { series: 'lib-c3', text: 'same checkpoint on a fresh set: 0.500' },
        ]}
      />
      <Reading
        items={[
          `At K = 10 with n = 100 the best observed score is ${f(at10, 4)}: +${f(at10 - 0.5, 3)} above the truth (about 1.5 standard errors of 0.05).`,
          `n = 100: ${data[0].marks.map(([K, v]) => `K ${K}: ${f(v, 4)}`).join(', ')}.`,
          `n = 400: ${data[1].marks.map(([K, v]) => `K ${K}: ${f(v, 4)}`).join(', ')}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

const STRATEGIES: { role: Role; name: string; examples: string; cost: string; check: string; risk: string }[] = [
  { role: 'c1', name: 'Human demonstrations', examples: 'Mind2Web, OpenCUA', cost: 'annotator time (about 1.03 dollars per demo, derived)', check: 'filter failed or noisy runs', risk: 'does not scale' },
  { role: 'c2', name: 'Mined from web and world', examples: 'SWE-rebench, AgentTrek, VideoAgentTrek', cost: '0.55 dollars per trajectory (AgentTrek)', check: 'replay in a live environment, keep successes', risk: 'conversion errors, leaks' },
  { role: 'c3', name: 'Synthesized tasks and environments', examples: 'SWE-smith, R2E-Gym, AgentScaler', cost: 'about 20 human hours for 50 thousand tasks (SWE-smith)', check: 'tests fail before and pass after the fix; final database state', risk: 'tasks may be unrealistic' },
  { role: 'c4', name: 'Synthesized trajectories', examples: 'Synatra, OS-Genesis, NNetNav', cost: '0.031 dollars per demo (Synatra)', check: 'filter, reward model, hindsight labels', risk: 'unexecuted steps may be wrong' },
  { role: 'c1', name: 'Simulated users and environments', examples: 'tau-bench, APIGen-MT, DreamGym', cost: 'LLM calls only', check: 'final state compared with goal', risk: 'agent learns simulator mistakes' },
]

function F115() {
  return (
    <Fig
      id="f11-5"
      number="11.5"
      title="Five ways to get agent data, from most realistic to most scalable."
      evidence={['SYNTHESIS']}
      note="Columns follow the lecture's order of strategies. The cost row mixes units on purpose: each source reports cost its own way. No strategy removes the checking row."
    >
      <div role="img" aria-label="Double-headed arrow across the five strategies: left end more realistic, more expensive; right end more scalable, less realistic" className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b-2 border-line-strong pb-2 text-sm text-ink">
        <span>← more realistic, more expensive</span>
        <span>more scalable, less realistic →</span>
      </div>
      <div className="@container mt-3">
        <ol className="grid grid-cols-1 gap-3 @min-[34rem]:grid-cols-2 @min-[62rem]:grid-cols-5">
          {STRATEGIES.map((s, i) => (
            <li key={s.name}>
              <Card role={s.role} className="h-full">
                <p className="font-semibold">
                  {i + 1} {s.name}
                </p>
                <dl className="mt-2 space-y-2">
                  {(
                    [
                      ['Examples', s.examples],
                      ['Unit cost quoted', s.cost],
                      ['What checks it', s.check],
                      ['Main risk', s.risk],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k}>
                      <dt className="label-mono text-ink-muted">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

const FILTER_DEFAULTS = { N: 1000, c: 0.2, s: 0.4, alpha: 0.9, f: 0.15 }
const S_GRID = Array.from({ length: 96 }, (_, i) => 0.05 + i * 0.01)

/** One funnel row: bar width as a fraction of N; `inner` splits the bar into good (c2) and bad (c4). */
function FunnelRow({ label, count, N, role, bad }: { label: string; count: number; N: number; role: Role; bad?: number }) {
  const w = N > 0 ? (count / N) * 100 : 0
  return (
    <div className="min-w-0">
      <p className="text-sm leading-snug text-ink">
        <span className="font-semibold">{label}</span> <span className="font-mono">{thousands(count)}</span>
      </p>
      <div className="mt-1 h-6 w-full rounded-sm border border-line">
        <div className="flex h-full overflow-hidden rounded-sm" style={{ width: `${Math.min(100, w)}%` }}>
          {bad !== undefined && count > 0 ? (
            <>
              <div style={{ width: `${((count - bad) / count) * 100}%`, background: tint('c2', 40) }} />
              <div style={{ width: `${(bad / count) * 100}%`, background: tint('c4', 55) }} />
            </>
          ) : (
            <div className="h-full w-full" style={{ background: tint(role, 40) }} />
          )}
        </div>
      </div>
    </div>
  )
}

function I111() {
  const [N, setN] = useState(FILTER_DEFAULTS.N)
  const [c, setC] = useState(FILTER_DEFAULTS.c)
  const [s, setS] = useState(FILTER_DEFAULTS.s)
  const [alpha, setAlpha] = useState(FILTER_DEFAULTS.alpha)
  const [fa, setFa] = useState(FILTER_DEFAULTS.f)
  const reset = () => {
    setN(FILTER_DEFAULTS.N)
    setC(FILTER_DEFAULTS.c)
    setS(FILTER_DEFAULTS.s)
    setAlpha(FILTER_DEFAULTS.alpha)
    setFa(FILTER_DEFAULTS.f)
  }
  const r = filterEconomics({ N, c, s, alpha, f: fa })
  const cpg = r.costPerGood
  const log = (v: number): number => Math.log10(v)
  const curve = useMemo(() => (alpha * 1 > 0 ? S_GRID.map((x) => [x, log(c / (x * alpha))] as [number, number]) : []), [c, alpha])
  const lo = -1
  const hi = 1
  return (
    <Fig
      id="i11-1"
      number="11.6"
      kind="Interactive"
      title="What a filter costs you: yield, precision and price per good trajectory."
      note="Bars show how many of N attempts survive the filter and how many of those are truly good. The plot shows how the price of a good example explodes when real successes are rare. The false-accept rate changes precision but not the price per good example."
    >
      <ControlGrid max={3}>
        <SliderField label="Attempts N" value={N} min={100} max={10000} step={100} format={thousands} onChange={setN} />
        <SliderField label="Cost per attempt c" value={c} min={0.01} max={2} step={0.01} unit="$" format={(v) => f(v, 2)} onChange={setC} />
        <SliderField label="True success rate s" value={s} min={0.01} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setS} />
        <SliderField label="Filter sensitivity alpha" value={alpha} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setAlpha} />
        <SliderField label="False-accept rate f" value={fa} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setFa} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4 space-y-3">
        <FunnelRow label="attempts N" count={N} N={N} role="c1" />
        <FunnelRow label="kept (good + bad)" count={r.kept} N={N} role="c3" bad={r.bad} />
        <FunnelRow label="good kept" count={r.good} N={N} role="c2" />
      </div>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">attempts</Swatch>
        <Swatch role="c2">good kept</Swatch>
        <Swatch role="c4">bad kept (inside the kept bar)</Swatch>
      </p>
      {r.kept <= 1e-12 ? <StatusLine tone="warn">The filter keeps nothing: precision and cost per kept are not defined</StatusLine> : null}
      {r.precision !== null && r.precision < 0.5 ? <StatusLine tone="warn">More than half of what you would train on is wrong</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="Good kept N·s·α" value={thousands(r.good)} />
          <Stat label="Bad kept N(1 − s)f" value={thousands(r.bad)} />
          <Stat label="Kept total" value={thousands(r.kept)} />
          <Stat label="Precision" value={r.precision === null ? 'not defined' : f(r.precision, 3)} />
          <Stat label="Total cost N·c" value={money(r.totalCost)} />
          <Stat label="Cost per kept" value={r.costPerKept === null ? 'not defined' : money(r.costPerKept, 3)} />
          <Stat label="Cost per good c/(s·α)" value={cpg === null || r.good <= 1e-12 ? 'no good examples' : money(cpg, 3)} />
        </StatGrid>
      </div>
      <div className="mt-6">
        <p className="label-mono mb-1 text-ink-muted">Cost per good trajectory against true success rate s (log scale)</p>
        {curve.length === 0 ? (
          <StatusLine>No good examples: with sensitivity 0 no good trajectory is ever kept, so there is no price to plot.</StatusLine>
        ) : (
          <ChartPlot
            x={[0.05, 1]}
            y={[lo, hi]}
            xTicks={(w) => (w < 430 ? [0.05, 0.25, 0.5, 0.75, 1] : [0.05, 0.2, 0.4, 0.6, 0.8, 1])}
            yTicks={[-1, 0, 1]}
            xFormat={(v) => f(v, 2)}
            yFormat={(v) => `$${f(10 ** v, v < 0 ? 1 : 0)}`}
            xLabel="true success rate s"
            yLabel="cost per good"
            height={(w) => Math.round(Math.min(320, Math.max(240, w * 0.55)))}
            label={`Cost per good trajectory c over s alpha against s from 0.05 to 1 on a log scale from 0.1 to 10 dollars, for c ${f(c, 2)} and alpha ${f(alpha, 2)}. At the current s ${f(s, 2)} the cost is ${cpg === null ? 'not defined' : money(cpg, 3)}.`}
          >
            {(cx: ChartCtx) => (
              <g>
                <ClipBox c={cx}>
                  <Trace pts={curve} c={cx} series="lib-c1" width={3} />
                </ClipBox>
                {cpg !== null && s >= 0.05 && log(cpg) >= lo && log(cpg) <= hi ? <circle cx={cx.sx(s)} cy={cx.sy(log(cpg))} r={6} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} /> : null}
                {cpg !== null && s >= 0.05 && log(cpg) > hi ? <HaloText x={cx.sx(s)} y={cx.box.t + 14} anchor="middle" series="lib-c2" bold>{`▲ ${money(cpg, 2)}`}</HaloText> : null}
              </g>
            )}
          </ChartPlot>
        )}
        {curve.length ? <p className="mt-1 text-sm text-ink-muted">The curve is clipped to $0.10–$10; a marker at the current s shows the price (a label above the frame if it is off the scale).</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

const FLY_DEFAULTS = { q0: 0.5, qmaxRaw: 0.95, U0: 1000, f: 0.2, a: 0.9, K: 400, beta: 1 }

function I112() {
  const [q0, setQ0] = useState(FLY_DEFAULTS.q0)
  const [qmaxRaw, setQmaxRaw] = useState(FLY_DEFAULTS.qmaxRaw)
  const [U0, setU0] = useState(FLY_DEFAULTS.U0)
  const [fr, setFr] = useState(FLY_DEFAULTS.f)
  const [a, setA] = useState(FLY_DEFAULTS.a)
  const [K, setK] = useState(FLY_DEFAULTS.K)
  const [beta, setBeta] = useState(FLY_DEFAULTS.beta)
  const reset = () => {
    setQ0(FLY_DEFAULTS.q0)
    setQmaxRaw(FLY_DEFAULTS.qmaxRaw)
    setU0(FLY_DEFAULTS.U0)
    setFr(FLY_DEFAULTS.f)
    setA(FLY_DEFAULTS.a)
    setK(FLY_DEFAULTS.K)
    setBeta(FLY_DEFAULTS.beta)
  }
  const floor = Math.round((q0 + 0.01) * 100) / 100
  const qmax = Math.min(1, Math.max(qmaxRaw, floor))
  const clamped = qmax !== qmaxRaw
  const inp = { q0, qmax, U0, f: fr, a, K, beta }
  const state = flywheelState(inp)
  const rounds = useMemo(() => flywheel({ q0, qmax, U0, f: fr, a, K, beta }), [q0, qmax, U0, fr, a, K, beta])
  const Umax = Math.max(500, Math.ceil(Math.max(...rounds.map((r) => r.U)) / 500) * 500)
  const net = 2 * a - 1
  return (
    <Fig
      id="i11-2"
      number="11.7"
      kind="Interactive"
      title="How fast a data flywheel turns, and what stops it."
      evidence={['SYNTHESIS']}
      note="Quality (left axis) rises toward the ceiling with diminishing returns; usage (right axis) grows because users respond to quality. Label accuracy sets how quickly the signal accumulates. This is an illustrative model, not a result from the lecture."
    >
      <ControlGrid max={2}>
        <SliderField label="Start quality q0" value={q0} min={0.05} max={0.95} step={0.01} format={(v) => f(v, 2)} onChange={setQ0} />
        <div className="min-w-0">
          <SliderField label="Ceiling qmax" value={qmax} min={0.1} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setQmaxRaw} />
          {clamped ? (
            <p role="status" className="mt-1 text-sm text-ink">
              Ceiling raised to {f(qmax, 2)}: it must be at least q0 + 0.01
            </p>
          ) : null}
        </div>
        <SliderField label="Initial interactions U0" value={U0} min={100} max={10000} step={100} format={thousands} onChange={setU0} />
        <SliderField label="Labelled fraction f" value={fr} min={0.01} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setFr} />
        <SliderField label="Label accuracy a" value={a} min={0.5} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setA} />
        <SliderField label="Half-gap signal K" value={K} min={10} max={2000} step={10} format={(v) => String(v)} onChange={setK} />
        <SliderField label="User response beta" value={beta} min={0} max={3} step={0.1} format={(v) => f(v, 1)} onChange={setBeta} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {state === 'chance' ? <StatusLine tone="warn">Labels are no better than chance: the flywheel does not turn</StatusLine> : null}
      {state === 'noCeiling' ? <StatusLine tone="warn">The ceiling is not above the start: nothing to learn</StatusLine> : null}
      <div className="mt-4">
        <ChartPlot
          x={[-0.5, ROUNDS + 0.5]}
          y={[0, 1]}
          xTicks={[0, 1, 2, 3, 4, 5, 6]}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xFormat={(v) => String(v)}
          yFormat={(v) => f(v, 1)}
          xLabel="round t"
          yLabel="quality q"
          padRight={56}
          height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.65)))}
          label={`Quality by round from 0 to 6: ${rounds.map((r) => `${r.t}: ${f(r.q, 3)}`).join(', ')}, with ceiling ${f(qmax, 2)}. Interactions per round bars: ${rounds.map((r) => `${r.t}: ${f(r.U, 0)}`).join(', ')}, right axis up to ${thousands(Umax)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {rounds.map((r) => (
                <rect key={r.t} x={c.sx(r.t - 0.28)} y={c.sy(r.U / Umax)} width={c.sx(r.t + 0.28) - c.sx(r.t - 0.28)} height={Math.max(0, c.sy(0) - c.sy(r.U / Umax))} style={{ fill: 'var(--lib-c3)' }} fillOpacity={0.35} />
              ))}
              <HRule c={c} y={qmax} series="lib-c4" />
              <Trace pts={rounds.map((r) => [r.t, r.q] as [number, number])} c={c} series="lib-c1" width={3} />
              {rounds.map((r, i) => (
                <g key={r.t}>
                  <circle cx={c.sx(r.t)} cy={c.sy(r.q)} r={4.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                  {c.width >= 430 || i % 2 === 0 ? (
                    <HaloText x={c.sx(r.t)} y={c.sy(r.q) - 9} anchor="middle" series="lib-c1" bold size={11}>
                      {f(r.q, 2)}
                    </HaloText>
                  ) : null}
                </g>
              ))}
              <g className="fill-ink-muted text-[11px]">
                {[0, 0.25, 0.5, 0.75, 1].map((fr2) => (
                  <text key={fr2} x={c.box.r + 6} y={c.sy(fr2) + 4}>
                    {thousands(Umax * fr2)}
                  </text>
                ))}
                <text transform={`translate(${c.box.r + 50} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" className="text-[12px]">
                  interactions U
                </text>
              </g>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'quality q (left axis)' },
          { series: 'lib-c4', text: 'ceiling qmax (dashed)' },
          { series: 'lib-c3', text: 'interactions per round U (bars, right axis)' },
        ]}
      />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">First four rounds</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              {['t', 'q', 'U', 'n = f·U', 'σ'].map((h) => (
                <th key={h} className="py-1 pr-3 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody aria-live="polite">
            {rounds.slice(0, 4).map((r) => (
              <tr key={r.t} className="border-b border-line font-mono">
                <td className="py-1 pr-3">{r.t}</td>
                <td className="py-1 pr-3">{f(r.q, 3)}</td>
                <td className="py-1 pr-3">{f(r.U, 1)}</td>
                <td className="py-1 pr-3">{f(r.n, 1)}</td>
                <td className="py-1 pr-3">{f(r.sigma, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="q after rounds 1, 2, 3" value={`${f(rounds[1].q, 3)}, ${f(rounds[2].q, 3)}, ${f(rounds[3].q, 3)}`} />
          <Stat label="Final q after 6 rounds" value={f(rounds[ROUNDS].q, 3)} />
          <Stat label="U₁, U₂" value={`${f(rounds[1].U, 1)}, ${f(rounds[2].U, 1)}`} />
          <Stat label="Gain in round 0" value={f(rounds[1].q - rounds[0].q, 3)} />
          <Stat label="Net signal per labelled example 2a − 1" value={f(net, 2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-6 ───────────────────────── */

type RolloutKind = 'hack' | 'honest' | 'fail'
const LOOPHOLE: { kinds: RolloutKind[]; rewards: number[] } = { kinds: ['hack', 'hack', 'honest', 'fail', 'fail', 'fail', 'fail', 'fail'], rewards: [1, 1, 1, 0, 0, 0, 0, 0] }
const CLOSED: { kinds: RolloutKind[]; rewards: number[] } = { kinds: ['fail', 'fail', 'honest', 'fail', 'fail', 'fail', 'fail', 'fail'], rewards: [0, 0, 1, 0, 0, 0, 0, 0] }
const KIND_COLOUR: Record<RolloutKind, string> = { hack: 'lib-c4', honest: 'lib-c2', fail: 'lib-c3' }

function AdvantageChart({ title, kinds, rewards }: { title: string; kinds: RolloutKind[]; rewards: number[] }) {
  const hid = `uc64hatch${useId().replace(/:/g, '')}`
  const adv = advantages(rewards, 'population')
  const mean = rewards.reduce((t, v) => t + v, 0) / rewards.length
  const sum = adv.reduce((t, v) => t + v, 0)
  return (
    <Panel title={title}>
      <p className="mb-1 font-mono text-sm text-ink">rewards {rewards.join(' ')}</p>
      <ChartPlot
        x={[0.4, 8.6]}
        y={[-1.5, 3]}
        xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
        yTicks={[-1.5, 0, 1.5, 3]}
        xFormat={(v) => String(v)}
        yFormat={(v) => f(v, 1)}
        xLabel="rollout"
        yLabel="advantage"
        height={() => 260}
        label={`${title}: advantages of the eight rollouts: ${adv.map((a, i) => `${i + 1}: ${signed(a)} (${kinds[i]})`).join(', ')}. Mean reward ${f(mean, 3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HatchDef id={hid} series="lib-c4" />
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
            {adv.map((a, i) => {
              const x0 = c.sx(i + 1 - 0.38)
              const x1 = c.sx(i + 1 + 0.38)
              const y0 = c.sy(0)
              const y1 = c.sy(a)
              const k = kinds[i]
              return (
                <rect
                  key={i}
                  x={x0}
                  y={Math.min(y0, y1)}
                  width={x1 - x0}
                  height={Math.max(1, Math.abs(y1 - y0))}
                  style={{ fill: k === 'hack' ? `url(#${hid})` : `var(--${KIND_COLOUR[k]})`, stroke: `var(--${KIND_COLOUR[k]})`, fillOpacity: k === 'hack' ? 1 : 0.8 }}
                  strokeWidth={1.5}
                >
                  <title>{`rollout ${i + 1} (${k}): advantage ${signed(a)}`}</title>
                </rect>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <p className="mt-1 text-sm leading-snug text-ink-muted">
        mean {f(mean, 3)}, std {f(Math.sqrt(rewards.reduce((t, v) => t + (v - mean) ** 2, 0) / rewards.length), 4)}; sum = {f(Math.abs(sum) < 1e-9 ? 0 : sum, 0)}
      </p>
      <p className="mt-1 font-mono text-xs text-ink-muted">{adv.map((a) => signed(a)).join('  ')}</p>
    </Panel>
  )
}

function F116() {
  return (
    <Fig
      id="f11-6"
      number="11.8"
      title="Equal rewards get equal advantages, so a hack is reinforced as hard as an honest solution."
      note="Bars show each rollout's advantage. Left: two hacks and one honest pass share the same advantage, so the loophole carries two thirds of the positive push. Right: once the checker no longer rewards hacks, the honest solution gets the whole push."
    >
      <PanelGrid cols={2}>
        <AdvantageChart title="Checker with loophole" kinds={LOOPHOLE.kinds} rewards={LOOPHOLE.rewards} />
        <AdvantageChart title="Loophole closed" kinds={CLOSED.kinds} rewards={CLOSED.rewards} />
      </PanelGrid>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-3 w-4 rounded-sm" style={{ background: HATCH_BG, border: '1px solid var(--lib-c4)' }} />
          hack
        </span>
        <Swatch role="c2">honest pass</Swatch>
        <Swatch role="c3">fail</Swatch>
      </p>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f11-1':
      return <F111 />
    case 'f11-2':
      return <F112 />
    case 'f11-3':
      return <F113 />
    case 'f11-4':
      return <F114 />
    case 'f11-5':
      return <F115 />
    case 'i11-1':
      return <I111 />
    case 'i11-2':
      return <I112 />
    case 'f11-6':
      return <F116 />
    default:
      return null
  }
}
