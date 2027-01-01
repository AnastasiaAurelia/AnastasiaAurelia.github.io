import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Trace, VRule, HRule, f, roleColour, thousands, type Role } from './shared'
import { Card, DownArrow, HBarRow, Tag } from './blocks'
import { BarKey, ShareBars } from './eval-blocks'
import { ActionButton, StatusLine, Swatch, tint } from './marks'
import {
  GRADER_AXES,
  GRADER_SCORES,
  GRADER_WORDS,
  SWAP_DEFAULT,
  biasInSe,
  graderResult,
  groupValues,
  passAtK,
  passHatK,
  swapSe,
  swapStats,
  wilson,
  type SwapCounts,
} from './math-ch14'

/* ───────────────────────── f14-1 ───────────────────────── */

function MatrixCell({ role, name, count, note }: { role: Role; name: string; count: string; note?: string }) {
  return (
    <div className="min-w-0 rounded-sm border-2 px-2 py-2 text-sm leading-snug text-ink" style={{ borderColor: roleColour(role), background: tint(role, 12) }}>
      <p className="font-mono font-semibold">{name}</p>
      <p className="font-mono text-xs text-ink-muted">{count}</p>
      {note ? <p className="mt-1 text-xs text-ink-muted">{note}</p> : null}
    </div>
  )
}

function F141() {
  const L = graderResult(200, 120, 0.95, 0.2)
  const S = graderResult(200, 120, 0.8, 0.025)
  const r = (v: number) => String(Math.round(v))
  const dL = L.reported - 0.6
  const dS = S.reported - 0.6
  const sg = (v: number) => (v >= 0 ? `+${f(v, 2)}` : f(v, 2))
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="A grader's four verdicts, and how its two errors move the headline score in opposite directions."
      evidence={['SYNTHESIS']}
      note="Each bar is the pass rate a grader reports for the same agent. The dashed line is the true pass rate, which the graders cannot see. Leniency inflates the score; strictness deflates it."
    >
      <div className="@container">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] gap-2">
          <span />
          <p className="text-center text-xs font-semibold text-ink">Grader accepts</p>
          <p className="text-center text-xs font-semibold text-ink">Grader rejects</p>
          <p className="self-center text-xs font-semibold text-ink [writing-mode:vertical-rl] [text-orientation:mixed]">Truly correct</p>
          <MatrixCell role="c1" name="TP" count={`L ${r(L.tp)} · S ${r(S.tp)}`} note="correct, accepted" />
          <MatrixCell role="c2" name="FN" count={`L ${r(L.fn)} · S ${r(S.fn)}`} note="correct, rejected. tau-squared-bench: a better solution the grader did not anticipate" />
          <p className="self-center text-xs font-semibold text-ink [writing-mode:vertical-rl] [text-orientation:mixed]">Truly incorrect</p>
          <MatrixCell role="c2" name="FP" count={`L ${r(L.fp)} · S ${r(S.fp)}`} note="incorrect, accepted. SWE-bench: patch passes F2P tests but fails unregistered P2P tests" />
          <MatrixCell role="c1" name="TN" count={`L ${r(L.tn)} · S ${r(S.tn)}`} note="incorrect, rejected" />
        </div>
        <p className="mt-2 text-xs text-ink-muted">Counts are for the 200-task benchmark with 120 truly correct tasks (L = Grader L, S = Grader S).</p>
        <p className="label-mono mb-2 mt-5 text-ink-muted">Reported pass rate</p>
        <ShareBars
          total={1}
          ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          marker={{ at: 0.6, label: 'true rate 0.60' }}
          ariaLabel={`Reported pass rate for the same agent: Grader L reports ${f(L.reported, 2)} (${sg(dL)} against the true rate 0.60); Grader S reports ${f(S.reported, 2)} (${sg(dS)}).`}
          rows={[
            { label: 'Grader L: sensitivity 0.95, false-positive rate 0.20 (accepts 114 + 16 = 130)', segs: [{ n: L.reported, role: 'c3' }], end: `${f(L.reported, 2)}\n${sg(dL)}` },
            { label: 'Grader S: sensitivity 0.80, false-positive rate 0.025 (accepts 96 + 2 = 98)', segs: [{ n: S.reported, role: 'c4' }], end: `${f(S.reported, 2)}\n${sg(dS)}` },
          ]}
        />
      </div>
      <BarKey
        items={[
          { role: 'c3', text: 'Grader L (lenient)' },
          { role: 'c4', text: 'Grader S (strict)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

const GRADER_ROLES: { name: 'Code' | 'Human' | 'LM judge'; role: Role }[] = [
  { name: 'Code', role: 'c1' },
  { name: 'Human', role: 'c2' },
  { name: 'LM judge', role: 'c3' },
]
const DOT_LEFT = ['10%', '50%', '90%']

function F142() {
  const summary = GRADER_AXES.map((a, i) => `${a}: ${GRADER_ROLES.map((g) => `${g.name} ${GRADER_SCORES[g.name][i]}`).join(', ')}`).join('; ')
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="The three grader types compared on six axes."
      evidence={['SYNTHESIS']}
      note="Axes are scored from the lecture's qualitative table, 1 (worst) to 3 (best); cost is plotted as cost-efficiency so that larger is better on every axis."
    >
      <div className="@container">
        <div role="img" aria-label={`Grouped dot chart, scores 1 (worst) to 3 (best). ${summary}.`} className="grid grid-cols-1 gap-x-8 gap-y-4 @min-[36rem]:grid-cols-2">
          {GRADER_AXES.map((axis, ai) => (
            <div key={axis} className="min-w-0">
              <p className="text-sm font-semibold text-ink">{axis === 'Cost' ? 'Cost-efficiency' : axis}</p>
              <div className="relative mt-1 h-[3.25rem] border-b border-l border-line-strong">
                {[0, 1, 2].map((v) => (
                  <span key={v} aria-hidden className="absolute top-0 bottom-0 border-l border-dotted border-line" style={{ left: DOT_LEFT[v] }} />
                ))}
                {GRADER_ROLES.map((g, gi) => (
                  <span
                    key={g.name}
                    aria-hidden
                    className="absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2"
                    style={{ left: DOT_LEFT[GRADER_SCORES[g.name][ai] - 1], top: `${gi * 1.05 + 0.2}rem`, background: roleColour(g.role), borderColor: 'var(--color-paper)' }}
                  />
                ))}
              </div>
              <p className="mt-1 flex justify-between text-xs text-ink-muted">
                <span>1 {GRADER_WORDS[ai][0]}</span>
                <span>2</span>
                <span>3 {GRADER_WORDS[ai][1]}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        {GRADER_ROLES.map((g) => (
          <Swatch key={g.name} role={g.role}>
            {g.name}
          </Swatch>
        ))}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f14-3 and i14-1: stacked bars ───────────────────────── */

const SEG_ROLE = { aa: 'c1', bb: 'c2', first: 'c3', second: 'c4' } as const

function positionRows(c: SwapCounts, n: number, swap: number) {
  const pct = (v: number) => `${f((v / n) * 100, 1)}%`
  return [
    {
      label: 'A shown first',
      segs: [
        { n: c.aa, role: SEG_ROLE.aa, text: String(c.aa) },
        { n: c.first, role: SEG_ROLE.first, text: String(c.first) },
        { n: c.bb, role: SEG_ROLE.bb, text: String(c.bb) },
        { n: c.second, role: SEG_ROLE.second, text: String(c.second) },
      ],
      end: pct(c.aa + c.first),
    },
    {
      label: 'B shown first',
      segs: [
        { n: c.aa, role: SEG_ROLE.aa, text: String(c.aa) },
        { n: c.second, role: SEG_ROLE.second, text: String(c.second) },
        { n: c.bb, role: SEG_ROLE.bb, text: String(c.bb) },
        { n: c.first, role: SEG_ROLE.first, text: String(c.first) },
      ],
      end: pct(c.aa + c.second),
    },
    {
      label: 'Swap protocol (a win only if both orders agree; ties count one half)',
      segs: [
        { n: c.aa, role: SEG_ROLE.aa, text: String(c.aa) },
        { n: c.first + c.second, role: 'muted' as Role, hatch: true, text: `ties ${c.first + c.second}` },
        { n: c.bb, role: SEG_ROLE.bb, text: String(c.bb) },
      ],
      end: f(swap, 3),
    },
  ]
}

const POSITION_KEY: { role: Role; text: string; hatch?: boolean }[] = [
  { role: 'c1', text: 'A chosen in both orders' },
  { role: 'c2', text: 'B chosen in both orders' },
  { role: 'c3', text: 'first-shown chosen in both orders' },
  { role: 'c4', text: 'second-shown chosen in both orders' },
  { role: 'muted', text: 'tie (swap protocol)', hatch: true },
]

function F143() {
  const c = SWAP_DEFAULT
  const s = swapStats(c)
  if (!s) return null
  return (
    <Fig
      id="f14-3"
      number="14.3"
      title="The same judge gives 70% or 45% depending only on which answer is shown first."
      note="Each bar covers the same 200 prompts. Position-driven verdicts change sides when the order changes; consistent verdicts do not. The dashed line is the swap-protocol score, 0.575."
    >
      <ShareBars
        total={s.n}
        marker={{ at: s.swap, label: `swap score ${f(s.swap, 3)}` }}
        ariaLabel="Three stacked bars over the same 200 prompts. A shown first: A wins 140 (70 percent). B shown first: A wins 90 (45 percent). Swap protocol: A wins 70, ties 90, B wins 40, score 0.575."
        rows={positionRows(c, s.n, s.swap)}
      />
      <BarKey items={POSITION_KEY} />
    </Fig>
  )
}

function I141() {
  const [c, setC] = useState<SwapCounts>(SWAP_DEFAULT)
  const [mult, setMult] = useState(1)
  const reset = () => {
    setC(SWAP_DEFAULT)
    setMult(1)
  }
  const set = (k: keyof SwapCounts) => (v: number) => setC((p) => ({ ...p, [k]: v }))
  const s = swapStats(c)
  const nEff = s ? s.n * mult : 0
  const dist = s ? biasInSe(s, mult) : null
  return (
    <Fig
      id="i14-1"
      number="14.4"
      kind="Interactive"
      title="Position-bias lab: how much of a pairwise result is the judge's order preference?"
      note="Counts are prompts of each verdict type. Changing the position-driven counts moves the single-order win rates but only changes the swap score through the number of ties."
    >
      <ControlGrid max={3}>
        <SliderField label="A chosen in both orders (n_AA)" unit="prompts" value={c.aa} min={0} max={200} step={1} format={(v) => String(v)} onChange={set('aa')} />
        <SliderField label="B chosen in both orders (n_BB)" unit="prompts" value={c.bb} min={0} max={200} step={1} format={(v) => String(v)} onChange={set('bb')} />
        <SliderField label="First-shown chosen in both orders (n_F)" unit="prompts" value={c.first} min={0} max={200} step={1} format={(v) => String(v)} onChange={set('first')} />
        <SliderField label="Second-shown chosen in both orders (n_S)" unit="prompts" value={c.second} min={0} max={200} step={1} format={(v) => String(v)} onChange={set('second')} />
        <SliderField label="Sample size multiplier" unit="×" value={mult} min={1} max={100} step={1} format={(v) => String(v)} onChange={setMult} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {s ? (
        <>
          <div className="mt-4">
            <ShareBars
              total={s.n}
              marker={{ at: s.swap, label: `swap score ${f(s.swap, 3)}` }}
              ariaLabel={`Stacked bars over ${s.n} prompts. A shown first: A wins ${f(s.aFirst * 100, 1)} percent. B shown first: A wins ${f(s.aSecond * 100, 1)} percent. Swap score ${f(s.swap, 3)}.`}
              rows={positionRows(c, s.n, s.swap)}
            />
            <BarKey items={POSITION_KEY} />
          </div>
          {s.inconsistency > 0.3 ? <StatusLine tone="warn">Judge is unreliable on this task: positions decide a large share of verdicts</StatusLine> : null}
          <div className="mt-4">
            <StatGrid cols={3}>
              <Stat label="A-first win rate" value={`${f(s.aFirst * 100, 1)}%`} />
              <Stat label="A-second win rate" value={`${f(s.aSecond * 100, 1)}%`} />
              <Stat label="First-shown pick rate" value={`${f(s.firstPick * 100, 1)}%`} />
              <Stat label="Swap score" value={f(s.swap, 3)} />
              <Stat label="Inconsistency rate" value={`${f(s.inconsistency * 100, 1)}%`} />
              <Stat
                label={`A-first rate from the swap score, in SE at N = ${thousands(nEff)}`}
                value={dist === null ? 'standard error is 0: all verdicts agree' : `${f(Math.abs(dist), 1)} standard errors`}
                sub={dist === null ? undefined : `SE of the swap score ${f(swapSe(s.swap, nEff), 4)}`}
              />
            </StatGrid>
          </div>
        </>
      ) : (
        <StatusLine tone="warn">Enter at least one prompt</StatusLine>
      )}
    </Fig>
  )
}

/* ───────────────────────── f14-4 ───────────────────────── */

const K4 = [1, 2, 3, 4]
const K8 = [1, 2, 3, 4, 5, 6, 7, 8]

function F144() {
  const a = useMemo(
    () => ({
      at: K4.map((k) => [k, passAtK(4, 2, k)] as [number, number]),
      hat: K4.map((k) => [k, passHatK(4, 2, k)] as [number, number]),
      b: K4.map((k) => [k, 0.5] as [number, number]),
    }),
    [],
  )
  const ind = useMemo(
    () => ({
      at: K8.map((k) => [k, 1 - 0.2 ** k] as [number, number]),
      hat: K8.map((k) => [k, 0.8 ** k] as [number, number]),
    }),
    [],
  )
  return (
    <Fig
      id="f14-4"
      number="14.5"
      title="pass@k and pass^k diverge as k grows, unless the agent is perfectly consistent."
      note="Solid lines are pass@k (at least one of k succeeds) and dashed lines are pass^k (all k succeed). Both agents average 0.5 at k = 1. The gap between the lines is the share of success that depends on luck."
    >
      <p className="label-mono mb-1 text-ink-muted">Left: two agents, n = 4 trials per task</p>
      <ChartPlot
        x={[1, 4]}
        y={[0, 1]}
        xTicks={K4}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xFormat={(v) => String(v)}
        yFormat={(v) => f(v, 2)}
        xLabel="k"
        yLabel="probability"
        padRight={24}
        height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.6)))}
        label="Agent A with 2 successes in 4 trials on every task: pass@k is 0.5, 0.833, 1, 1 and pass^k is 0.5, 0.167, 0, 0 for k from 1 to 4. Agent B with half the tasks always solved and half never solved: both metrics are 0.5 at every k."
      >
        {(c: ChartCtx) => {
          const top = a.at.map(([x, y]) => `${c.sx(x)},${c.sy(y)}`)
          const bottom = [...a.hat].reverse().map(([x, y]) => `${c.sx(x)},${c.sy(y)}`)
          return (
            <g>
              <polygon points={[...top, ...bottom].join(' ')} style={{ fill: 'var(--lib-c1)' }} fillOpacity={0.14} />
              <Trace pts={a.b} c={c} series="lib-c2" width={3} />
              <Trace pts={a.at} c={c} series="lib-c1" width={2.5} />
              <Trace pts={a.hat} c={c} series="lib-c1" width={2.5} dashed />
              {a.at.map(([x, y]) => (
                <circle key={`t${x}`} cx={c.sx(x)} cy={c.sy(y)} r={4} style={{ fill: 'var(--lib-c1)' }} />
              ))}
              {a.hat.map(([x, y]) => (
                <circle key={`h${x}`} cx={c.sx(x)} cy={c.sy(y)} r={4} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={2} />
              ))}
              <Lbl c={c} at={[1.65, 0.64]} anchor="middle" series="lib-c1" bold>
                luck
              </Lbl>
              <Lbl c={c} at={[3.5, 0.5]} dy={-8} anchor="middle" series="lib-c2" bold size={11}>
                B
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Agent A: 2 of 4 on every task' },
          { series: 'lib-c2', text: 'Agent B: half always, half never (both metrics coincide)' },
        ]}
      />
      <p className="label-mono mb-1 mt-5 text-ink-muted">Right: independent attempts with p = 0.8</p>
      <ChartPlot
        x={[1, 8]}
        y={[0, 1.08]}
        xTicks={K8}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xFormat={(v) => String(v)}
        yFormat={(v) => f(v, 2)}
        xLabel="k"
        yLabel="probability"
        padRight={24}
        height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.6)))}
        label={`Independent attempts with success probability 0.8: pass@k = 1 − 0.2^k and pass^k = 0.8^k. At k = 1 both are 0.800; at k = 3 pass@k is ${f(ind.at[2][1], 3)} and pass^k is ${f(ind.hat[2][1], 3)}; at k = 8 pass@k is ${f(ind.at[7][1], 3)} and pass^k is ${f(ind.hat[7][1], 3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Trace pts={ind.at} c={c} series="lib-c3" width={2.5} />
            <Trace pts={ind.hat} c={c} series="lib-c3" width={2.5} dashed />
            {[0, 2, 7].map((i) => (
              <g key={i}>
                <circle cx={c.sx(K8[i])} cy={c.sy(ind.at[i][1])} r={4.5} style={{ fill: 'var(--lib-c3)' }} />
                {i > 0 ? <circle cx={c.sx(K8[i])} cy={c.sy(ind.hat[i][1])} r={4.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c3)' }} strokeWidth={2} /> : null}
                <Lbl c={c} at={[K8[i], ind.at[i][1]]} dx={i === 7 ? -8 : 8} dy={i === 0 ? -10 : i === 7 ? 17 : -8} anchor={i === 7 ? 'end' : 'start'} series="lib-c3" bold size={11}>
                  {f(ind.at[i][1], 3)}
                </Lbl>
                {i > 0 ? (
                  <Lbl c={c} at={[K8[i], ind.hat[i][1]]} dx={i === 7 ? -8 : 8} dy={i === 7 ? -8 : 16} anchor={i === 7 ? 'end' : 'start'} series="lib-c3" bold size={11}>
                    {f(ind.hat[i][1], 3)}
                  </Lbl>
                ) : null}
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Reading items={['Solid line with filled dots: pass@k. Dashed line with open dots: pass^k. At k = 1 the two coincide at 0.800.']} />
    </Fig>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

const PRESET_A = { n: 4, k: 2, c1: 2, c2: 2, w: 1 }
const PRESET_B = { n: 4, k: 2, c1: 4, c2: 0, w: 0.5 }

const pctText = (v: number): string => `${f(v * 100, 1)}%`

function I142() {
  const [st, setSt] = useState(PRESET_A)
  const { n, k, c1, c2, w } = st
  const set = (p: Partial<typeof PRESET_A>) => setSt((s) => ({ ...s, ...p }))
  const kEff = Math.min(k, n)
  const bad = c1 > n || c2 > n
  const g = bad ? null : groupValues({ n, k: kEff, c1, c2, w })
  const curve = useMemo(() => {
    if (c1 > n || c2 > n) return null
    const ks = Array.from({ length: n }, (_, i) => i + 1)
    const at = ks.map((kk) => [kk, groupValues({ n, k: kk, c1, c2, w }).passAt] as [number, number])
    const hat = ks.map((kk) => [kk, groupValues({ n, k: kk, c1, c2, w }).passHat] as [number, number])
    return { at, hat }
  }, [n, c1, c2, w])
  const wil = w === 1 && !bad ? wilson(c1, n) : null
  return (
    <Fig
      id="i14-2"
      number="14.6"
      kind="Interactive"
      title="pass@k and pass^k explorer."
      note="n is the number of recorded trials per task and k is the number of attempts you imagine drawing. The same recorded trials give very different pass@k and pass^k values when the successes are spread differently across tasks."
    >
      <ControlGrid max={3}>
        <SliderField label="Trials per task n" unit="trials" value={n} min={2} max={20} step={1} format={(v) => String(v)} onChange={(v) => set({ n: v })} />
        <SliderField label="Attempts k" unit="attempts" value={kEff} min={1} max={n} step={1} format={(v) => String(v)} onChange={(v) => set({ k: v })} />
        <SliderField label="Successes c1 in group 1" unit="of n" value={c1} min={0} max={n} step={1} format={(v) => String(v)} onChange={(v) => set({ c1: v })} />
        <SliderField label="Successes c2 in group 2" unit="of n" value={c2} min={0} max={n} step={1} format={(v) => String(v)} onChange={(v) => set({ c2: v })} />
        <SliderField label="Share of tasks in group 1, w" value={w} min={0} max={1} step={0.05} format={(v) => f(v, 2)} onChange={(v) => set({ w: v })} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap gap-2">
        <ActionButton onClick={() => setSt(PRESET_A)}>Agent A</ActionButton>
        <ActionButton onClick={() => setSt(PRESET_B)}>Agent B</ActionButton>
        <ResetButton onClick={() => setSt(PRESET_A)} />
      </div>
      {k > n ? <StatusLine tone="warn">k cannot exceed n: using k = {n}</StatusLine> : null}
      {bad || !g ? (
        <StatusLine tone="warn">Successes cannot exceed trials: no values are computed until c1 and c2 are at most n = {n}.</StatusLine>
      ) : (
        <>
          <div className="mt-4 space-y-3">
            <HBarRow label="Average success rate" pct={g.average * 100} role="c2" value={pctText(g.average)} />
            <HBarRow label={`pass@${kEff}`} pct={g.passAt * 100} role="c1" value={pctText(g.passAt)} />
            <HBarRow label={`pass^${kEff}`} pct={g.passHat * 100} role="c3" value={g.passHat === 0 ? '0.0% (never all k succeed)' : pctText(g.passHat)} />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[17rem] border-collapse text-sm text-ink">
              <caption className="sr-only">Per-group values</caption>
              <thead>
                <tr className="border-b-2 border-line-strong text-left text-xs">
                  <th className="py-1 pr-2 font-semibold">Group</th>
                  <th className="py-1 pr-2 font-semibold">Share</th>
                  <th className="py-1 pr-2 font-semibold">Successes</th>
                  <th className="py-1 pr-2 font-semibold">pass@{kEff}</th>
                  <th className="py-1 font-semibold">pass^{kEff}</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {(
                  [
                    ['1', w, c1, g.g1],
                    ['2', 1 - w, c2, g.g2],
                  ] as const
                ).map(([name, share, c, v]) => (
                  <tr key={name} className="border-b border-line">
                    <td className="py-1 pr-2">{name}</td>
                    <td className="py-1 pr-2">{f(share, 2)}</td>
                    <td className="py-1 pr-2">
                      {c} of {n}
                    </td>
                    <td className="py-1 pr-2">{pctText(v.passAt)}</td>
                    <td className="py-1">{pctText(v.passHat)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {curve ? (
            <div className="mt-4">
              <ChartPlot
                x={[1, n]}
                y={[0, 1]}
                xTicks={(width) => {
                  const all = Array.from({ length: n }, (_, i) => i + 1)
                  return width < 430 && n > 8 ? all.filter((v) => v % 2 === 0 || v === 1) : all
                }}
                yTicks={[0, 0.25, 0.5, 0.75, 1]}
                xFormat={(v) => String(v)}
                yFormat={(v) => f(v, 2)}
                xLabel="k"
                yLabel="probability"
                padRight={24}
                height={(width) => Math.round(Math.min(340, Math.max(250, width * 0.55)))}
                label={`pass@k and pass^k against k from 1 to ${n}. At k = ${kEff}: pass@k ${pctText(g.passAt)}, pass^k ${pctText(g.passHat)}, average ${pctText(g.average)}.`}
              >
                {(c: ChartCtx) => (
                  <g>
                    <HRule c={c} y={g.average} series="muted" dotted />
                    <VRule c={c} x={kEff} series="lib-ink" />
                    <Trace pts={curve.at} c={c} series="lib-c1" width={2.5} />
                    <Trace pts={curve.hat} c={c} series="lib-c3" width={2.5} dashed />
                    <circle cx={c.sx(kEff)} cy={c.sy(g.passAt)} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
                    <circle cx={c.sx(kEff)} cy={c.sy(g.passHat)} r={5} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
                  </g>
                )}
              </ChartPlot>
              <Key
                items={[
                  { series: 'lib-c1', text: 'pass@k (solid)' },
                  { series: 'lib-c3', text: 'pass^k (dashed)' },
                  { series: 'lib-ink', text: 'chosen k' },
                ]}
              />
              <Reading items={['Dotted horizontal line: the average success rate.']} />
            </div>
          ) : null}
          <div className="mt-4">
            <StatGrid cols={3}>
              <Stat label="Average" value={pctText(g.average)} />
              <Stat label={`pass@${kEff}`} value={pctText(g.passAt)} />
              <Stat label={`pass^${kEff}`} value={g.passHat === 0 ? '0.0% (never all k succeed)' : pctText(g.passHat)} />
              {wil ? <Stat label={`Wilson 95% interval for ${c1}/${n}`} value={`[${f(wil[0], 3)}, ${f(wil[1], 3)}]`} /> : null}
            </StatGrid>
          </div>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f14-5 ───────────────────────── */

function Stage({ role, title, children }: { role: Role; title: string; children?: ReactNode }) {
  return (
    <Card role={role} title={title}>
      {children}
    </Card>
  )
}

function F145() {
  return (
    <Fig
      id="f14-5"
      number="14.7"
      title="An evaluation harness: what crosses the wall between the agent and the verifier."
      evidence={['SYNTHESIS']}
      note="Arrows show what is passed between components. The oracle goes through the same verifier as the agent, so a failing oracle exposes a broken task or verifier."
    >
      <div
        className="@container"
        role="img"
        aria-label="Evaluation harness. Agent environment: task instruction, fresh container from the Dockerfile, agent harness with turn and token limits, trajectory. A wall separates it from the verifier environment; only artifacts and the trajectory cross. Verifier environment: exported artifacts, tests, programmatic checks, optional LM judge, reward between 0 and 1. An oracle feeds the same verifier. Below both, a results store with per-task counts, pass@k, pass^k and versions, plus a grader-audit sample sent to human review."
      >
        <div className="grid grid-cols-1 gap-3 @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Agent environment</p>
            <Stage role="c1" title="Task instruction" />
            <DownArrow />
            <Stage role="c1" title="Fresh container from the Dockerfile" />
            <DownArrow />
            <Stage role="c1" title="Agent harness">
              <p className="text-ink-muted">loop, tools, limits: max turns, token budget</p>
            </Stage>
            <DownArrow />
            <Stage role="c1" title="Trajectory" />
          </div>
          <div className="flex min-w-0 flex-col items-center justify-center gap-2 border-y-4 border-dashed border-line-strong py-3 text-center @min-[44rem]:w-40 @min-[44rem]:border-x-4 @min-[44rem]:border-y-0 @min-[44rem]:px-2 @min-[44rem]:py-0">
            <p className="text-sm font-semibold text-ink">tests and answers never cross</p>
            <Tag role="c1">artifacts →</Tag>
            <Tag role="c1">trajectory →</Tag>
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Verifier environment</p>
            <Stage role="c2" title="Exported artifacts" />
            <DownArrow />
            <Stage role="c2" title="Tests">
              <p className="text-ink-muted">programmatic checks</p>
            </Stage>
            <DownArrow />
            <Stage role="c2" title="Optional LM judge">
              <p className="text-ink-muted">may read the trajectory</p>
            </Stage>
            <DownArrow />
            <Stage role="c2" title="Reward in [0, 1]" />
            <p className="mt-3 rounded-sm border-2 border-dashed px-3 py-2 text-sm leading-snug text-ink" style={{ borderColor: roleColour('c3') }}>
              <span className="font-semibold">Oracle</span> feeds the same verifier, to prove the task is solvable and the verifier accepts the reference solution.
            </p>
          </div>
        </div>
        <DownArrow>reward, trajectory and versions are recorded</DownArrow>
        <div className="grid grid-cols-1 gap-3 @min-[44rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Stage role="c3" title="Results store">
            <p className="text-ink-muted">per-task successes c and trials n, pass@k, pass^k, versions of agent, judge and prompt</p>
          </Stage>
          <Stage role="c4" title="Human review">
            <p className="text-ink-muted">grader-audit sample sent from the results store</p>
          </Stage>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">agent side</Swatch>
        <Swatch role="c2">verifier side</Swatch>
        <Swatch role="c3">storage and oracle</Swatch>
        <Swatch role="c4">human review</Swatch>
      </p>
    </Fig>
  )
}

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141 />
    case 'f14-2':
      return <F142 />
    case 'f14-3':
      return <F143 />
    case 'i14-1':
      return <I141 />
    case 'f14-4':
      return <F144 />
    case 'i14-2':
      return <I142 />
    case 'f14-5':
      return <F145 />
    default:
      return null
  }
}
