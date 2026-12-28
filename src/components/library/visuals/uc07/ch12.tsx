import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { BarChart } from '@/components/library/raster-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, fmtTrim, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Tick } from '@/components/library/plot-kit'
import { LogSliderField } from '../uc03/shared'
import { Fig, LegendList, Lines, NumField, Panel, SDot } from './shared'
import { tint } from './tint'
import {
  BIT_STRINGS,
  COIN_SIDES,
  COIN_TILE_COUNT,
  FAMILIES_PER_TYPE,
  FAMILY_TYPES,
  LAZY_CASES,
  PROSPECT_DEFAULT,
  PROSPECT_INPUT_DEFAULT,
  SWITCH_MEAN,
  SWITCH_SD,
  allDifferentMonths,
  birthdayMatch,
  boyPmf,
  familyAnswer,
  familyStatement,
  headsGiven,
  longestRunAtLeast,
  longestRuns,
  maxOpened,
  montyExact,
  onesCount,
  pairCount,
  proportionSd,
  prospectChoice,
  simulateMonty,
  switches,
  tailAbove60,
  valueFn,
  weightFn,
  type HostRule,
  type MontyRun,
  type Prospect,
} from './math-ch12'

const n0 = (v: number) => v.toLocaleString('en-US')
const RULE_NAMES: Record<HostRule, string> = { knowing: 'Knowing host', random: 'Random host', lazy: 'Lazy host' }

/* ───────────── f12-1 ───────────── */

function F121() {
  const h = headsGiven()
  const cards = ['A', 'B', 'C'] as const
  const cardTitle = { A: 'Coin A: two heads', B: 'Coin B: two tails', C: 'Coin C: head and tail' }
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="Counting six equally likely sides answers the three-coin problem."
      note="Each tile is one equally likely outcome of choosing a coin and a side. Conditioning on “a head” keeps three tiles; two of those come from the two-headed coin."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-3 @min-[34rem]:grid-cols-3">
          {cards.map((c) => (
            <div key={c} className="min-w-0 rounded-sm border border-line-strong p-2">
              <p className="mb-2 text-sm font-semibold">{cardTitle[c]}</p>
              <div className="grid grid-cols-2 gap-2">
                {COIN_SIDES.filter((s) => s.coin === c).map((s) => {
                  const head = s.face === 'H'
                  const twoHeaded = c === 'A'
                  const style: CSSProperties = head ? { background: 'var(--lib-c1)', color: 'var(--color-paper)' } : tint('lib-ink', 10)
                  if (twoHeaded) Object.assign(style, { outline: '4px solid var(--lib-c2)', outlineOffset: '-2px' })
                  return (
                    <div key={s.side} className="min-w-0 rounded-sm px-1 py-2 text-center" style={style} aria-label={`Side ${c}${s.side}, ${head ? 'head' : 'tail'}, ${n0(COIN_TILE_COUNT)} of 6,000,000 trials`}>
                      <p className="text-sm font-semibold">{c}{s.side}</p>
                      <p className="text-xl font-bold leading-tight">{s.face}</p>
                      <p className="text-xs tabular-nums">{n0(COIN_TILE_COUNT)}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-muted" aria-hidden="true">↓ keep only the rows where a head was seen: {n0(h.total)} of 6,000,000 trials</p>
        <div className="mt-2 flex h-11 w-full overflow-hidden rounded-sm border border-line-strong" role="img" aria-label={`Of ${n0(h.total)} head-trials, ${n0(h.fromA)} come from coin A (2/3) and ${n0(h.fromC)} from coin C (1/3)`}>
          <div className="flex items-center justify-center text-sm font-semibold" style={{ width: `${(h.fromA / h.total) * 100}%`, background: 'var(--lib-c2)', color: 'var(--color-paper)' }}>A: {n0(h.fromA)} = 2/3</div>
          <div className="flex items-center justify-center text-sm font-semibold" style={{ width: `${(h.fromC / h.total) * 100}%`, background: 'var(--lib-c1)', color: 'var(--color-paper)' }}>C: {n0(h.fromC)} = 1/3</div>
        </div>
      </div>
      <LegendList>
        <li>Each tile = one equally likely (coin, side) outcome; filled tiles show a head.</li>
        <LegendItem series="lib-c2">thick border: the sides of the two-headed coin</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f12-2 ───────────── */

function FamilyPanel({ rule, title }: { rule: 'fact' | 'random-child'; title: string }) {
  const heights = familyStatement(rule)
  const a = familyAnswer(rule)
  const frac = rule === 'fact' ? '1/3' : '1/2'
  return (
    <Panel title={title}>
      <div className="flex items-end gap-2" role="img" aria-label={`${title}: families making the statement — ${FAMILY_TYPES.map((t, i) => `${t} ${n0(heights[i])}`).join(', ')}; answer ${n0(a.bb)} / ${n0(a.total)} = ${frac}`}>
        {FAMILY_TYPES.map((t, i) => (
          <div key={t} className="min-w-0 flex-1 text-center">
            <p className="text-xs font-semibold tabular-nums">{n0(heights[i])}</p>
            <div className="relative mx-auto h-28 w-full max-w-[4.5rem] rounded-sm" style={{ background: 'color-mix(in srgb, var(--lib-ink) 12%, transparent)', outline: i === 0 ? '3px solid var(--lib-c2)' : undefined, outlineOffset: i === 0 ? '1px' : undefined }}>
              <div className="absolute inset-x-0 bottom-0 rounded-sm" style={{ height: `${(heights[i] / FAMILIES_PER_TYPE) * 100}%`, background: 'var(--lib-c1)' }} />
            </div>
            <p className="mt-1 text-sm font-semibold">{t}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm">{n0(a.bb)} / {n0(a.total)} = <strong>{frac}</strong></p>
    </Panel>
  )
}

function F122() {
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="The same words, two different processes: one third or one half."
      note="Heights count the families that would produce the statement out of 4 million. The only thing that differs between panels is the rule that decides what the parent says."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[36rem]:grid-cols-2">
          <FamilyPanel rule="fact" title="Family-fact rule: “at least one is a boy”" />
          <FamilyPanel rule="random-child" title="Mention-a-random-child rule" />
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">families that make the statement (out of 1,000,000 of each type)</LegendItem>
        <LegendItem series="lib-c2">outline: the B-B column (both children boys)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────── i12-1 ───────────── */

function Doors({ n, k }: { n: number; k: number }) {
  const compact = n > 12
  return (
    <div className="flex flex-wrap justify-center gap-2" role="img" aria-label={`${n} doors: you picked door 1; doors ${n - k + 1} to ${n} are open and show goats; the other ${n - 1 - k} doors are closed`}>
      {Array.from({ length: n }, (_, i) => {
        const id = i + 1
        const mine = id === 1
        const open = id > n - k
        const style: CSSProperties = mine
          ? { border: '3px solid var(--lib-c1)', background: 'color-mix(in srgb, var(--lib-c1) 14%, transparent)' }
          : open
            ? { border: '1.5px solid var(--color-line-strong)', opacity: 0.55, background: 'color-mix(in srgb, var(--lib-ink) 10%, transparent)' }
            : { border: '2.5px solid var(--lib-c2)', background: 'color-mix(in srgb, var(--lib-c2) 12%, transparent)' }
        return compact ? (
          <div key={id} className="flex h-8 w-8 items-center justify-center rounded-[3px] text-xs font-semibold" style={style}>{open ? 'G' : id}</div>
        ) : (
          <div key={id} className="flex h-16 w-12 flex-col items-center justify-center rounded-t-lg text-sm font-semibold" style={style}>
            <span>{id}</span>
            <span className="text-xs font-normal text-ink-muted">{mine ? 'yours' : open ? 'goat' : ''}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Largest door count of the interactive (n slider max); k's slider spans 1 … n − 2 for this n. */
const MONTY_MAX_DOORS = 50

function I121() {
  const [nRaw, setN] = useState(3)
  const [kRaw, setK] = useState(1)
  const [ruleRaw, setRule] = useState<HostRule>('knowing')
  const [M, setM] = useState(6000)
  const [run, setRun] = useState<{ key: string; res: MontyRun } | null>(null)
  const n = nRaw
  const k = Math.max(1, Math.min(kRaw, maxOpened(n)))
  const clamped = kRaw > maxOpened(n)
  const lazyOk = n === 3 && k === 1
  const rule: HostRule = ruleRaw === 'lazy' && !lazyOk ? 'knowing' : ruleRaw
  const ex = montyExact(n, k, rule)
  const key = `${n}|${k}|${rule}|${M}`
  const sim = run && run.key === key ? run.res : null
  const reset = () => {
    setN(3)
    setK(1)
    setRule('knowing')
    setM(6000)
    setRun(null)
  }
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      title="How the host's rule changes whether you should switch."
      note="You pick door 1. The bars show the chance that staying or switching to one specific other unopened door wins, for the chosen host rule. The doors look the same on screen under every rule; only the rule that produced the picture changes the answer."
    >
      <Doors n={n} k={k} />
      <LegendList>
        <LegendItem series="lib-c1">your door (door 1)</LegendItem>
        <LegendItem series="lib-c2">other closed doors</LegendItem>
        <li>Grey doors are open and show goats (the highest-numbered doors).</li>
      </LegendList>
      {ex ? (
        <div className="mt-4">
          <BarChart
            bars={[{ value: ex.stay, series: 'lib-c1' }, { value: ex.switchOne, series: 'lib-c2' }]}
            xLabels={['stay', 'switch to one other door']}
            yDomain={[0, 1]}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            ghost={sim ? [sim.stayRate, sim.switchRate] : undefined}
            ghostSeries="lib-ink"
            height={190}
            label={`Winning chance: stay ${ex.stay.toFixed(4)}, switch to one specific unopened door ${ex.switchOne.toFixed(4)}${sim ? `; simulated estimates ${sim.stayRate.toFixed(4)} and ${sim.switchRate.toFixed(4)} from ${n0(sim.games)} games` : ''}`}
          />
          {sim ? <p className="text-xs text-ink-muted">Dashed markers: simulated estimates from {n0(sim.games)} games.</p> : null}
        </div>
      ) : null}
      <div className="mt-6 space-y-5">
        <ControlGrid max={2}>
          <NumField label="Number of doors n" value={n} min={3} max={50} step={1} onChange={setN} format={(v) => String(Math.round(v))} />
          <NumField label="Doors opened k" value={kRaw} min={1} max={maxOpened(MONTY_MAX_DOORS)} step={1} onChange={setK} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        {clamped ? <p role="status" className="text-sm text-accent">The host can open at most n − 2 doors: k = {k} is used for n = {n}.</p> : null}
        <div>
          <p className="label-mono mb-1 text-ink-muted">Host rule</p>
          <ButtonRow label="Host rule">
            {(['knowing', 'random', 'lazy'] as HostRule[]).map((r) => (
              <ActionButton key={r} pressed={rule === r} disabled={r === 'lazy' && !lazyOk} onClick={() => setRule(r)}>
                {RULE_NAMES[r]}
              </ActionButton>
            ))}
          </ButtonRow>
          {!lazyOk ? <p className="mt-1 text-sm text-ink-muted">Lazy host: defined for 3 doors only (with one door opened).</p> : null}
        </div>
        <ControlGrid max={2}>
          <LogSliderField label="Simulated games M" value={M} min={100} max={600000} onChange={(v) => setM(Math.max(100, Math.round(v / 100) * 100))} rangeMessage="M must be between 100 and 600,000." />
        </ControlGrid>
        <ButtonRow label="Simulation">
          <ActionButton onClick={() => setRun({ key, res: simulateMonty(n, k, rule, M, 12) as MontyRun })} disabled={!ex}>Run simulation</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      {ex ? (
        <>
          <StatGrid cols={2}>
            <Stat label="P(stay wins)" value={ex.stay.toFixed(4)} />
            <Stat label="P(switch to one specific unopened door wins)" value={ex.switchOne.toFixed(4)} sub={`${ex.unopenedOthers} unopened other door${ex.unopenedOthers === 1 ? '' : 's'}`} emphasis />
          </StatGrid>
          <Lines>
            <p className="text-ink-muted">Next simulation: {n0(M)} games (use Run simulation).</p>
            {rule === 'knowing' ? <p>Any switch strategy wins with probability (n − 1)/n = {ex.switchAny.toFixed(4)} in total.</p> : null}
            {rule === 'random' ? <p>Games where a randomly opened door showed the car are discarded: stay and switch are then equal.</p> : null}
            {rule === 'lazy'
              ? LAZY_CASES.map((c) => (
                  <p key={c.opened}>
                    Host opens door {c.opened} (probability {fmtTrim(c.probability, 3)}): switching to door {c.switchTo} wins {fmtTrim(c.switchWins, 3)}; staying wins {fmtTrim(c.stayWins, 3)}.
                  </p>
                ))
              : null}
            {sim ? (
              <p>
                Estimate from {n0(sim.games)} games: stay {sim.stayRate.toFixed(4)}, switch {sim.switchRate.toFixed(4)}
                {sim.games < 1000 ? ' (small sample: expect visible error)' : ''}.
                {sim.lazy ? ` Switching wins ${sim.lazy.open3 === null ? '—' : sim.lazy.open3.toFixed(3)} after door 3 opens and ${sim.lazy.open2 === null ? '—' : sim.lazy.open2.toFixed(3)} after door 2 opens (estimates).` : ''}
              </p>
            ) : null}
          </Lines>
        </>
      ) : null}
    </Fig>
  )
}

/* ───────────── f12-3 ───────────── */

const PEOPLE = Array.from({ length: 29 }, (_, k) => k + 2)

function LinkDiagram({ n }: { n: number }) {
  const r = 38
  const pts = Array.from({ length: n }, (_, i): Vec2 => [50 + r * Math.sin((2 * Math.PI * i) / n), 50 - r * Math.cos((2 * Math.PI * i) / n)])
  return (
    <figure className="m-0 w-24 text-center">
      <svg viewBox="0 0 100 100" role="img" aria-label={`${n} people joined by ${pairCount(n)} links`} className="block h-auto w-full">
        {pts.flatMap((a, i) => pts.slice(i + 1).map((b, j) => <line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: 'var(--color-ink-muted)', opacity: n > 8 ? 0.4 : 0.8 }} strokeWidth={n > 8 ? 0.7 : 1.2} />)).slice(0)}
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={n > 8 ? 3 : 4.5} style={{ fill: 'var(--lib-c1)' }} />
        ))}
      </svg>
      <figcaption className="text-xs leading-tight text-ink-muted">n = {n}<br />{pairCount(n)} link{pairCount(n) === 1 ? '' : 's'}</figcaption>
    </figure>
  )
}

function F123() {
  const match: Vec2[] = PEOPLE.map((n) => [n, birthdayMatch(n)])
  const months: Vec2[] = PEOPLE.filter((n) => n <= 12).map((n) => [n, allDifferentMonths(n)])
  const xTicks: Tick[] = [2, 5, 10, 15, 20, 25, 30].map((v) => ({ v }))
  const yTicks: Tick[] = [0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: fmtTrim(v, 2) }))
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="The birthday paradox: matching birthdays versus all-different months, 2 to 30 people."
      note="Birthdays are modelled as 365 equally likely days and months as 12 equally likely months, all independent. The months curve ends at n = 12 with probability 5.37 × 10⁻⁵ on a linear axis, so it looks like zero from n = 6 on. The inset counts pairs of people."
    >
      <Plane x={[2, 30]} y={[0, 1]} equal={false} aspect={0.6} maxHeight={380} bare label="Probability against the number of people from 2 to 30: the chance that at least two share a birthday rises through 0.0082 at 3 people and 0.1670 at 12 to 0.5073 at 23; the chance that all have different birth months falls from 0.7639 at 3 people to 0.0000537 at 12 and is 0 beyond">
        <TickGrid xTicks={xTicks} yTicks={yTicks} xLabel="people n" yLabel="probability" />
        <HLine y={0.5} series="lib-ink" />
        <Curve pts={match} series="lib-c1" width={2.5} />
        <Curve pts={months} series="lib-c2" width={2.5} />
        {[3, 12, 23].map((n) => (
          <SDot key={`m${n}`} at={[n, birthdayMatch(n)]} series="lib-c1" r={5} />
        ))}
        {[3, 12].map((n) => (
          <SDot key={`d${n}`} at={[n, allDifferentMonths(n)]} series="lib-c2" r={5} />
        ))}
        <PlaneText at={[3, birthdayMatch(3)]} offset={[8, -8]} series="lib-c1">{`n = 3: ${birthdayMatch(3).toFixed(4)}`}</PlaneText>
        <PlaneText at={[3, allDifferentMonths(3)]} offset={[8, -8]} series="lib-c2">{`n = 3: ${allDifferentMonths(3).toFixed(4)}`}</PlaneText>
        <PlaneText at={[12, birthdayMatch(12)]} offset={[8, -8]} series="lib-c1">{`n = 12: ${birthdayMatch(12).toFixed(4)}`}</PlaneText>
        <PlaneText at={[12, allDifferentMonths(12)]} offset={[8, -10]} series="lib-c2">{`n = 12: 5.37e-5 (1 in ${n0(Math.round(1 / allDifferentMonths(12)))})`}</PlaneText>
        <PlaneText at={[23, birthdayMatch(23)]} offset={[-8, 18]} anchor="end" series="lib-c1">{`n = 23: ${birthdayMatch(23).toFixed(4)}`}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">at least two share a birthday</LegendItem>
        <LegendItem series="lib-c2">all in different months</LegendItem>
        <LegendItem series="lib-ink">dashed line: probability 0.5</LegendItem>
      </LegendList>
      <div className="mt-4 flex flex-wrap items-end gap-4" role="group" aria-label="Inset: dots and links for 2, 3, 4, 12 and 16 people with 1, 3, 6, 66 and 120 links">
        {[2, 3, 4, 12, 16].map((n) => (
          <LinkDiagram key={n} n={n} />
        ))}
      </div>
    </Fig>
  )
}

/* ───────────── f12-4 ───────────── */

function BoyBars({ n, yMax, yStep }: { n: number; yMax: number; yStep: number }) {
  const t = tailAbove60(n)
  const ks = Array.from({ length: n + 1 }, (_, k) => k)
  const yTicks: Tick[] = Array.from({ length: Math.round(yMax / yStep) + 1 }, (_, i) => ({ v: Number((i * yStep).toFixed(3)), label: fmtTrim(i * yStep, 2) }))
  return (
    <Panel title={`${n} births (standard deviation of the proportion ${proportionSd(n).toFixed(n === 15 ? 3 : 4)})`}>
      <Plane x={[0, 1]} y={[0, yMax]} equal={false} aspect={0.42} maxHeight={240} bare label={`Distribution of the proportion of boys among ${n} births; the probability of more than 60 percent boys is ${t.probability.toFixed(4)}`}>
        <TickGrid xTicks={[0, 0.2, 0.4, 0.5, 0.6, 0.8, 1].map((v) => ({ v, label: fmtTrim(v, 1) }))} yTicks={yTicks} xLabel="proportion of boys" yLabel="probability" />
        <BoyBarShapes n={n} ks={ks} from={t.from} />
        <VLine x={0.6} series="lib-c2" />
        <VLine x={0.5} series="lib-ink" dashed={false} dotted />
        <PlaneText at={[0.62, yMax * 0.9]} series="lib-c2">{`P(> 60% boys) = ${t.probability.toFixed(4)}`}</PlaneText>
      </Plane>
    </Panel>
  )
}

function BoyBarShapes({ n, ks, from }: { n: number; ks: number[]; from: number }) {
  const { sx, sy } = usePlane()
  const w = Math.max(1.5, (sx(1) - sx(0)) / n - 1.5)
  return (
    <g>
      {ks.map((k) => {
        const p = boyPmf(n, k)
        return <rect key={k} x={sx(k / n) - w / 2} y={sy(p)} width={w} height={Math.max(0, sy(0) - sy(p))} style={{ fill: k >= from ? 'var(--lib-c2)' : 'var(--lib-c1)', fillOpacity: 0.85 }} />
      })}
    </g>
  )
}

function F124() {
  const a = tailAbove60(15)
  const b = tailAbove60(45)
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="Small samples vary more: the share of boys in 15 births versus 45 births."
      note="Each birth is a boy with probability 1/2, independently. Shaded bars are the days with more than 60 percent boys. Same centre, different spread."
    >
      <div className="space-y-6">
        <BoyBars n={15} yMax={0.25} yStep={0.05} />
        <BoyBars n={45} yMax={0.14} yStep={0.02} />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">proportion of boys, bar height = probability</LegendItem>
        <LegendItem series="lib-c2">more than 60 percent boys (dashed line at 0.6; dotted line at 0.5)</LegendItem>
      </LegendList>
      <Lines>
        <p>
          15 births: k ≥ {a.from} boys, {n0(a.count)} / 32,768 = <strong>{a.probability.toFixed(4)}</strong>. 45 births: k ≥ {b.from}, probability <strong>{b.probability.toFixed(4)}</strong>.
        </p>
        <p>Ratio {a.probability.toFixed(4)} / {b.probability.toFixed(4)} = <strong>{(a.probability / b.probability).toFixed(1)}</strong>.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── f12-5 ───────────── */

function Strip({ name, s }: { name: 'A' | 'B' | 'C'; s: string }) {
  const cell = 8
  const best = longestRuns(s)
  return (
    <div>
      <svg viewBox={`0 0 ${cell * 100 + 4} ${cell + 8}`} role="img" aria-label={`String ${name}: 100 digits, ${onesCount(s)} ones, longest run ${best[0].length}, ${switches(s)} switches`} className="block h-auto w-full">
        {[...s].map((ch, i) => (
          <rect key={i} x={2 + i * cell} y={4} width={cell - 1} height={cell} style={{ fill: ch === '1' ? 'var(--lib-c1)' : 'color-mix(in srgb, var(--lib-ink) 12%, transparent)' }} />
        ))}
        {best.map((r) => (
          <rect key={r.start} x={2 + r.start * cell - 1.5} y={2} width={r.length * cell + 1} height={cell + 4} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
        ))}
      </svg>
      <p className="mt-1 text-sm">
        <strong>{name}</strong>: ones {onesCount(s)}, longest run {best[0].length}, switches {switches(s)}
      </p>
    </div>
  )
}

function F125() {
  const strings = [['A', BIT_STRINGS.A], ['B', BIT_STRINGS.B], ['C', BIT_STRINGS.C]] as const
  const runRows = [5, 6, 7, 8]
  const runProb = runRows.map((r) => longestRunAtLeast(r))
  const marks = strings.map(([name, s]) => ({ name, v: switches(s) }))
  return (
    <Fig
      id="f12-5"
      number="12.6"
      synthesis
      title="Three 100-digit strings and their runs: do they look random?"
      note="Computed by the author from the strings printed on the lecture slide; the lecture's intended answer is not stated in the slides. Reference values assume 100 independent fair digits."
    >
      <div className="space-y-4">
        {strings.map(([name, s]) => (
          <Strip key={name} name={name} s={s} />
        ))}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">digit 1 (digit 0 is light)</LegendItem>
        <LegendItem series="lib-c2">outline: a longest run (length 5 in each string)</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <Panel title={`Switches for 100 fair digits: mean ${SWITCH_MEAN}, standard deviation ${SWITCH_SD.toFixed(2)}`}>
          <Plane x={[30, 70]} y={[0, 1]} equal={false} aspect={0.28} maxHeight={150} bare label={`Number line of switches: the band from ${fmtTrim(SWITCH_MEAN - SWITCH_SD, 1)} to ${fmtTrim(SWITCH_MEAN + SWITCH_SD, 1)} is within one standard deviation of the mean ${SWITCH_MEAN}; strings A, B and C have ${marks.map((m) => m.v).join(', ')} switches`}>
            <TickGrid xTicks={[30, 40, 50, 60, 70].map((v) => ({ v }))} yTicks={[]} xLabel="switches" />
            <BandRect from={SWITCH_MEAN - SWITCH_SD} to={SWITCH_MEAN + SWITCH_SD} />
            <VLine x={SWITCH_MEAN} series="lib-ink" />
            {marks.map((m) => (
              <g key={m.name}>
                <SDot at={[m.v, 0.45]} series="lib-c1" r={6} />
                <PlaneText at={[m.v, 0.45]} anchor="middle" offset={[0, -14]} series="lib-c1">{`${m.name} ${m.v}`}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
        <Panel title="Chance that the longest run is at least r (100 fair digits)">
          <BarChart bars={runProb.map((p) => ({ value: p, series: 'lib-c3' }))} first={5} xLabels={runRows.map((r) => `r ≥ ${r}`)} yDomain={[0, 1]} yTicks={[0, 0.25, 0.5, 0.75, 1]} height={180} label={`Probability that the longest run is at least 5, 6, 7, 8: ${runProb.map((p) => p.toFixed(4)).join(', ')}`} />
          <p className="mt-1 text-sm text-ink-muted">{runRows.map((r, i) => `r ≥ ${r}: ${runProb[i].toFixed(4)}`).join(' · ')}</p>
        </Panel>
      </div>
    </Fig>
  )
}

function BandRect({ from, to }: { from: number; to: number }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(from)} y={sy(1)} width={sx(to) - sx(from)} height={sy(0) - sy(1)} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.2 }} />
}

/* ───────────── f12-6 ───────────── */

function ValueCurve({ alpha, lambda, extent, marks }: { alpha: number; lambda: number; extent: number; marks: { x: number; label: string; off: Vec2; anchor?: 'start' | 'end' }[] }) {
  const pts = sampleFn((x) => valueFn(x, alpha, lambda), -extent, extent, 300)
  return (
    <>
      <Curve pts={pts} series="lib-c1" width={2.5} />
      {marks.map((m) => (
        <g key={m.x}>
          <SDot at={[m.x, valueFn(m.x, alpha, lambda)]} series="lib-c1" r={4.5} />
          <PlaneText at={[m.x, valueFn(m.x, alpha, lambda)]} offset={m.off} anchor={m.anchor ?? 'start'} className="fill-ink text-[12px]">{m.label}</PlaneText>
        </g>
      ))}
    </>
  )
}

function WeightCurves({ gains, losses, mark }: { gains: number; losses: number; mark?: { p: number; gamma: number } }) {
  return (
    <>
      <Curve pts={[[0, 0], [1, 1]]} muted dashed width={1.5} />
      <Curve pts={sampleFn((p) => weightFn(p, losses), 0, 1, 240)} series="lib-c2" width={2.5} />
      <Curve pts={sampleFn((p) => weightFn(p, gains), 0, 1, 240)} series="lib-c1" width={2.5} />
      {mark ? <SDot at={[mark.p, weightFn(mark.p, mark.gamma)]} series="lib-c3" r={5.5} /> : null}
    </>
  )
}

function F126() {
  const { alpha, lambda, gammaGain, gammaLoss } = PROSPECT_DEFAULT
  const vmark = (x: number, off: Vec2, anchor?: 'start' | 'end') => ({ x, label: `v(${x < 0 ? '−' : ''}${n0(Math.abs(x))}) = ${valueFn(x, alpha, lambda).toFixed(2).replace('-', '−')}`, off, anchor })
  return (
    <Fig
      id="f12-6"
      number="12.7"
      title="The two curves of prospect theory: a loss-averse value function and a probability-weighting function."
      note="Parameters α = 0.88, λ = 2.25, γ = 0.61 (gains) and 0.69 (losses) are the estimates of Tversky and Kahneman (1992); other studies find other values."
    >
      <div className="space-y-8">
        <Panel title="Value function v(x), dollars">
          <Plane x={[-1000, 1000]} y={[-2200, 1000]} equal={false} aspect={0.8} maxHeight={420} tickStep={[500, 500]} label="Value function: v(x) = x^0.88 for gains and −2.25 (−x)^0.88 for losses; v(900) = 397.86, v(1000) = 436.52, v(−900) = −895.19, v(−1000) = −982.16">
            <ValueCurve alpha={alpha} lambda={lambda} extent={1000} marks={[vmark(900, [-8, -14], 'end'), vmark(1000, [-8, 18], 'end'), vmark(-900, [10, -12]), vmark(-1000, [10, 18])]} />
          </Plane>
        </Panel>
        <Panel title="Probability weighting w(p)">
          <Plane x={[0, 1]} y={[0, 1]} tickStep={0.25} maxHeight={420} label="Weighting functions: gains with gamma 0.61 and losses with gamma 0.69 against the dashed diagonal w(p) = p; for gains w(0.1) = 0.186, w(0.5) = 0.421, w(0.9) = 0.712, w(0.99) = 0.912">
            <WeightCurves gains={gammaGain} losses={gammaLoss} />
            {[0.1, 0.5, 0.9, 0.99].map((p, i) => (
              <g key={p}>
                <SDot at={[p, weightFn(p, gammaGain)]} series="lib-c1" r={4.5} />
                <PlaneText at={[p, weightFn(p, gammaGain)]} offset={i < 2 ? [8, 16] : [-8, 16]} anchor={i < 2 ? 'start' : 'end'} className="fill-ink text-[12px]">{`w(${p}) = ${weightFn(p, gammaGain).toFixed(3)}`}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">value function; weighting for gains (γ = 0.61)</LegendItem>
        <LegendItem series="lib-c2">weighting for losses (γ = 0.69)</LegendItem>
        <li>Dashed diagonal: w(p) = p, no distortion.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────── i12-2 ───────────── */

function I122() {
  const [s, setS] = useState<Prospect>(PROSPECT_INPUT_DEFAULT)
  const set = <K extends keyof Prospect>(k: K) => (v: Prospect[K]) => setS((p) => ({ ...p, [k]: v }))
  const r = useMemo(() => prospectChoice(s), [s])
  const sign = s.domain === 'gains' ? 1 : -1
  const gamma = s.domain === 'gains' ? s.gammaGain : s.gammaLoss
  const extent = Math.max(1000, Math.ceil((Math.max(s.sure, s.prize) * 1.1) / 500) * 500)
  const vOf = (y: number) => valueFn(y, s.alpha, s.lambda)
  const lowV = vOf(-extent)
  const highV = vOf(extent)
  const money = (v: number) => `${v < -0.005 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const bad = !(s.sure > 0) || !(s.prize > 0)
  const verdict = r.choice === 'indifferent' ? 'indifferent: equal prospect values' : r.choice === 'sure amount' ? 'Choose the sure amount' : r.choice === 'gamble' ? 'Choose the gamble' : ''
  const bars = [Math.abs(r.v1) < 5e-3 ? 0 : r.v1, Math.abs(r.v2) < 5e-3 ? 0 : r.v2]
  const lo = Math.min(0, ...bars)
  const hi = Math.max(0, ...bars)
  const span = Math.max(1, hi - lo)
  const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find((x) => span / x <= 5) ?? 2000
  const yLo = Math.floor(lo / step) * step
  const yHi = Math.ceil(hi / step) * step || step
  const yTicks = Array.from({ length: Math.round((yHi - yLo) / step) + 1 }, (_, i) => yLo + i * step)
  return (
    <Fig
      id="i12-2"
      number="12.8"
      kind="Interactive"
      title="Prospect value of a sure amount versus a gamble: change the curves and watch the choice flip."
      note="Both options always have the same sign of outcome. Parameters default to the estimates of Tversky and Kahneman (1992). Change them to see how much bending or loss aversion is needed to reverse a choice."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2">
          <Panel title="Value function v(y), dollars">
            <Plane x={[-extent, extent]} y={[Math.min(lowV, highV) * 1.05, Math.max(lowV, highV) * 1.05]} equal={false} aspect={0.8} maxHeight={320} axisLabels={['y', 'v(y)']} label={`Value function with the sure amount at ${sign * s.sure} (value ${r.v1.toFixed(2)}) and the prize at ${sign * s.prize} (value ${vOf(sign * s.prize).toFixed(2)})`}>
              <Curve pts={sampleFn(vOf, -extent, extent, 300)} series="lib-c1" width={2.5} />
              {!bad ? (
                <>
                  <SDot at={[sign * s.sure, vOf(sign * s.sure)]} series="lib-c2" r={6} />
                  <PlaneText at={[sign * s.sure, vOf(sign * s.sure)]} offset={[sign > 0 ? -8 : 8, sign > 0 ? 18 : -10]} anchor={sign > 0 ? 'end' : 'start'} series="lib-c2">sure</PlaneText>
                  <SDot at={[sign * s.prize, vOf(sign * s.prize)]} series="lib-c3" r={6} />
                  <PlaneText at={[sign * s.prize, vOf(sign * s.prize)]} offset={[sign > 0 ? -8 : 8, sign > 0 ? -10 : 18]} anchor={sign > 0 ? 'end' : 'start'} series="lib-c3">prize</PlaneText>
                </>
              ) : null}
            </Plane>
          </Panel>
          <Panel title={`Probability weighting w(p), γ = ${fmtTrim(gamma, 2)}`}>
            <Plane x={[0, 1]} y={[0, 1]} tickStep={0.25} maxHeight={320} axisLabels={['p', 'w(p)']} label={`Weighting function with gamma ${gamma}: w(${s.p}) = ${r.w.toFixed(4)}`}>
              <WeightCurves gains={gamma} losses={gamma} mark={{ p: s.p, gamma }} />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">curves (dashed diagonal: w(p) = p)</LegendItem>
        <LegendItem series="lib-c2">sure amount</LegendItem>
        <LegendItem series="lib-c3">prize (the gamble pays it with probability p, otherwise 0)</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-5">
        <div>
          <p className="label-mono mb-1 text-ink-muted">Domain</p>
          <Toggle label="Domain" value={s.domain} options={[{ value: 'gains', label: 'Gains' }, { value: 'losses', label: 'Losses' }]} onChange={(v) => set('domain')(v as Prospect['domain'])} />
        </div>
        <ControlGrid max={3}>
          <NumField label="Sure amount |s|" value={s.sure} min={0} max={2000} step={10} onChange={set('sure')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
          <NumField label="Prize |x|" value={s.prize} min={0} max={5000} step={10} onChange={set('prize')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
          <NumField label="Probability p" value={s.p} min={0} max={1} step={0.01} onChange={set('p')} format={(v) => fmtTrim(v, 2)} />
          <NumField label="α (curvature)" value={s.alpha} min={0.3} max={1} step={0.01} onChange={set('alpha')} format={(v) => fmtTrim(v, 2)} />
          <NumField label="λ (loss aversion)" value={s.lambda} min={1} max={4} step={0.05} onChange={set('lambda')} format={(v) => fmtTrim(v, 2)} />
          <NumField label="γ for gains" value={s.gammaGain} min={0.3} max={1} step={0.01} onChange={set('gammaGain')} format={(v) => fmtTrim(v, 2)} />
          <NumField label="γ for losses" value={s.gammaLoss} min={0.3} max={1} step={0.01} onChange={set('gammaLoss')} format={(v) => fmtTrim(v, 2)} />
        </ControlGrid>
        <ResetButton onClick={() => setS(PROSPECT_INPUT_DEFAULT)} />
      </div>
      <div className="mt-4">
        <BarChart
          bars={[{ value: bars[0], series: 'lib-c2' }, { value: bars[1], series: 'lib-c3' }]}
          xLabels={['V1 sure amount', 'V2 gamble']}
          yDomain={[yLo, yHi]}
          yTicks={yTicks}
          height={190}
          label={`Prospect values: V1 for the sure amount ${r.v1.toFixed(2)}, V2 for the gamble ${r.v2.toFixed(2)}`}
        />
      </div>
      <StatGrid cols={4}>
        <Stat label="E1 (sure)" value={money(r.e1)} />
        <Stat label="E2 (gamble)" value={money(r.e2)} />
        <Stat label="V1" value={bars[0].toFixed(2).replace('-', '−')} />
        <Stat label="V2" value={bars[1].toFixed(2).replace('-', '−')} />
      </StatGrid>
      <Lines>
        <p>w({fmtTrim(s.p, 2)}) = <strong>{r.w.toFixed(4)}</strong></p>
        <p className="text-ink-muted">
          γ for gains = {fmtTrim(s.gammaGain, 2)}, γ for losses = {fmtTrim(s.gammaLoss, 2)}; the {s.domain === 'gains' ? 'gains' : 'losses'} value is used here.
        </p>
        {bad ? (
          <p role="status" className="font-semibold text-accent">Choose values greater than zero.</p>
        ) : (
          <p role="status" className="inline-block rounded-sm border border-accent px-3 py-1 font-semibold text-accent">{verdict}</p>
        )}
      </Lines>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch12Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f12-1':
      return <F121 />
    case 'f12-2':
      return <F122 />
    case 'i12-1':
      return <I121 />
    case 'f12-3':
      return <F123 />
    case 'f12-4':
      return <F124 />
    case 'f12-5':
      return <F125 />
    case 'f12-6':
      return <F126 />
    case 'i12-2':
      return <I122 />
    default:
      return null
  }
}
