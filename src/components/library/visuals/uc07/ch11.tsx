import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { BarChart } from '@/components/library/raster-kit'
import { LegendItem, Plane, PlaneText, Poly, PolyLine, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { VLine } from '@/components/library/plot-kit'
import { DecisionTree } from './decision-tree'
import { Fig, LegendList, Lines, NumField, Panel, SDot } from './shared'
import { tint } from './tint'
import {
  AIRFARE_DEFAULT,
  AIRFARE_TREE,
  BLACKJACK_NO_INFO,
  BLACKJACK_PERFECT,
  DECK_DEFAULT,
  JUAN_TREE,
  PLAN_NAMES,
  bestPlans,
  crossing,
  deckValues,
  envelope,
  planCost,
  planLines,
  refundNeverUsed,
  screeningCounts,
  show3,
  solveTree,
  type Airfare,
  type Deck,
  type PlanKey,
  type TreeNode,
} from './math-ch11'

const usd = (v: number) => `${v < 0 ? '−' : ''}$${fmtTrim(Math.abs(v), 2)}`
const PLAN_SERIES: Record<PlanKey, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { buy: 'lib-c3', wait: 'lib-c2', refund: 'lib-c1' }

function TreeLegend() {
  return (
    <LegendList>
      <li>Square = your choice. Circle = chance. Small filled square = outcome. A box beside a node holds its value.</li>
      <LegendItem series="lib-c1">thick branch = optimal choice</LegendItem>
      <LegendItem series="lib-c2">chance branch with its probability</LegendItem>
      <li>Thin grey branch with a double bar = rejected choice.</li>
    </LegendList>
  )
}

/* ───────────── f11-1 ───────────── */

function F111() {
  const s = solveTree(JUAN_TREE)
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="Juan Lee's decision tree, solved by rolling back from the leaves."
      note="Values are annual salary in thousands of dollars. Each node value is computed from the nodes to its right; thick branches are the optimal plan."
    >
      <DecisionTree root={JUAN_TREE} label={`Juan Lee's decision tree. Job-fair nodes E and D are worth ${fmtTrim(s.value.E)}; accepting Mary's offer gives C = ${fmtTrim(s.value.C)}; B = 0.6 × 80 + 0.4 × 68 = ${fmtTrim(s.value.B)}; the root A is the larger of 72 and ${fmtTrim(s.value.B)}, so the plan is to reject ABC`} minWidth={620} leafLabelWidth={60} />
      <TreeLegend />
    </Fig>
  )
}

/* ───────────── f11-2 ───────────── */

function F112() {
  const s = solveTree(AIRFARE_TREE)
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="The airfare tree: three first moves, with the cost of each plan."
      note="Costs in dollars; at decision nodes the lower cost is chosen. The refund fee of 20 is paid only on the branch where switching pays."
    >
      <DecisionTree root={AIRFARE_TREE} label={`Airfare tree with costs in dollars: buy non-refundable ${fmtTrim(s.value.N400)}; wait a week ${fmtTrim(s.value.B)}; buy refundable ${fmtTrim(s.value.C)}, which is the lowest, so the root value is ${fmtTrim(s.value.A)}`} minWidth={640} leafLabelWidth={140} fmt={(v) => `$${fmtTrim(v, 2)}`} rowHeight={46} />
      <TreeLegend />
    </Fig>
  )
}

/* ───────────── i11-1 ───────────── */

function I111() {
  const [a, setA] = useState<Airfare>(AIRFARE_DEFAULT)
  const set = (k: keyof Airfare) => (v: number) => setA((p) => ({ ...p, [k]: v }))
  const lines = planLines(a)
  const env = useMemo(() => envelope(a), [a])
  const best = bestPlans(a)
  const costs: Record<PlanKey, number> = { buy: planCost(a, 'buy'), wait: planCost(a, 'wait'), refund: planCost(a, 'refund') }
  const x1 = crossing(a, 'buy', 'refund')
  const x2 = crossing(a, 'wait', 'refund')
  const endpoints = (['buy', 'wait', 'refund'] as PlanKey[]).flatMap((k) => [lines[k].c, lines[k].c + lines[k].m])
  const yLo = Math.min(250, Math.floor((Math.min(...endpoints) - 10) / 50) * 50)
  const yHi = Math.max(650, Math.ceil((Math.max(...endpoints) + 10) / 50) * 50)
  const winner = best[0]
  const envPts: Vec2[] = env.breaks.map((q) => [q, Math.min(...(['buy', 'wait', 'refund'] as PlanKey[]).map((k) => planCost(a, k, q)))])
  const crossingText = (q: number | null) => (q === null ? 'no crossing in [0, 1]' : fmtTrim(q, 3))
  const tie = best.length > 1
  return (
    <Fig
      id="i11-1"
      number="11.3"
      kind="Interactive"
      title="Which airfare plan is cheapest as the chance of a price drop changes?"
      note="Horizontal axis is the probability that the price falls to the low price; vertical axis is expected cost. Each plan is a line; the best plan is the lowest line."
    >
      <Plane x={[0, 1]} y={[yLo, yHi]} equal={false} aspect={0.6} maxHeight={380} tickStep={[0.1, 50]} axisLabels={['q', 'expected cost ($)']} label={`Expected cost of three airfare plans against the chance q of a price drop. At q = ${fmtTrim(a.q, 2)}: buy now ${usd(costs.buy)}, wait ${usd(costs.wait)}, refundable ${usd(costs.refund)}; best plan ${best.map((k) => PLAN_NAMES[k]).join(' or ')}`}>
        {env.winners.map((w, k) => (
          <Poly key={k} pts={[[env.breaks[k], yLo], [env.breaks[k + 1], yLo], [env.breaks[k + 1], yHi], [env.breaks[k], yHi]]} series={PLAN_SERIES[w]} opacity={0.1} width={0} />
        ))}
        {(['buy', 'wait', 'refund'] as PlanKey[]).map((k) => (
          <PolyLine key={k} pts={[[0, lines[k].c], [1, lines[k].c + lines[k].m]]} series={PLAN_SERIES[k]} width={2} />
        ))}
        <PolyLine pts={envPts} series="lib-ink" width={4.5} opacity={0.55} />
        {[x1, x2].map((x, i) => (x === null ? null : <VLine key={i} x={x} series="lib-ink" />))}
        <VLine x={a.q} series="lib-c2" dashed={false} width={1.25} />
        <SDot at={[a.q, planCost(a, winner)]} series={PLAN_SERIES[winner]} r={6} />
        <PlaneText at={[0, lines.buy.c]} offset={[6, -6]} series="lib-c3">buy now</PlaneText>
        <PlaneText at={[0, lines.wait.c]} offset={[6, -6]} series="lib-c2">wait</PlaneText>
        <PlaneText at={[1, lines.refund.c + lines.refund.m]} offset={[-6, 16]} anchor="end" series="lib-c1">refundable</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">buy now (flat)</LegendItem>
        <LegendItem series="lib-c2">wait a week</LegendItem>
        <LegendItem series="lib-c1">refundable</LegendItem>
        <li>Thick grey line = lower envelope (the plan value). Dashed verticals = crossing points. Background tint = winning plan.</li>
      </LegendList>
      <div className="mt-6 space-y-5">
        <ControlGrid max={3}>
          <NumField label="Chance of the low price q" value={a.q} min={0} max={1} step={0.01} onChange={set('q')} format={(v) => fmtTrim(v, 2)} />
          <NumField label="Refund fee f" value={a.fee} min={0} max={200} step={1} onChange={set('fee')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
          <NumField label="Low price L" value={a.L} min={100} max={450} step={5} onChange={set('L')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
          <NumField label="High price H" value={a.H} min={450} max={900} step={5} onChange={set('H')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
          <NumField label="Non-refundable price P" value={a.P} min={300} max={500} step={5} onChange={set('P')} format={(v) => fmtTrim(v, 0)} unit="dollars" />
        </ControlGrid>
        <ResetButton onClick={() => setA(AIRFARE_DEFAULT)} />
      </div>
      <StatGrid cols={4}>
        <Stat label="Buy now" value={usd(costs.buy)} />
        <Stat label="Wait a week" value={usd(costs.wait)} />
        <Stat label="Refundable" value={usd(costs.refund)} />
        <Stat label="Best plan" value={tie ? 'tie' : PLAN_NAMES[winner]} sub={tie ? best.map((k) => PLAN_NAMES[k]).join(' = ') : undefined} emphasis />
      </StatGrid>
      <Lines>
        <p>
          Buy now = refundable at q = <strong>{crossingText(x1)}</strong>
          {x1 !== null ? ` (${fmtTrim(a.R - a.P, 0)} / ${fmtTrim(a.R - a.L - a.fee, 0)} at these prices)` : ''}
        </p>
        <p>
          Wait = refundable at q = <strong>{crossingText(x2)}</strong>
        </p>
        {refundNeverUsed(a) ? <p className="font-semibold text-accent">Refund never worth using: refundable plan costs R = {fmtTrim(a.R, 0)}.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── f11-3 ───────────── */

function F113() {
  const none = solveTree(BLACKJACK_NO_INFO)
  const perfect = solveTree(BLACKJACK_PERFECT)
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="The blackjack bet, without and with perfect information."
      note="Payoffs are dollars on a $10 bet. The message changes the probability on the later branches from 0.495 to 1 or 0."
    >
      <div className="space-y-8">
        <Panel title="No information: don't bet">
          <DecisionTree root={BLACKJACK_NO_INFO} label={`No information: betting is worth ${fmtTrim(none.value.B, 2)}, not betting 0, so the value is ${fmtTrim(none.value.A, 2)}`} minWidth={520} rowHeight={48} fmt={(v) => fmtTrim(v, 3)} leafLabelWidth={50} />
        </Panel>
        <Panel title="Perfect information: a reliable message before betting">
          <DecisionTree root={BLACKJACK_PERFECT} label={`Perfect information: after the message you will win the value is 10, after the message you will lose it is 0; the root value is ${fmtTrim(perfect.value.M, 3)}`} minWidth={600} rowHeight={48} fmt={(v) => fmtTrim(v, 3)} leafLabelWidth={50} />
        </Panel>
      </div>
      <TreeLegend />
      <Lines>
        <p>
          EVPI = {fmtTrim(perfect.value.M, 3)} − {fmtTrim(none.value.A, 3)} = <strong>{fmtTrim(perfect.value.M - none.value.A, 3)}</strong>
        </p>
        <p className="text-ink-muted">The conditional probabilities on the post-message branches are 1 (they were 0.495 before the message).</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── i11-2 ───────────── */

function deckTree(w: number, S: number, id: string): TreeNode {
  return {
    kind: 'decision',
    id,
    goal: 'max',
    branches: [
      {
        label: 'Bet',
        child: {
          kind: 'chance',
          id: `${id}c`,
          branches: [
            { label: 'Win', p: w, child: { kind: 'leaf', id: `${id}w`, value: S } },
            { label: 'Lose', p: 1 - w, child: { kind: 'leaf', id: `${id}l`, value: -S } },
          ],
        },
      },
      { label: "Don't bet", child: { kind: 'leaf', id: `${id}n`, value: 0 } },
    ],
  }
}

function I112() {
  const [d, setD] = useState<Deck>(DECK_DEFAULT)
  const set = (k: keyof Deck) => (v: number) => setD((p) => ({ ...p, [k]: v }))
  const v = deckValues(d)
  const good = useMemo(() => deckTree(d.wg, d.S, 'G'), [d.wg, d.S])
  const bad = useMemo(() => deckTree(d.wb, d.S, 'H'), [d.wb, d.S])
  const top = Math.max(1, v.evpi, v.evwoi, v.evii) * 1.1
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Number((f * top).toPrecision(2)))
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="How much is a signal about the deck worth?"
      note="Signal = knowing the deck type before betting. Perfect information = knowing the result of the bet. The ordering EVII ≤ EVPI always holds."
    >
      <BarChart
        bars={[
          { value: v.evwoi, series: 'lib-c3', title: `EVWOI ${show3(v.evwoi)}` },
          { value: v.evii, series: 'lib-c2', title: `EVII ${show3(v.evii)}` },
          { value: v.evpi, series: 'lib-c1', title: `EVPI ${show3(v.evpi)}` },
        ]}
        xLabels={['EVWOI', 'EVII', 'EVPI']}
        yDomain={[0, ticks[4] || 1]}
        yTicks={ticks}
        height={190}
        label={`Bars in dollars: EVWOI ${show3(v.evwoi)}, EVII ${show3(v.evii)}, EVPI ${show3(v.evpi)}`}
      />
      <LegendList>
        <LegendItem series="lib-c3">EVWOI: value of the best bet with no information</LegendItem>
        <LegendItem series="lib-c2">EVII: gain from learning the deck type</LegendItem>
        <LegendItem series="lib-c1">EVPI: gain from knowing the result of the bet</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-5">
        <ControlGrid max={2}>
          <NumField label="Probability the deck is good, g" value={d.g} min={0} max={1} step={0.01} onChange={set('g')} format={(x) => fmtTrim(x, 2)} />
          <NumField label="Win chance in a good deck, wg" value={d.wg} min={0.3} max={0.7} step={0.005} onChange={set('wg')} format={(x) => fmtTrim(x, 3)} />
          <NumField label="Win chance in a bad deck, wb" value={d.wb} min={0.3} max={0.7} step={0.005} onChange={set('wb')} format={(x) => fmtTrim(x, 3)} />
          <NumField label="Stake S" value={d.S} min={1} max={100} step={1} onChange={set('S')} format={(x) => fmtTrim(x, 0)} unit="dollars" />
        </ControlGrid>
        <ResetButton onClick={() => setD(DECK_DEFAULT)} />
      </div>
      <StatGrid cols={4}>
        <Stat label="Pooled win chance w₀" value={v.w0.toFixed(3)} />
        <Stat label="EVWOI" value={`$${show3(v.evwoi)}`} sub={v.betNoInfo < 0 ? `betting is worth ${usd(v.betNoInfo)}` : undefined} />
        <Stat label="EVII" value={`$${show3(v.evii)}`} />
        <Stat label="EVPI" value={`$${show3(v.evpi)}`} emphasis />
      </StatGrid>
      <Lines>
        <p>
          Good deck: best action <strong>{v.good.bet ? 'bet' : "don't bet"}</strong>, value ${show3(v.good.value)}. Bad deck: best action <strong>{v.bad.bet ? 'bet' : "don't bet"}</strong>, value ${show3(v.bad.value)}.
        </p>
        {v.noUncertainty ? <p className="font-semibold text-accent">No uncertainty about the deck: EVII = 0.</p> : null}
        {!v.noUncertainty && v.signalIrrelevant ? <p className="font-semibold text-accent">The signal never changes your decision: EVII = 0.</p> : null}
      </Lines>
      <div className="mt-4 space-y-6">
        <Panel title={`Good deck (win chance ${fmtTrim(d.wg, 3)})`}>
          <DecisionTree root={good} label={`Good deck: betting is worth ${usd(d.S * (2 * d.wg - 1))}, so the best action is ${v.good.bet ? 'bet' : "don't bet"}`} minWidth={440} rowHeight={44} leafLabelWidth={40} fmt={(x) => fmtTrim(x, 3)} nodeNames={false} />
        </Panel>
        <Panel title={`Bad deck (win chance ${fmtTrim(d.wb, 3)})`}>
          <DecisionTree root={bad} label={`Bad deck: betting is worth ${usd(d.S * (2 * d.wb - 1))}, so the best action is ${v.bad.bet ? 'bet' : "don't bet"}`} minWidth={440} rowHeight={44} leafLabelWidth={40} fmt={(x) => fmtTrim(x, 3)} nodeNames={false} />
        </Panel>
      </div>
    </Fig>
  )
}

/* ───────────── f11-4 ───────────── */

const n0 = (v: number) => v.toLocaleString('en-US')

function F114() {
  const c = screeningCounts()
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="One million people tested for a rare condition: where the positives come from."
      note="Counts are for one million people. Box areas are not drawn to scale because the sick group would be invisible."
    >
      <div className="space-y-3 text-sm">
        <div className="mx-auto max-w-xs rounded-sm border border-line-strong px-3 py-2 text-center">
          <p className="font-semibold">{n0(c.sick + c.well)} people</p>
          <p className="text-ink-muted">prevalence 1 in 10,000</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { key: 'sick', title: 'Has the condition', n: c.sick, pct: '0.01%', pos: c.tp, neg: c.fn, posLabel: 'true positives', series: 'lib-c1' as const },
            { key: 'well', title: 'Does not', n: c.well, pct: '99.99%', pos: c.fp, neg: c.tn, posLabel: 'false positives', series: 'lib-c2' as const },
          ].map((g) => (
            <div key={g.key} className="min-w-0 space-y-3">
              <div className="rounded-sm border border-line-strong px-2 py-2 text-center">
                <p className="font-semibold">{g.title}</p>
                <p className="tabular-nums">{n0(g.n)} <span className="text-ink-muted">({g.pct})</span></p>
                {g.key === 'sick' ? (
                  <svg viewBox="0 0 70 70" role="img" aria-label={`Magnified view of the ${c.sick} people with the condition: ${c.tp} test positive, ${c.fn} test negative`} className="mx-auto mt-2 block w-24 max-w-full">
                    {Array.from({ length: c.sick }, (_, k) => (
                      <rect key={k} x={(k % 10) * 7} y={Math.floor(k / 10) * 7} width={5.5} height={5.5} style={{ fill: k < c.tp ? 'var(--lib-c1)' : 'var(--color-ink-muted)' }} />
                    ))}
                  </svg>
                ) : (
                  <p className="mt-2 text-xs text-ink-muted">(sick group is magnified at the left)</p>
                )}
              </div>
              <div className="rounded-sm border px-2 py-2 text-center" style={{ ...tint(g.series, 22), borderColor: `var(--${g.series})` }}>
                <p className="font-semibold">Positive: {n0(g.pos)}</p>
                <p className="text-ink-muted">{g.posLabel}</p>
              </div>
              <div className="rounded-sm border border-line-strong px-2 py-2 text-center">
                <p className="font-semibold">Negative: {n0(g.neg)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Lines>
        <p>
          Among positives: {c.tp} / ({c.tp} + {n0(c.fp)}) = {c.tp} / {n0(c.tp + c.fp)} = <strong>{c.ppv.toFixed(4)}</strong>
        </p>
        <p>
          Among negatives: {n0(c.tn)} / ({n0(c.tn)} + {c.fn}) = <strong>{c.npv.toFixed(6)}</strong>
        </p>
        <p className="text-ink-muted">Likelihood ratio 0.98 / 0.01 = 98; prior odds 1 : {n0(c.well / c.sick)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111 />
    case 'f11-2':
      return <F112 />
    case 'i11-1':
      return <I111 />
    case 'f11-3':
      return <F113 />
    case 'i11-2':
      return <I112 />
    case 'f11-4':
      return <F114 />
    default:
      return null
  }
}
