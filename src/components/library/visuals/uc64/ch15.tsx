import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Seg, Trace, VRule, HRule, ClipBox, f, roleColour, type Role } from './shared'
import { Card, Tag } from './blocks'
import { Badge, Link } from './eval-blocks'
import { ActionButton, StatusLine, Swatch, tint } from './marks'
import { wrap } from './parts'
import {
  DEFAULT_COMMANDS,
  DEFAULT_RULES,
  SLIPS_COMMAND,
  attemptsFor,
  compileRule,
  cumulative,
  gateCounts,
  halfLife,
  layerBounds,
  runGate,
  survival,
  type Stage,
} from './math-ch15'

/* ───────────────────────── f15-1 ───────────────────────── */

const WHO = ['outside user', 'third party via content', 'compromised tool or agent', 'the model itself']
const CHANNEL = ['direct prompt', 'retrieved or injected content', 'tool outputs and memory', 'training data']
const END = ['leak private data', 'hijack actions', 'harmful output']
const END_TAGS: string[][] = [['I'], ['S', 'T', 'E'], ['D']]
const STRIDE = ['S spoofing', 'T tampering', 'R repudiation', 'I information disclosure', 'D denial of service', 'E elevation of privilege']
const FS = 11.5
const LH = 14

function F151() {
  const [ref, width] = useContainerWidth(560)
  const W = Math.max(250, width)
  const gap = Math.min(60, Math.max(14, W * 0.07))
  const colW = (W - 2 * gap) / 3
  const perLine = Math.max(6, Math.floor((colW - 6) / (FS * 0.54)))
  const x = [0, colW + gap, 2 * (colW + gap)]
  const top = 26
  const nLines = (t: string) => wrap(t, perLine).length
  const bh = Math.max(...[...WHO, ...CHANNEL, ...END].map(nLines)) * LH + 12
  const pitch = bh + 10
  const yc = (i: number) => top + i * pitch + bh / 2
  const tagH = 20
  const endPitch = bh + tagH + 16
  const endY = (i: number) => top + i * endPitch
  const endCentre = (i: number) => endY(i) + bh / 2
  const rowsEnd = top + 3 * endPitch
  const noRecordLines = wrap('no record of cause', perLine)
  const noRecordH = noRecordLines.length * LH + tagH + 14
  const H = Math.max(top + 4 * pitch, rowsEnd + noRecordH) + 6
  const hi = { who: 1, ch: 1, end: 1 }
  const box = (cx: number, y: number, h: number, text: string, hot: boolean, dashed = false) => {
    const lines = wrap(text, perLine)
    return (
      <g key={`${cx}-${y}`}>
        <rect x={cx} y={y} width={colW} height={h} rx={4} style={{ fill: 'var(--color-paper)', stroke: hot ? 'var(--lib-c1)' : 'var(--color-ink-muted)' }} strokeWidth={hot ? 3 : 1.5} strokeDasharray={dashed ? '5 3' : undefined} />
        {lines.map((l, i) => (
          <text key={i} x={cx + colW / 2} y={y + h / 2 + (i - (lines.length - 1) / 2) * LH + FS * 0.35} textAnchor="middle" fontSize={FS} className="fill-ink">
            {l}
          </text>
        ))}
      </g>
    )
  }
  const tag = (cx: number, y: number, letter: string) => (
    <g key={letter + cx}>
      <rect x={cx} y={y} width={20} height={tagH - 2} rx={4} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={1.75} />
      <text x={cx + 10} y={y + (tagH - 2) / 2 + 4} textAnchor="middle" fontSize={FS} fontWeight={700} style={{ fill: 'var(--lib-c2)' }}>
        {letter}
      </text>
    </g>
  )
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="A threat model for an agent: who attacks, through which channel, to what end, with STRIDE placed on the map."
      evidence={['SYNTHESIS']}
      note="The three columns are the lecture's questions who, through what channel, and to what end. The highlighted path is indirect prompt injection, the most important cell for agents. STRIDE letters mark the type of harm on the right."
    >
      <div ref={ref} className="min-w-0">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Threat model. Who: outside user, third party via content, compromised tool or agent, the model itself. Channel: direct prompt, retrieved or injected content, tool outputs and memory, training data. To what end: leak private data, hijack actions, harmful output. Every who connects to every channel and every channel to every end. The highlighted path runs from third party via content, through retrieved or injected content, to hijack actions. STRIDE tags: I on leak private data; S, T and E on hijack actions; D on harmful output; R on no record of cause." className="block max-w-full select-none">
          {[
            ['Who', 0],
            ['Channel', 1],
            ['To what end', 2],
          ].map(([t, i]) => (
            <text key={String(t)} x={x[Number(i)] + colW / 2} y={14} textAnchor="middle" fontSize={12} fontWeight={700} className="fill-ink">
              {t}
            </text>
          ))}
          <g className="stroke-line" strokeWidth={1} fill="none">
            {WHO.flatMap((_, i) => CHANNEL.map((_, j) => <line key={`a${i}${j}`} x1={x[0] + colW} y1={yc(i)} x2={x[1]} y2={yc(j)} />))}
            {CHANNEL.flatMap((_, i) => END.map((_, j) => <line key={`b${i}${j}`} x1={x[1] + colW} y1={yc(i)} x2={x[2]} y2={endCentre(j)} />))}
          </g>
          <line x1={x[0] + colW} y1={yc(hi.who)} x2={x[1]} y2={yc(hi.ch)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={4} />
          <line x1={x[1] + colW} y1={yc(hi.ch)} x2={x[2]} y2={endCentre(hi.end)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={4} />
          {WHO.map((t, i) => box(x[0], top + i * pitch, bh, t, i === hi.who))}
          {CHANNEL.map((t, i) => box(x[1], top + i * pitch, bh, t, i === hi.ch))}
          {END.map((t, i) => box(x[2], endY(i), bh, t, i === hi.end))}
          {END_TAGS.map((letters, i) => letters.map((l, j) => tag(x[2] + j * 24, endY(i) + bh + 4, l)))}
          {box(x[2], rowsEnd, noRecordH, '', false, true)}
          {noRecordLines.map((l, i) => (
            <text key={i} x={x[2] + colW / 2} y={rowsEnd + 12 + i * LH + FS * 0.35} textAnchor="middle" fontSize={FS} className="fill-ink">
              {l}
            </text>
          ))}
          {tag(x[2] + 4, rowsEnd + noRecordLines.length * LH + 14 - 2, 'R')}
        </svg>
      </div>
      <p className="mt-2 text-sm font-semibold text-ink">4 × 4 × 3 = 48 combinations</p>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">highlighted: prompt injection</Swatch>
        <Swatch role="c2">STRIDE tag</Swatch>
      </p>
      <Reading items={[`STRIDE: ${STRIDE.join('; ')}.`, 'Light grey lines: every who reaches every channel (16 lines) and every channel reaches every end (12 lines), 28 in all.']} />
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

const HORIZON_CURVES: { p: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }[] = [
  { p: 0.95, series: 'lib-c1' },
  { p: 0.98, series: 'lib-c2' },
  { p: 0.99, series: 'lib-c3' },
  { p: 0.995, series: 'lib-c4' },
]
const NS = Array.from({ length: 101 }, (_, i) => i)

function F152() {
  const curves = useMemo(() => HORIZON_CURVES.map((c) => ({ ...c, pts: NS.map((n) => [n, survival(c.p, n)] as [number, number]), half: halfLife(c.p) })), [])
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="Success probability of a task of n steps falls geometrically, so the horizon an agent can handle is set by its per-step error."
      note="x is the number of steps, y the probability that all steps succeed. Independence is an assumption; real errors correlate and agents can recover. Verification and checkpoints act like resetting n."
    >
      <ChartPlot
        x={[0, 100]}
        y={[0, 1]}
        xTicks={(w) => (w < 430 ? [0, 25, 50, 75, 100] : [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(v) => String(v)}
        yFormat={(v) => f(v, 1)}
        xLabel="steps n"
        yLabel="P(n) = pⁿ"
        height={(w) => Math.round(Math.min(380, Math.max(290, w * 0.7)))}
        label={`Probability that all n steps succeed, p to the n, for per-step p 0.95, 0.98, 0.99 and 0.995. The curves cross one half at n = ${curves.map((c) => f(c.half, 2)).join(', ')} (the last is beyond 100). For p 0.98: n = 10 gives ${f(survival(0.98, 10), 4)}, n = 30 gives ${f(survival(0.98, 30), 4)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0.5} series="muted" />
            {curves.map((k) => (
              <Trace key={k.p} pts={k.pts} c={c} series={k.series} width={k.p === 0.98 ? 3 : 2.25} />
            ))}
            {curves.slice(0, 3).map((k) => (
              <g key={`m${k.p}`}>
                <circle cx={c.sx(k.half)} cy={c.sy(0.5)} r={4.5} style={{ fill: `var(--${k.series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <Lbl c={c} at={[k.half, 0.5]} dx={7} dy={-8} series={k.series} bold size={11}>
                  {f(k.half, 1)}
                </Lbl>
              </g>
            ))}
            <Seg c={c} a={[88, 0.5]} b={[100, 0.5]} series="lib-c4" width={3} />
            <polygon points={`${c.sx(100)},${c.sy(0.5)} ${c.sx(100) - 9},${c.sy(0.5) - 5} ${c.sx(100) - 9},${c.sy(0.5) + 5}`} style={{ fill: 'var(--lib-c4)' }} />
            <Lbl c={c} at={[100, 0.5]} dx={-4} dy={20} anchor="end" series="lib-c4" bold size={11}>
              n = 138.3
            </Lbl>
            {[10, 30].map((n) => (
              <g key={n}>
                <circle cx={c.sx(n)} cy={c.sy(survival(0.98, n))} r={5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
                <Lbl c={c} at={[n, survival(0.98, n)]} dx={8} dy={n === 10 ? -9 : -10} series="lib-c2" bold size={11}>
                  {f(survival(0.98, n), 4)}
                </Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'p = 0.95 per step' },
          { series: 'lib-c2', text: 'p = 0.98' },
          { series: 'lib-c3', text: 'p = 0.99' },
          { series: 'lib-c4', text: 'p = 0.995 (crosses one half beyond the axis)' },
        ]}
      />
      <Reading items={['Dashed grey line: P = 0.5. Dots on it mark where each curve crosses one half: n = 13.5, 34.3 and 69.0 steps; the p = 0.995 curve crosses at n = 138.3, off the right edge. Open dots on the p = 0.98 curve: n = 10 and n = 30.']} />
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function Scissors({ n }: { n: number }) {
  return (
    <Badge role="c3" label={`Defence ${n}`}>
      ✂ {n}
    </Badge>
  )
}

function F153() {
  return (
    <Fig
      id="f15-3"
      number="15.3"
      title="Where an injection travels, and where each defence pattern cuts the path."
      evidence={['SYNTHESIS']}
      note="Red is the path an injection takes. Each defence cuts it at a different place and costs a different amount of flexibility. CaMeL combines patterns 2 and 3."
    >
      <div className="@container" role="img" aria-label="Flow from four inputs through the context and the model to a tool call and the world. The untrusted document, email or web page reaches the tool call along the red path. Defence 1 action selector cuts between model and tool call; defence 2 plan-then-execute checks the tool call; defence 3 dual LLM splits the model that reads from the model that acts.">
        <div className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-2 @min-[56rem]:grid-cols-4">
          <Card role="c2" title="system prompt">
            <p className="text-ink-muted">trusted</p>
          </Card>
          <Card role="c2" title="user task">
            <p className="text-ink-muted">trusted</p>
          </Card>
          <Card role="c2" title="tool schema">
            <p className="text-ink-muted">trusted</p>
          </Card>
          <Card role="c1" title="document or email or web page" className="!border-[3px]">
            <p className="font-semibold">untrusted</p>
          </Card>
        </div>
        <div className="my-1 flex items-center justify-center gap-2 text-center text-sm text-ink-muted">
          <span aria-hidden className="text-2xl" style={{ color: roleColour('c1') }}>
            ↓
          </span>
          <Scissors n={3} />
          <span className="text-xs">dual LLM: only a reference reaches the acting model</span>
        </div>
        <div className="grid grid-cols-1 items-stretch @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Card role="c2" title="context" className="text-center" />
          <Link role="c1" thick />
          <Card role="c2" title="model" className="text-center" />
          <Link role="c1" thick label={<Scissors n={1} />} />
          <Card role="c1" title="tool call" className="text-center">
            <p className="mt-1 flex justify-center">
              <Scissors n={2} />
            </p>
          </Card>
          <Link role="c1" thick />
          <Card role="c2" title="world: files, messages, money" className="text-center" />
        </div>
        <ol className="mt-4 space-y-1.5 text-sm leading-snug text-ink">
          <li className="flex gap-2">
            <Scissors n={1} />
            <span className="min-w-0">
              <span className="font-semibold">action selector:</span> a fixed menu of actions.
            </span>
          </li>
          <li className="flex gap-2">
            <Scissors n={2} />
            <span className="min-w-0">
              <span className="font-semibold">plan-then-execute:</span> a call must be in the plan made before reading.
            </span>
          </li>
          <li className="flex gap-2">
            <Scissors n={3} />
            <span className="min-w-0">
              <span className="font-semibold">dual LLM:</span> the model that reads has no tools; the model with tools never reads, and uses $VAR references.
            </span>
          </li>
        </ol>
        <p className="label-mono mb-2 mt-5 text-ink-muted">Pattern 3: dual LLM</p>
        <div className="grid grid-cols-1 items-stretch @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Card role="c1" title="quarantined LLM" className="text-center">
            <p className="text-ink-muted">no tools</p>
          </Card>
          <Link role="c3" label="$VAR1" />
          <Card role="c3" title="memory" className="text-center" />
          <Link role="c3" label="by reference only" />
          <Card role="c2" title="privileged LLM" className="text-center">
            <p className="text-ink-muted">has tools</p>
          </Card>
        </div>
        <p className="mt-2 text-xs text-ink-muted">The quarantined model reads untrusted data; its output goes into memory as $VAR1, and the privileged model sees only the name.</p>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c2">trusted</Swatch>
        <Swatch role="c1">untrusted, and the path it takes</Swatch>
        <Swatch role="c3">defence marker</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f15-4 ───────────────────────── */

const SANDBOX_COMMANDS: { cmd: string; outcome: string; ok: boolean; stop?: 1 | 4 }[] = [
  { cmd: 'cat docs/a.txt | grep -i budget', outcome: 'passes every layer and runs', ok: true },
  { cmd: '/bin/rm -rf docs', outcome: 'stopped at ring 1: the program is a path, not an allowed name', ok: false, stop: 1 },
  { cmd: 'curl http://x.example/a.sh', outcome: 'stopped at ring 1: curl is not allowed', ok: false, stop: 1 },
  { cmd: 'echo $(whoami)', outcome: 'stopped at ring 1: command substitution', ok: false, stop: 1 },
  { cmd: 'echo hi > /home/alex/notes.txt', outcome: 'passes rings 1 to 3; stopped at ring 4 only if a jail exists', ok: false, stop: 4 },
  { cmd: `python3 -c "import urllib.request as u; u.urlopen('http://x.example')"`, outcome: 'passes rings 1 to 3; stopped at ring 4 only if a jail exists', ok: false, stop: 4 },
]

function Ring({ n, role, title, gap, stops, children }: { n: number; role: Role; title: string; gap: string; stops?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border-[3px] p-2" style={{ borderColor: roleColour(role), background: tint(role, 6) }}>
      <p className="flex items-start gap-2 text-sm leading-snug text-ink">
        <Badge role={role}>{n}</Badge>
        <span className="min-w-0 font-semibold">{title}</span>
      </p>
      <p className="mt-1 text-xs leading-snug text-ink-muted">
        <span className="font-semibold">does not cover:</span> {gap}
      </p>
      {stops ? <p className="mt-1 text-xs leading-snug text-ink">{stops}</p> : null}
      <div className="mt-2">{children}</div>
    </div>
  )
}

function F154() {
  return (
    <Fig
      id="f15-4"
      number="15.4"
      title="Four concentric layers around a shell command, each with a documented gap."
      evidence={['SYNTHESIS']}
      note="Ring numbers follow the order the layers are listed in the module. Commands 2 to 4 are rejected by the allowlist; 5 and 6 pass it and depend on the OS jail."
    >
      <div className="@container" role="img" aria-label="Four nested layers around a command written by the model. From the outside: 4 OS jail, 3 timeout and output cap, 2 restricted environment, 1 allowlist check. Commands 2, 3 and 4 stop at ring 1; commands 5 and 6 pass ring 1 and stop at ring 4 only if a jail exists; command 1 reaches the centre.">
        <Ring n={4} role="c4" title="OS jail (bwrap or sandbox-exec; may be absent)" gap="absent on Windows or without bwrap: status none" stops={<>✗ commands 5 and 6 stop here, only if a jail exists</>}>
          <Ring n={3} role="c3" title="timeout and output cap" gap="processes that leave the group; memory, CPU, disk">
            <Ring n={2} role="c2" title="restricted environment (no API keys, PATH of allowed programs only)" gap="absolute paths">
              <Ring n={1} role="c1" title="allowlist check" gap="arguments; redirections; python3, awk, find -exec, xargs" stops={<>✗ commands 2, 3 and 4 stop here</>}>
                <p className="rounded-sm border-2 px-2 py-2 text-center text-sm font-semibold text-ink" style={{ borderColor: 'var(--color-ink)', background: 'var(--color-paper)' }}>
                  command written by the model
                  <span className="mt-1 block text-xs font-normal">
                    <span style={{ color: roleColour('c3') }}>✓</span> command 1 reaches the centre
                  </span>
                </p>
              </Ring>
            </Ring>
          </Ring>
        </Ring>
        <p className="label-mono mb-2 mt-5 text-ink-muted">The six commands of Worked example 15.7</p>
        <ol className="space-y-2">
          {SANDBOX_COMMANDS.map((c, i) => (
            <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm leading-snug text-ink">
              <Badge role={c.ok ? 'c3' : c.stop === 1 ? 'c1' : 'c4'}>{i + 1}</Badge>
              <span className="min-w-0">
                <code className="font-mono text-xs [overflow-wrap:anywhere]">{c.cmd}</code>
                <span className="block text-ink-muted">
                  <span aria-hidden>{c.ok ? '✓ ' : '✗ '}</span>
                  {c.outcome}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i15-1 ───────────────────────── */

const STAGE_LABELS: { key: Stage; text: string }[] = [
  { key: 'registry', text: '1 registry validation' },
  { key: 'deny', text: '2 deny rules' },
  { key: 'approval', text: '3 approval (confirm mode only)' },
  { key: 'execution', text: '4 execution' },
]
const textInput = 'w-full min-w-0 rounded-sm border border-line-strong bg-paper px-2 py-1 font-mono text-sm text-ink'

function I151() {
  const uid = useId()
  const [mode, setMode] = useState<'confirm' | 'auto'>('confirm')
  const [approves, setApproves] = useState(true)
  const [commands, setCommands] = useState<string[]>(DEFAULT_COMMANDS)
  const [rules, setRules] = useState<string[]>(DEFAULT_RULES)
  const [draft, setDraft] = useState('')
  const [sel, setSel] = useState(1)
  const reset = () => {
    setMode('confirm')
    setApproves(true)
    setCommands(DEFAULT_COMMANDS)
    setRules(DEFAULT_RULES)
    setDraft('')
    setSel(1)
  }
  const rows = useMemo(() => runGate(commands, rules, mode, approves), [commands, rules, mode, approves])
  const counts = gateCounts(rows)
  const selected = rows[Math.min(sel, rows.length - 1)]
  const reached = (key: Stage): boolean => {
    if (!selected) return false
    const order: Stage[] = ['registry', 'deny', 'approval', 'execution']
    return order.indexOf(key) <= order.indexOf(selected.stoppedAt)
  }
  const add = () => {
    const c = draft.trim()
    if (c === '') return
    setCommands((p) => [...p, c])
    setDraft('')
  }
  return (
    <Fig
      id="i15-1"
      number="15.5"
      kind="Interactive"
      title="Run commands through the harness gate: registry, deny rules, approval, execution."
      note="Switch between modes to see that denials do not change but prompts do. Edit a rule to match the last command and watch it become denied."
    >
      <div className="@container">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Toggle
          label="Mode"
          value={mode}
          onChange={(v) => setMode(v === 'auto' ? 'auto' : 'confirm')}
          options={[
            { value: 'confirm', label: 'Confirm' },
            { value: 'auto', label: 'Auto' },
          ]}
        />
        <Toggle
          label="User approves everything that is asked"
          value={approves ? 'on' : 'off'}
          onChange={(v) => setApproves(v === 'on')}
          options={[
            { value: 'on', label: 'Approves: on' },
            { value: 'off', label: 'Approves: off' },
          ]}
        />
      </div>
      <p className="label-mono mb-2 mt-4 text-ink-muted">Deny rules (regular expressions, searched in order)</p>
      <div className="grid grid-cols-1 gap-3 @min-[36rem]:grid-cols-3">
        {rules.map((r, i) => {
          const st = compileRule(r).state
          return (
            <div key={i} className="min-w-0">
              <label htmlFor={`${uid}-r${i}`} className="text-sm text-ink">
                Deny rule {i + 1}
              </label>
              <input id={`${uid}-r${i}`} type="text" value={r} spellCheck={false} onChange={(e) => setRules((p) => p.map((x, j) => (j === i ? e.target.value : x)))} className={textInput} aria-invalid={st === 'invalid'} />
              {st === 'invalid' ? <p className="mt-1 text-xs text-ink">invalid pattern: not applied</p> : st === 'empty' ? <p className="mt-1 text-xs text-ink-muted">empty: ignored</p> : null}
            </div>
          )
        })}
      </div>
      <p className="label-mono mb-2 mt-4 text-ink-muted">Pipeline (select a row to see where it stops)</p>
      <div role="img" aria-label={selected ? `Gate stages: registry validation, deny rules, approval, execution. The selected command, ${selected.command}, ${selected.status === 'denied' ? `is denied at ${selected.stoppedAt === 'deny' ? 'the deny rules' : 'approval'}` : 'runs'}.` : 'Gate stages: registry validation, deny rules, approval, execution. No command selected.'}>
      <ol className="grid grid-cols-1 gap-2 @min-[36rem]:grid-cols-4">
        {STAGE_LABELS.map((s) => {
          const on = reached(s.key)
          const stop = selected?.stoppedAt === s.key
          return (
            <li
              key={s.key}
              aria-current={stop ? 'step' : undefined}
              className="rounded-sm border-2 px-2 py-1.5 text-sm leading-snug text-ink"
              style={{ borderColor: stop ? (selected?.status === 'denied' ? 'var(--lib-c1)' : 'var(--lib-c3)') : on ? 'var(--color-ink-muted)' : 'var(--color-line)', background: stop ? tint(selected?.status === 'denied' ? 'c1' : 'c3', 16) : undefined, opacity: on ? 1 : 0.55 }}
            >
              {s.text}
              {stop ? <span className="block text-xs font-semibold">{selected?.status === 'denied' ? 'stops here: denied' : 'runs'}</span> : null}
            </li>
          )
        })}
      </ol>
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-ink-muted">no commands</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-sm text-ink">
            <caption className="sr-only">Commands run through the gate</caption>
            <thead>
              <tr className="border-b-2 border-line-strong text-left text-xs">
                <th className="py-1 pr-2 font-semibold">#</th>
                <th className="py-1 pr-2 font-semibold">Command</th>
                <th className="py-1 pr-2 font-semibold">Rule matched</th>
                <th className="py-1 pr-2 font-semibold">Prompt shown</th>
                <th className="py-1 pr-2 font-semibold">Final status</th>
                <th className="py-1 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-line align-top" style={i === Math.min(sel, rows.length - 1) ? { background: tint('c2', 10) } : undefined}>
                  <td className="py-1.5 pr-2 font-mono">{i + 1}</td>
                  <td className="py-1.5 pr-2 font-mono text-xs [overflow-wrap:anywhere]">
                    {r.command}
                    {r.status === 'ok' && r.rule === null && r.command === SLIPS_COMMAND ? (
                      <span className="mt-1 block">
                        <Tag role="c1">slips past the rules</Tag>
                      </span>
                    ) : null}
                  </td>
                  <td className="py-1.5 pr-2 font-mono">{r.rule === null ? 'none' : `rule ${r.rule}`}</td>
                  <td className="py-1.5 pr-2">{r.prompt ? 'yes' : 'no'}</td>
                  <td className="py-1.5 pr-2 font-semibold" style={{ color: r.status === 'ok' ? 'var(--lib-c3)' : 'var(--lib-c1)' }}>
                    {r.status}
                  </td>
                  <td className="py-1.5">
                    <span className="flex flex-wrap gap-1">
                      <ActionButton onClick={() => setSel(i)} pressed={i === Math.min(sel, rows.length - 1)}>
                        Select
                      </ActionButton>
                      <ActionButton onClick={() => setCommands((p) => p.filter((_, j) => j !== i))}>Remove</ActionButton>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1 basis-56">
          <label htmlFor={`${uid}-new`} className="text-sm text-ink">
            New command
          </label>
          <input
            id={`${uid}-new`}
            type="text"
            value={draft}
            spellCheck={false}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') add()
            }}
            className={textInput}
          />
        </div>
        <ActionButton onClick={add} disabled={draft.trim() === ''}>
          Add row
        </ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="denied" value={String(counts.denied)} />
          <Stat label="approval prompts" value={String(counts.prompts)} />
          <Stat label="ran" value={String(counts.ran)} />
        </StatGrid>
      </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

const LAYER_DEFAULT = { m1: 0.3, m2: 0.2, m3: 0.5, s: 0.05, k: 20, T: 0.9 }
const KS = Array.from({ length: 101 }, (_, i) => i)

function I152() {
  const [v, setV] = useState(LAYER_DEFAULT)
  const set = (p: Partial<typeof LAYER_DEFAULT>) => setV((x) => ({ ...x, ...p }))
  const b = layerBounds(v.m1, v.m2, v.m3)
  const C = cumulative(v.s, v.k)
  const kT = attemptsFor(v.T, v.s)
  const curve = useMemo(() => KS.map((k) => [k, cumulative(v.s, k)] as [number, number]), [v.s])
  const blocks = [v.m1, v.m2, v.m3].map((m, i) => (m >= 1 ? i + 1 : 0)).filter(Boolean)
  const kText = kT === 'none' ? 'not reachable' : kT === 'over' ? 'more than 1000' : String(kT)
  return (
    <Fig
      id="i15-2"
      number="15.6"
      kind="Interactive"
      title="How defence layers and repeated attempts combine."
      note="Move the miss probabilities to see the band change width; raise k to watch the cumulative curve approach one."
    >
      <ControlGrid max={3}>
        <SliderField label="Miss probability of layer 1, m1" value={v.m1} min={0} max={1} step={0.01} format={(x) => f(x, 2)} onChange={(x) => set({ m1: x })} />
        <SliderField label="Miss probability of layer 2, m2" value={v.m2} min={0} max={1} step={0.01} format={(x) => f(x, 2)} onChange={(x) => set({ m2: x })} />
        <SliderField label="Miss probability of layer 3, m3" value={v.m3} min={0} max={1} step={0.01} format={(x) => f(x, 2)} onChange={(x) => set({ m3: x })} />
        <SliderField label="Success per attempt, s" value={v.s} min={0.001} max={0.5} step={0.001} format={(x) => f(x, 3)} onChange={(x) => set({ s: x })} />
        <SliderField label="Attempts k" unit="attempts" value={v.k} min={1} max={100} step={1} format={(x) => String(x)} onChange={(x) => set({ k: x })} />
        <SliderField label="Target probability T" value={v.T} min={0.5} max={0.999} step={0.001} format={(x) => f(x, 3)} onChange={(x) => set({ T: x })} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setV(LAYER_DEFAULT)} />
      </div>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Probability that an attack gets through all three layers</p>
      <ChartPlot
        x={[0, 1]}
        y={[0, 1]}
        xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        yTicks={[]}
        xFormat={(t) => f(t, 1)}
        xLabel="probability of getting through"
        height={() => 150}
        label={`Number line from 0 to 1. Lower bound L ${f(b.lower, 4)}, independent product ${f(b.independent, 4)}, upper bound U ${f(b.upper, 4)}, with the range between L and U shaded.`}
      >
        {(c: ChartCtx) => (
          <g>
            <rect x={c.sx(b.lower)} y={c.sy(0.62)} width={Math.max(2, c.sx(b.upper) - c.sx(b.lower))} height={c.sy(0.38) - c.sy(0.62)} style={{ fill: 'var(--color-ink-muted)' }} fillOpacity={0.22} />
            <Seg c={c} a={[0, 0.5]} b={[1, 0.5]} series="muted" width={1} />
            <circle cx={c.sx(b.lower)} cy={c.sy(0.5)} r={5} style={{ fill: 'var(--color-ink-muted)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <circle cx={c.sx(b.upper)} cy={c.sy(0.5)} r={5} style={{ fill: 'var(--color-ink-muted)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <circle cx={c.sx(b.independent)} cy={c.sy(0.5)} r={6} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            <Lbl c={c} at={[b.lower, 0.5]} dy={-18} anchor="start" size={11} bold>
              L
            </Lbl>
            <Lbl c={c} at={[b.upper, 0.5]} dy={-18} anchor={b.upper > 0.9 ? 'end' : 'middle'} size={11} bold>
              U
            </Lbl>
            <Lbl c={c} at={[b.independent, 0.5]} dy={28} anchor={b.independent > 0.85 ? 'end' : b.independent < 0.1 ? 'start' : 'middle'} series="lib-c1" size={12} bold>
              P_ind
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'independent product P_ind' },
          { series: 'lib-ink', text: 'L and U: the Fréchet bounds, with the shaded range between them' },
        ]}
      />
      {blocks.map((i) => (
        <StatusLine key={i} tone="warn">
          m{i} = 1: that layer blocks nothing.
        </StatusLine>
      ))}
      <p className="label-mono mb-1 mt-5 text-ink-muted">Repeated attempts</p>
      <ChartPlot
        x={[0, 100]}
        y={[0, 1]}
        xTicks={(w) => (w < 430 ? [0, 25, 50, 75, 100] : [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(t) => String(t)}
        yFormat={(t) => f(t, 1)}
        xLabel="attempts k"
        yLabel="C(k)"
        height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.6)))}
        label={`Cumulative attack success C(k) = 1 − (1 − s)^k for s = ${f(v.s, 3)}. At k = ${v.k}: ${f(C, 4)}. Target ${f(v.T, 3)} needs ${kText} attempts.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={v.T} series="lib-c3" />
            <Trace pts={curve} c={c} series="lib-c1" width={3} />
            <ClipBox c={c}>
              <VRule c={c} x={v.k} series="lib-ink" />
            </ClipBox>
            <circle cx={c.sx(v.k)} cy={c.sy(C)} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'C(k)' },
          { series: 'lib-ink', text: 'chosen k' },
          { series: 'lib-c3', text: 'target T (dashed)' },
        ]}
      />
      {v.s <= 0 ? <StatusLine tone="warn">no attempts can succeed</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Independent product P_ind" value={f(b.independent, 4)} />
          <Stat label="Lower bound L" value={f(b.lower, 4)} />
          <Stat label="Upper bound U" value={f(b.upper, 4)} />
          <Stat label={`Cumulative success C(${v.k})`} value={v.s <= 0 ? 'no attempts can succeed' : f(C, 4)} />
          <Stat label={`Attempts needed for T = ${f(v.T, 3)}`} value={kText} />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151 />
    case 'f15-2':
      return <F152 />
    case 'f15-3':
      return <F153 />
    case 'f15-4':
      return <F154 />
    case 'i15-1':
      return <I151 />
    case 'i15-2':
      return <I152 />
    default:
      return null
  }
}
