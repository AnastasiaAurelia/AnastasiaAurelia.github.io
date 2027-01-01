import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import { DArrow, DBox, DText, Fig, Key, Lines, Reading, StaticFrame, f, roleColour, thousands, type Role } from './shared'
import { ActionButton, HATCH_BG, MarkList, NumMark, StatusLine, tint } from './marks'
import { Bi, Frame } from './parts'
import {
  DEFAULT_WEIGHTS,
  FIXED,
  MEMORIES,
  WINDOW,
  applyPolicy,
  crossoverRelevance,
  initialMem,
  percentOfWindow,
  policyValid,
  rankMemories,
  sum,
  totalTokens,
  type MemState,
  type Weights,
} from './math-ch07'

/* ───────────────────────── f7-1 ───────────────────────── */

type CellKind = 'plain' | 'na' | 'c1' | 'c2'
function MemCell({ label, kind, children, note }: { label: string; kind: CellKind; children: ReactNode; note?: string }) {
  const na = kind === 'na'
  return (
    <div
      className="min-w-0 rounded-sm border px-3 py-2 text-sm leading-snug text-ink"
      style={{
        borderColor: note ? 'var(--lib-c4)' : 'var(--color-line-strong, currentColor)',
        borderWidth: note ? 2 : 1,
        background: na ? HATCH_BG : kind === 'c1' ? tint('c1', 14) : kind === 'c2' ? tint('c2', 14) : 'var(--color-paper)',
      }}
    >
      <span className="label-mono block text-ink-muted @min-[34rem]:hidden">{label}</span>
      <span className={na ? 'text-ink-muted' : undefined}>{children}</span>
      {note ? <span className="mt-1 block font-semibold" style={{ color: 'var(--lib-c4)' }}>{note}</span> : null}
    </div>
  )
}

const ROWS: { type: string; what: string; param: string | null; paramNote?: string; ctx: string }[] = [
  { type: 'Working', what: 'What the agent currently sees and reasons over', param: null, paramNote: 'Not applicable: it is the context', ctx: 'The context window itself' },
  { type: 'Episodic', what: 'Past trajectories, raw logs of what happened', param: null, paramNote: 'Not applicable', ctx: 'Retrieved conversations' },
  { type: 'Semantic', what: 'Facts about the world and the user', param: 'Pre-trained knowledge; can be fine-tuned', ctx: 'Retrieved facts' },
  { type: 'Procedural', what: 'Rules and skills: knowing how', param: 'Instruction following; can be fine-tuned', ctx: 'Retrieved skills' },
]
const GRID_COLS = '@min-[34rem]:grid-cols-[6.5rem_repeat(3,minmax(0,1fr))]'

function F71() {
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="Four memory types against two places memory can live: in the weights or in the context."
      evidence={['SYNTHESIS']}
      note="Rows are the four memory types of the lecture; columns say where the memory lives. The two hatched cells are the empty ones: weights do not store individual episodes, and working memory is by definition the context."
    >
      <div className="@container">
        <div role="table" aria-label="Memory types by place of storage" className="grid gap-2">
          <div role="row" className={`hidden gap-2 @min-[34rem]:grid ${GRID_COLS}`}>
            <span role="columnheader" className="sr-only">Memory type</span>
            <span role="columnheader" className="label-mono text-ink-muted">What it is</span>
            <span role="columnheader" className="label-mono" style={{ color: 'var(--lib-c1)' }}>Parametric (in the weights)</span>
            <span role="columnheader" className="label-mono" style={{ color: 'var(--lib-c2)' }}>Context (added to the prompt)</span>
          </div>
          {ROWS.map((r) => (
            <div key={r.type} role="row" className={`grid grid-cols-1 gap-2 ${GRID_COLS} items-stretch`}>
              <p role="rowheader" className="self-center font-semibold text-ink">{r.type}</p>
              <div className="min-w-0 rounded-sm border border-line-strong py-2 pl-3 pr-3 text-sm leading-snug text-ink" style={{ borderLeft: '4px solid var(--lib-c3)' }}>
                <span className="label-mono block text-ink-muted @min-[34rem]:hidden">What it is</span>
                {r.what}
              </div>
              <MemCell label="Parametric (in the weights)" kind={r.param ? 'c1' : 'na'} note={r.type === 'Episodic' ? 'no parametric version' : undefined}>
                {r.param ?? r.paramNote}
              </MemCell>
              <MemCell label="Context (added to the prompt)" kind="c2">
                {r.ctx}
              </MemCell>
            </div>
          ))}
          <div className={`grid grid-cols-1 gap-2 ${GRID_COLS}`}>
            <p className="rounded-sm border-t-2 px-3 py-2 text-sm leading-snug text-ink-muted @min-[34rem]:col-start-4" style={{ borderColor: 'var(--lib-c2)' }}>
              <span aria-hidden>⎵ </span>The context column is chosen by the context manager, limited by the token budget.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm leading-snug text-ink-muted">
        <svg width={22} height={14} viewBox="0 0 22 14" role="img" aria-label="Hatched swatch" className="shrink-0">
          <rect x={1} y={1} width={20} height={12} rx={2} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} />
          <path d="M3,13 L11,1 M9,13 L17,1 M15,13 L21,3" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.2} />
        </svg>
        Hatched cell: empty, no such memory form.
      </p>
      <Key
        items={[
          { series: 'lib-c1', text: 'Parametric: stored in the weights' },
          { series: 'lib-c2', text: 'Context: added to the prompt' },
          { series: 'lib-c3', text: 'Description of the memory type' },
          { series: 'lib-c4', text: 'Outlined: no parametric version of episodic memory' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

const QUEUE_BARS = [20, 12, 18, 10, 16, 14]

function F72() {
  const bars = QUEUE_BARS.reduce<{ y: number; h: number }[]>((acc, h) => {
    const y = acc.length ? acc[acc.length - 1].y + acc[acc.length - 1].h + 4 : 204
    return [...acc, { y, h }]
  }, [])
  const queueEnd = bars[bars.length - 1].y + bars[bars.length - 1].h
  const winBottom = queueEnd + 14
  const storeY = winBottom + 60
  const storeH = 84
  const stripY = storeY + storeH + 18
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="A MemGPT-style layout: a small main context inside the window and two larger stores outside it, joined by function calls."
      evidence={['SYNTHESIS']}
      note="The top part is what the model reads on every call; the two stores persist between calls. The model moves information across the boundary by calling functions, which is the lecture's key insight for this pattern. In an operating system the paging rules are fixed; here the model chooses and can choose wrongly. The recursive-summary box is background from the MemGPT paper."
    >
      <StaticFrame
        w={280}
        h={stripY + 46}
        maxWidth={380}
        label="A context window containing fixed instructions and a recursive summary, an editable working context and a first-in first-out message queue with the oldest message at the top. Below it, two stores outside the window: recall storage with the full message history and archival storage, a vector database. Numbered arrows: 1 evicted messages go from the window to recall storage, 2 the model writes to and replaces working context through archival storage, 3 search results from both stores enter the window."
      >
        <Frame x={2} y={2} w={276} h={winBottom - 2} role="c1" dashed={false} width={2} />
        <DText x={12} y={20} lines={['Context window (fast, small)']} anchor="start" bold role="c1" halo={false} />
        <DBox x={12} y={32} w={246} h={52} lines={['Instructions and recursive', 'summary (fixed)']} role="muted" size={12.5} />
        <DBox x={12} y={94} w={246} h={52} lines={['Working context', '(editable by the model)']} role="c2" size={12.5} />
        <rect x={12} y={156} width={246} height={queueEnd - 156 + 8} rx={6} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} />
        <DText x={20} y={172} lines={['FIFO message queue:', 'oldest at top, newest at bottom']} anchor="start" lh={15} halo={false} />
        {bars.map((b, i) => (
          <rect key={i} x={24} y={b.y} width={222} height={b.h} rx={2} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.25 + 0.1 * (i % 2), stroke: 'var(--lib-c3)' }} strokeWidth={1.2} />
        ))}
        <DBox x={2} y={storeY} w={134} h={storeH} lines={['Recall storage', 'full message history;', 'search by string', 'or date']} titleLines={1} role="c4" size={12.5} />
        <DBox x={144} y={storeY} w={134} h={storeH} lines={['Archival storage', 'vector database', 'for long-term', 'content']} titleLines={1} role="c4" fill={0.06} size={12.5} />
        <DArrow pts={[[34, winBottom], [34, storeY]]} role="c1" width={2} head={8} />
        <NumMark x={34} y={winBottom + 30} n={1} role="c1" />
        <DArrow pts={[[100, storeY], [100, winBottom]]} role="c4" width={2} head={8} />
        <DArrow pts={[[196, storeY], [196, winBottom]]} role="c4" width={2} head={8} />
        <NumMark x={100} y={winBottom + 30} n={3} role="c4" />
        <NumMark x={196} y={winBottom + 30} n={3} role="c4" />
        <path d="M258,120 H268" fill="none" style={{ stroke: roleColour('c2') }} strokeWidth={1.6} />
        <Bi a={[268, 120]} b={[268, storeY]} role="c2" gap={2} />
        <NumMark x={268} y={winBottom + 30} n={2} role="c2" />
        <rect x={2} y={stripY} width={276} height={40} rx={6} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeDasharray="5 4" />
        <DText x={140} y={stripY + 20} lines={['Operating system analogy:', 'window = RAM, stores = disk, model = pager']} lh={15} role="muted" halo={false} />
      </StaticFrame>
      <MarkList
        items={[
          'Evicted when the window fills: the oldest messages leave the queue for recall storage.',
          'Write / replace (model calls): the model edits its working context and writes to archival storage.',
          'Search results enter the window: results from recall and archival storage come back into the queue region.',
        ]}
      />
      <Reading items={['No search function for working context: it is already in the window.']} />
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const POLICY_DEFAULTS = { size: 800, alpha: 0.9, beta: 0.6, sNew: 450, auto: false }

function I71() {
  const [mem, setMem] = useState<MemState>(initialMem)
  const [size, setSize] = useState(POLICY_DEFAULTS.size)
  const [alpha, setAlpha] = useState(POLICY_DEFAULTS.alpha)
  const [beta, setBeta] = useState(POLICY_DEFAULTS.beta)
  const [sNew, setSNew] = useState(POLICY_DEFAULTS.sNew)
  const [auto, setAuto] = useState(POLICY_DEFAULTS.auto)
  const [log, setLog] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const params = { alpha, beta, sNew }
  const valid = policyValid(params)

  const run = (state: MemState, extra?: string) => {
    const r = applyPolicy(state, params)
    let msg = extra ?? ''
    if (r.outcome === 'no-op-empty') msg = 'Nothing to evict'
    else if (r.outcome === 'below-trigger') msg = extra ? `${extra}` : 'Nothing to evict: the total is under the trigger'
    else {
      const tokens = sum(r.moved)
      setLog((l) => [...l, `Eviction ${r.state.evictions}: ${r.moved.length} messages (${thousands(tokens)} tokens) moved to recall storage; T ${thousands(r.before)} → ${thousands(r.after)}`])
      msg = r.outcome === 'evicted-all' ? 'Even an empty queue is above the target; reduce summary cap or raise beta' : `Evicted ${r.moved.length} messages (${thousands(tokens)} tokens)`
    }
    setMem(r.state)
    setMessage(msg)
  }
  const add = () => {
    const next = { ...mem, queue: [...mem.queue, size] }
    const overflow = totalTokens(next) > WINDOW
    if (auto) run(next, overflow ? 'Window overflow: this call would fail before eviction' : undefined)
    else {
      setMem(next)
      setMessage(overflow ? 'Window overflow: this call would fail before eviction' : `Added a message of ${thousands(size)} tokens`)
    }
  }
  const reset = () => {
    setMem(initialMem())
    setSize(POLICY_DEFAULTS.size)
    setAlpha(POLICY_DEFAULTS.alpha)
    setBeta(POLICY_DEFAULTS.beta)
    setSNew(POLICY_DEFAULTS.sNew)
    setAuto(POLICY_DEFAULTS.auto)
    setLog([])
    setMessage('')
  }
  const T = totalTokens(mem)
  const scale = Math.max(WINDOW, T)
  const pct = (v: number) => `${(100 * v) / scale}%`
  const queueSum = sum(mem.queue)
  const labelShift = (frac: number) => (frac > 0.82 ? '-100%' : frac < 0.18 ? '0%' : '-50%')
  const trigX = (alpha * WINDOW) / scale
  const tgtX = (beta * WINDOW) / scale
  const status = !valid ? 'Target must be below trigger' : T > WINDOW ? 'Window overflow: this call would fail before eviction' : message

  return (
    <Fig
      id="i7-1"
      number="7.3"
      kind="Interactive"
      title="Fill the window and watch a two-threshold eviction policy move messages to recall storage."
      note="The bar is the context window; each coloured block is one message, oldest at the left. When the total passes the trigger line the oldest messages are removed until the total is under the target line, and they move to recall storage, where they remain searchable. Raise the target towards the trigger and count how many more evictions occur."
    >
      <div className="mb-4">
        <Toggle
          label="Auto-evict"
          value={auto ? 'on' : 'off'}
          onChange={(v) => setAuto(v === 'on')}
          options={[
            { value: 'off', label: 'Auto-evict off' },
            { value: 'on', label: 'Auto-evict on' },
          ]}
        />
      </div>
      <ControlGrid>
        <SliderField label="Message size" value={size} min={100} max={2000} step={100} unit="tokens" format={(v) => String(v)} onChange={setSize} />
        <SliderField label="Trigger alpha" value={alpha} min={0.5} max={1} step={0.05} format={(v) => f(v, 2)} onChange={setAlpha} />
        <SliderField label="Target beta" value={beta} min={0.2} max={0.95} step={0.05} format={(v) => f(v, 2)} onChange={setBeta} />
        <SliderField label="Summary cap" value={sNew} min={100} max={1000} step={50} unit="tokens" format={(v) => String(v)} onChange={setSNew} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton onClick={add} disabled={!valid}>Add message</ActionButton>
        <ActionButton onClick={() => run(mem)} disabled={!valid}>Apply policy</ActionButton>
        <ResetButton onClick={reset} />
      </div>

      <div className="mt-8" role="img" aria-label={`Context window of ${thousands(WINDOW)} tokens: fixed part ${FIXED}, summary ${mem.sigma}, then ${mem.queue.length} queued messages, ${thousands(T)} tokens in total. Trigger at ${thousands(alpha * WINDOW)} and target at ${thousands(beta * WINDOW)} tokens.`}>
        <div className="relative">
          <span className="absolute -top-6 whitespace-nowrap text-sm font-semibold" style={{ left: `${100 * trigX}%`, transform: `translateX(${labelShift(trigX)})`, color: 'var(--lib-c4)' }}>
            trigger {thousands(alpha * WINDOW)}
          </span>
          <div className="flex h-12 w-full overflow-hidden rounded-sm border border-line-strong">
            <span title={`Fixed part: ${FIXED}`} style={{ width: pct(FIXED), background: tint('c1', 70) }} className="shrink-0" />
            <span title={`Summary: ${mem.sigma}`} style={{ width: pct(mem.sigma), background: tint('c3', 70) }} className="shrink-0 border-l border-paper" />
            {mem.queue.map((t, i) => (
              <span key={i} title={`Message ${i + 1}: ${t} tokens`} style={{ width: pct(t), background: tint('c2', i % 2 === 0 ? 75 : 38) }} className="shrink-0 border-l border-paper" />
            ))}
          </div>
          <span aria-hidden className="absolute -top-1 bottom-[-4px] w-0.5" style={{ left: `${100 * trigX}%`, background: 'var(--lib-c4)' }} />
          <span aria-hidden className="absolute -top-1 bottom-[-4px] w-0.5 border-l-2 border-dashed" style={{ left: `${100 * tgtX}%`, borderColor: 'var(--color-ink)' }} />
          <span className="absolute -bottom-7 whitespace-nowrap text-sm font-semibold text-ink" style={{ left: `${100 * tgtX}%`, transform: `translateX(${labelShift(tgtX)})` }}>
            target {thousands(beta * WINDOW)}
          </span>
          {T > WINDOW ? <span aria-hidden className="absolute -top-1 bottom-[-4px] w-0.5 bg-ink" style={{ left: `${(100 * WINDOW) / scale}%` }} /> : null}
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: `Fixed part φ = ${thousands(FIXED)}` },
          { series: 'lib-c3', text: `Summary σ = ${thousands(mem.sigma)}` },
          { series: 'lib-c2', text: 'One block per queued message, oldest at the left' },
          { series: 'lib-c4', text: 'Trigger αW (solid) and target βW (dashed)' },
        ]}
      />
      {status ? <StatusLine tone={valid && T <= WINDOW ? 'info' : 'warn'}>{status}</StatusLine> : null}
      <Lines>
        <p>
          Total T = {thousands(T)} tokens ({f(percentOfWindow(T), 1)} percent of W)
        </p>
        <p>
          Queue holds {mem.queue.length} messages ({thousands(queueSum)} tokens)
          {mem.queue.length ? `: ${mem.queue.map((t) => thousands(t)).join(', ')}` : ''}
        </p>
        <p>
          Recall storage holds {mem.recall.length} messages ({thousands(sum(mem.recall))} tokens)
        </p>
        <p>
          Next message: {thousands(size)} tokens (total would be {thousands(T + size)}, {f(percentOfWindow(T + size), 1)} percent of W)
        </p>
        <p>Next summary will hold up to {thousands(sNew)} tokens</p>
        <p>Evictions so far: {mem.evictions}</p>
        <p>Summary regenerations: {mem.evictions}</p>
      </Lines>
      <div className="mt-4">
        <p className="label-mono mb-2 text-ink-muted">Recall storage</p>
        {mem.recall.length === 0 ? (
          <p className="text-sm text-ink-muted">Empty.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {mem.recall.map((t, i) => (
              <li key={i} className="rounded-sm border px-2 py-1 font-mono text-sm text-ink" style={{ borderColor: 'var(--lib-c4)', background: tint('c4', 12) }}>
                {thousands(t)}
              </li>
            ))}
          </ul>
        )}
        {log.length ? (
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-snug text-ink-muted" aria-label="Eviction log">
            {log.slice(-8).map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ol>
        ) : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function I72() {
  const [w, setW] = useState<Weights>(DEFAULT_WEIGHTS)
  const set = (patch: Partial<Weights>) => setW((x) => ({ ...x, ...patch }))
  const { scored, ties, allZero } = useMemo(() => rankMemories(w), [w])
  const scale = Math.max(1e-9, w.wr + w.wi + w.wv)
  const atDefaults = w.wr === 1 && w.wi === 1 && w.rho === 0.98
  const cross = crossoverRelevance({ wr: 1, wi: 1, rho: 0.98 })
  const totals = scored.map((s) => f(s.total, 4))
  const isTie = (i: number) => !allZero && totals.filter((t) => t === totals[i]).length > 1
  const segs: { key: 'recency' | 'importance' | 'relevance'; role: Role; label: string }[] = [
    { key: 'recency', role: 'c1', label: 'recency' },
    { key: 'importance', role: 'c2', label: 'importance' },
    { key: 'relevance', role: 'c3', label: 'relevance' },
  ]
  return (
    <Fig
      id="i7-2"
      number="7.4"
      kind="Interactive"
      title="Re-rank four memories by changing the weights on recency, importance and relevance."
      note="Each bar is one memory's score, built from three weighted parts. Age, importance and similarity of the four memories never change; only the weights do. The ranking that puts the debugging note above the definition of “the spec” is the result of a recency-friendly weighting."
    >
      <p className="mb-4 text-sm text-ink-muted">
        Query: “Summarize the spec for me”. Score = w<sub>r</sub>·ρ<sup>age</sup> + w<sub>i</sub>·importance/10 + w<sub>v</sub>·cosine.
      </p>
      <ControlGrid>
        <SliderField label="Recency weight" value={w.wr} min={0} max={3} step={0.1} format={(v) => f(v, 1)} onChange={(v) => set({ wr: v })} />
        <SliderField label="Importance weight" value={w.wi} min={0} max={3} step={0.1} format={(v) => f(v, 1)} onChange={(v) => set({ wi: v })} />
        <SliderField label="Relevance weight" value={w.wv} min={0} max={5} step={0.1} format={(v) => f(v, 1)} onChange={(v) => set({ wv: v })} />
        <SliderField label="Decay rho" value={w.rho} min={0.8} max={1} step={0.01} unit="per hour" format={(v) => f(v, 2)} onChange={(v) => set({ rho: v })} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton onClick={() => set({ wv: 3 })}>Preset: relevance x3</ActionButton>
        <ResetButton onClick={() => setW(DEFAULT_WEIGHTS)} />
      </div>

      <ol className="mt-6 space-y-3" aria-label={allZero ? 'Memories, unranked' : 'Memories ranked by score'}>
        {scored.map((s, i) => (
          <li key={s.memory.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-ink">
              <span className="min-w-0 [overflow-wrap:anywhere]">
                <span className="font-semibold">{allZero ? '–' : `#${i + 1}`} {s.memory.key}</span> · {s.memory.text}
              </span>
              <span className="font-mono">
                {f(s.total, 4)}
                {isTie(i) ? ' · tie' : ''}
              </span>
            </div>
            <div className="mt-1 flex h-6 w-full overflow-hidden rounded-sm border border-line-strong" role="img" aria-label={`Memory ${s.memory.key}: recency ${f(s.recency, 4)}, importance ${f(s.importance, 4)}, relevance ${f(s.relevance, 4)}, total ${f(s.total, 4)}`}>
              {segs.map((g) => (
                <span key={g.key} title={`${g.label} ${f(s[g.key], 4)}`} style={{ width: `${(100 * s[g.key]) / scale}%`, background: roleColour(g.role) }} className="shrink-0" />
              ))}
            </div>
          </li>
        ))}
      </ol>
      <Key items={[{ series: 'lib-c1', text: 'Recency w_r·ρ^age' }, { series: 'lib-c2', text: 'Importance w_i·importance/10' }, { series: 'lib-c3', text: 'Relevance w_v·cosine' }]} />

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-0 border-collapse text-left text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">The four memories (fixed)</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th className="py-1 pr-3 font-normal">Memory</th>
              <th className="py-1 pr-3 font-normal">Age (h)</th>
              <th className="py-1 pr-3 font-normal">Importance</th>
              <th className="py-1 font-normal">Cosine</th>
            </tr>
          </thead>
          <tbody>
            {MEMORIES.map((m) => (
              <tr key={m.key} className="border-b border-line">
                <td className="py-1 pr-3 font-semibold">{m.key}</td>
                <td className="py-1 pr-3 font-mono">{m.age}</td>
                <td className="py-1 pr-3 font-mono">{m.importance}</td>
                <td className="py-1 font-mono">{f(m.cosine, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Lines>
        {allZero ? <p>All weights are zero: scores are tied</p> : <p>Top memory: {scored[0].memory.key}</p>}
        {ties && !allZero ? <p>Equal totals to 4 decimals are shown as “tie” and keep the original order A, B, C, D.</p> : null}
        {w.rho === 1 ? <p>No decay: recency does not discriminate</p> : null}
        <p>
          {atDefaults && cross !== null
            ? `A overtakes C when relevance weight is at least ${f(cross, 3)} (other weights 1, rho 0.98)`
            : 'crossover shown only for default weights'}
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

type Level = 'full' | 'half'
function LevelMark({ level }: { level: Level }) {
  const c = level === 'full' ? 'var(--lib-c2)' : 'var(--lib-c3)'
  return (
    <svg width={22} height={22} viewBox="0 0 22 22" role="img" aria-label={level === 'full' ? 'satisfied' : 'partly satisfied'} className="shrink-0">
      <circle cx={11} cy={11} r={9} style={{ stroke: c, fill: level === 'full' ? c : 'var(--color-paper)' }} strokeWidth={2} />
      {level === 'half' ? <path d="M11,2 A9,9 0 0 1 11,20 Z" style={{ fill: c }} /> : null}
    </svg>
  )
}

const CRITERIA = ['Realistic', 'Long-context', 'Challenging', 'Verifiable']
const BENCH: { name: string; cells: [Level, string][] }[] = [
  { name: 'LoCoMo (2024)', cells: [['half', 'simulated user-user chats'], ['half', '16.6k tokens per conversation'], ['full', 'multi-task, adversarial'], ['full', 'QA ground truth']] },
  { name: 'PersonaMem (2025)', cells: [['half', 'multiple choice is not how agents use memory'], ['full', 'up to almost 1M tokens'], ['half', 'multiple choice with distractors'], ['full', 'multiple-choice ground truth']] },
  { name: 'LongMemEval-v2 (2026)', cells: [['half', 'trajectories, but multiple choice'], ['full', 'hundreds of millions of tokens'], ['full', 'few trajectories hold the answer'], ['full', 'multiple-choice ground truth']] },
  { name: 'MemoryArena (2026)', cells: [['full', 'four environments'], ['full', 'hundreds of thousands of tokens'], ['full', 'many building constraints'], ['full', 'verifiable constraints']] },
]
const NEXT = ['simulate chats with an assistant', 'memory over trajectories, not just chats', 'solve tasks, not multiple choice']

function F73() {
  return (
    <Fig
      id="f7-3"
      number="7.5"
      title="Four memory benchmarks scored against the four desiderata of a good memory evaluation."
      evidence={['SYNTHESIS']}
      note="Symbols follow the lecture's own score cards. Notes are the lecture's wording shortened. Token counts are as stated on the slides, and different benchmarks count different things (one conversation, one trajectory set), so they are not comparable with each other."
    >
      <div className="@container">
        <ol className="space-y-1">
          {BENCH.map((b, bi) => (
            <li key={b.name}>
              <div className="rounded-sm border border-line-strong p-3">
                <p className="font-semibold text-ink">{b.name}</p>
                <ul className="mt-2 grid grid-cols-1 gap-3 @min-[26rem]:grid-cols-2 @min-[44rem]:grid-cols-4">
                  {b.cells.map(([lvl, note], ci) => (
                    <li key={CRITERIA[ci]} className="min-w-0 text-sm leading-snug text-ink">
                      <span className="label-mono block text-ink-muted">{CRITERIA[ci]}</span>
                      <span className="mt-1 flex items-start gap-2">
                        <LevelMark level={lvl} />
                        <span className="min-w-0 [overflow-wrap:anywhere]">{note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              {bi < NEXT.length ? (
                <p className="px-3 py-1 text-sm" style={{ color: 'var(--lib-c1)' }}>
                  <span aria-hidden>↓ </span>
                  {NEXT[bi]}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
      <Key items={[{ series: 'lib-c2', text: 'Filled circle: satisfied' }, { series: 'lib-c3', text: 'Half circle: partly satisfied' }, { series: 'lib-c1', text: 'Arrow: the next step the lecture took' }]} />
    </Fig>
  )
}

/** Dispatcher for chapter 7 figures. */
export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'f7-2':
      return <F72 />
    case 'i7-1':
      return <I71 />
    case 'i7-2':
      return <I72 />
    case 'f7-3':
      return <F73 />
    default:
      return null
  }
}
