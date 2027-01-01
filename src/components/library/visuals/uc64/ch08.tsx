import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { DArrow, DBox, DText, Fig, HRule, HatchDef, Key, Lbl, Lines, Panel, PanelGrid, Reading, StaticFrame, Trace, VRule, f, roleColour, thousands, type Pnt, type Role } from './shared'
import { ActionButton, MarkList, NumMark, StatusLine, Swatch, tint } from './marks'
import {
  LEDGER,
  TEAM_DEFAULTS,
  channelsHybrid,
  channelsOrchestrated,
  channelsSwarm,
  collisionProbability,
  criticalPath,
  drawEdits,
  earliestFinish,
  expectedSharedPerPair,
  sharedFiles,
  team,
  teamTime,
  totalWork,
  type Pattern,
  type TeamParams,
} from './math-ch08'

/* ───────────────────────── f8-1 ───────────────────────── */

const RUNGS: { title: string[]; desc: string; example: string; role: Role; fill: number }[] = [
  { title: ['Model'], desc: 'one call', example: 'Answer one prompt', role: 'c1', fill: 0.14 },
  { title: ['Workflow or', 'compound AI system'], desc: 'calls ordered by code', example: 'Triage a bug report', role: 'c1', fill: 0.06 },
  { title: ['Agent'], desc: 'model chooses steps in a loop', example: 'Implement a feature', role: 'c2', fill: 0.14 },
  { title: ['Multi-agent system'], desc: 'several agents, one goal', example: 'Maintain a repository', role: 'c3', fill: 0.14 },
]

function F81() {
  const top = 34
  const h = 104
  const gap = 28
  const total = top + RUNGS.length * h + (RUNGS.length - 1) * gap + 30
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The ladder of system complexity, from a single model call to a multi-agent system."
      evidence={['SYNTHESIS']}
      note="Top to bottom is increasing engineering complexity, not increasing intelligence. The examples are the lecture's own; the dashed note on the last rung is the lecture's recommendation to start from a strong single-agent baseline. A rung is justified only when the rung below fails the task."
    >
      <StaticFrame w={280} h={total} maxWidth={380} label="A ladder of four boxes from simple at the top to complex at the bottom: Model (one call, answer one prompt), Workflow or compound AI system (calls ordered by code, triage a bug report), Agent (model chooses steps in a loop, implement a feature), Multi-agent system (several agents, one goal, maintain a repository; add only for a measured bottleneck).">
        <DText x={4} y={12} lines={['Simple']} anchor="start" bold halo={false} />
        <DArrow pts={[[14, 24], [14, total - 28]]} role="muted" width={2} head={9} />
        <DText x={4} y={total - 12} lines={['Complex']} anchor="start" bold halo={false} />
        {RUNGS.map((r, i) => {
          const y = top + i * (h + gap)
          const last = i === RUNGS.length - 1
          return (
            <g key={r.desc}>
              <DBox x={34} y={y} w={242} h={h} lines={[...r.title, r.desc, `Example: ${r.example}`]} titleLines={r.title.length} role={last ? 'c3' : r.role} fill={r.fill} dashed={false} size={12.5} />
              {last ? <rect x={30} y={y - 4} width={250} height={h + 8} rx={8} fill="none" style={{ stroke: roleColour('c4') }} strokeWidth={2} strokeDasharray="6 4" /> : null}
              {i < RUNGS.length - 1 ? <DArrow pts={[[155, y + h + 4], [155, y + h + gap - 4]]} role="muted" width={1.8} head={8} /> : null}
            </g>
          )
        })}
      </StaticFrame>
      <p className="mt-2 text-sm leading-snug" style={{ color: 'var(--lib-c4)' }}>
        Dashed outline on the last rung: add only for a measured bottleneck.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

const CX = 130
const CY = 96
const R = 70
const verts: Pnt[] = Array.from({ length: 5 }, (_, i) => {
  const a = ((-90 + 72 * i) * Math.PI) / 180
  return [CX + R * Math.cos(a), CY + R * Math.sin(a)]
})

function Worker({ at, n }: { at: Pnt; n: number }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={18} style={{ fill: 'var(--color-paper)' }} />
      <circle cx={at[0]} cy={at[1]} r={18} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.16, stroke: 'var(--lib-c1)' }} strokeWidth={2} />
      <DText x={at[0]} y={at[1]} lines={[`W${n}`]} bold halo={false} />
    </g>
  )
}
function Edge({ a, b, role = 'muted', width = 1.4, dashed }: { a: Pnt; b: Pnt; role?: Role; width?: number; dashed?: boolean }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: roleColour(role) }} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} strokeLinecap="round" />
}
function Hub({ kind }: { kind: 'orch' | 'agg' }) {
  return kind === 'orch' ? (
    <g>
      <circle cx={CX} cy={CY} r={22} style={{ fill: 'var(--color-paper)' }} />
      <circle cx={CX} cy={CY} r={22} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.18, stroke: 'var(--lib-c2)' }} strokeWidth={2} />
      <DText x={CX} y={CY} lines={['Orch.']} bold halo={false} />
    </g>
  ) : (
    <g>
      <rect x={CX - 38} y={CY - 14} width={76} height={28} rx={5} style={{ fill: 'var(--color-paper)' }} />
      <DBox x={CX - 38} y={CY - 14} w={76} h={28} lines={['Aggregator']} role="c3" size={12.5} />
    </g>
  )
}
function Pentagon({ label, children }: { label: string; children: ReactNode }) {
  return (
    <StaticFrame w={260} h={226} maxWidth={340} label={label}>
      {children}
    </StaticFrame>
  )
}

function F82() {
  const chords: [number, number][] = []
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) chords.push([i, j])
  const spokes = verts.map((v, i) => <Edge key={i} a={[CX, CY]} b={v} />)
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Four orchestration patterns drawn for the same five agents, with their channel counts."
      note="Circles are agents and lines are allowed communication channels, for n = 5 workers. The counts are n, n(n − 1)/2 and n + k for the centralised, decentralised and hybrid patterns (k = 2 here). A channel that exists is not necessarily used, but every message that can be sent eventually has to be read."
    >
      <PanelGrid cols={2}>
        <Panel title="Independent" footer={<><span className="font-semibold text-ink">5 result links, 0 channels among workers</span></>}>
          <Pentagon label="Independent: five workers W1 to W5, each with a thin arrow into a central Aggregator box. No edges among the workers.">
            {verts.map((v, i) => (
              <DArrow key={i} pts={[v, [CX + (v[0] - CX) * 0.42, CY + (v[1] - CY) * 0.42]]} role="muted" width={1.3} head={7} />
            ))}
            <Hub kind="agg" />
            {verts.map((v, i) => (
              <Worker key={i} at={v} n={i + 1} />
            ))}
          </Pentagon>
        </Panel>
        <Panel title="Centralised (orchestrator)" footer={<span className="font-semibold text-ink">{channelsOrchestrated(5)} channels</span>}>
          <Pentagon label="Centralised: an orchestrator circle at the centre joined by one edge to each of the five workers. Five channels.">
            {spokes}
            <Hub kind="orch" />
            {verts.map((v, i) => (
              <Worker key={i} at={v} n={i + 1} />
            ))}
          </Pentagon>
        </Panel>
        <Panel title="Decentralised (swarm)" footer={<span className="font-semibold text-ink">{channelsSwarm(5)} channels</span>}>
          <Pentagon label="Decentralised: five workers with all ten pairs joined, and a shared message board bar under the pentagon. Ten channels.">
            {chords.map(([i, j]) => (
              <Edge key={`${i}${j}`} a={verts[i]} b={verts[j]} />
            ))}
            {verts.map((v, i) => (
              <Worker key={i} at={v} n={i + 1} />
            ))}
            <DBox x={50} y={196} w={160} h={26} lines={['Shared message board']} role="muted" size={12.5} />
          </Pentagon>
        </Panel>
        <Panel title="Hybrid" footer={<span className="font-semibold text-ink">{channelsHybrid(5, 2)} channels (5 + 2 peer links)</span>}>
          <Pentagon label="Hybrid: an orchestrator at the centre joined to the five workers, plus two dashed peer links W1 to W2 and W3 to W4. Seven channels.">
            {spokes}
            <Edge a={verts[0]} b={verts[1]} role="c4" width={2.6} dashed />
            <Edge a={verts[2]} b={verts[3]} role="c4" width={2.6} dashed />
            <Hub kind="orch" />
            {verts.map((v, i) => (
              <Worker key={i} at={v} n={i + 1} />
            ))}
          </Pentagon>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Worker W1 to W5' },
          { series: 'lib-c2', text: 'Orch. = orchestrator' },
          { series: 'lib-c3', text: 'Aggregator' },
          { series: 'lib-c4', text: 'Peer link (dashed)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const LX = [44, 140, 236]
const LIFE_Y0 = 56
const LIFE_Y1 = 330

function Lifelines({ headers }: { headers: [string[], string[], string[]] }) {
  const roles: Role[] = ['c1', 'c2', 'c3']
  return (
    <>
      {headers.map((h, i) => (
        <DBox key={i} x={LX[i] - 36} y={4} w={72} h={42} lines={h} role={roles[i]} size={12.5} />
      ))}
    </>
  )
}
function Msg({ y, from, to, n, role = 'ink', width = 1.8, dashed, markX }: { y: number; from: number; to: number; n: number; role?: Role; width?: number; dashed?: boolean; markX?: number }) {
  const dir = Math.sign(LX[to] - LX[from])
  return (
    <g>
      <DArrow pts={[[LX[from] + dir * 3, y], [LX[to] - dir * 3, y]]} role={role} width={width} head={width > 3 ? 12 : 8} dashed={dashed} />
      <NumMark x={markX ?? (LX[from] + LX[to]) / 2} y={y - 15} n={n} role={role} />
    </g>
  )
}

function F83() {
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Handoff versus agent-as-tool as two sequence diagrams between a user, a caller agent and a specialist agent."
      evidence={['SYNTHESIS']}
      note="Time runs downward. The thick arrow on the left carries the whole forwarded history; the thin arrow on the right carries only a request. After the specialist is involved, the party that answers the user differs between the two designs."
    >
      <PanelGrid cols={2}>
        <Panel
          title="Handoff"
          footer={
            <>
              <MarkList items={['User question', 'Handoff: control + relevant history (thick)', 'Specialist answers the user', 'Later turns: user talks to Specialist (dashed)']} />
              <p className="mt-2 font-semibold text-ink">Best fit: specialist should own the next steps</p>
            </>
          }
        >
          <StaticFrame w={280} h={346} maxWidth={360} label="Handoff sequence diagram with lifelines User, Caller agent and Specialist agent. 1 the user asks the caller. 2 the caller hands off control and relevant history to the specialist with a thick arrow. 3 the specialist answers the user. 4 later turns go from the user straight to the specialist, dashed. The caller lifeline is greyed out after the handoff.">
            <line x1={LX[0]} y1={LIFE_Y0} x2={LX[0]} y2={LIFE_Y1} style={{ stroke: roleColour('c1') }} strokeWidth={1.5} />
            <line x1={LX[1]} y1={LIFE_Y0} x2={LX[1]} y2={150} style={{ stroke: roleColour('c2') }} strokeWidth={1.5} />
            <line x1={LX[1]} y1={150} x2={LX[1]} y2={LIFE_Y1} style={{ stroke: roleColour('muted') }} strokeWidth={1.5} strokeDasharray="2 4" opacity={0.6} />
            <line x1={LX[2]} y1={LIFE_Y0} x2={LX[2]} y2={LIFE_Y1} style={{ stroke: roleColour('c3') }} strokeWidth={1.5} />
            <Lifelines headers={[['User'], ['Caller', 'agent'], ['Specialist', 'agent']]} />
            <Msg y={100} from={0} to={1} n={1} />
            <Msg y={150} from={1} to={2} n={2} role="c4" width={5} />
            <Msg y={220} from={2} to={0} n={3} markX={196} />
            <Msg y={290} from={0} to={2} n={4} dashed markX={92} />
            <DText x={LX[1] + 6} y={170} lines={['caller idle']} anchor="start" role="muted" halo={false} />
          </StaticFrame>
        </Panel>
        <Panel
          title="Agent-as-tool"
          footer={
            <>
              <MarkList items={['User question', 'Bounded request + selected context (thin)', 'Artefact returned', 'Caller integrates and answers']} />
              <p className="mt-2 font-semibold text-ink">Best fit: one agent should integrate and deliver the final answer</p>
            </>
          }
        >
          <StaticFrame w={280} h={346} maxWidth={360} label="Agent-as-tool sequence diagram with lifelines User, Caller agent and Specialist agent. 1 the user asks the caller. 2 the caller sends a bounded request with selected context to the specialist with a thin arrow. 3 the specialist returns an artefact to the caller. 4 the caller integrates and answers the user. The specialist is shown only as a short activation bar between steps 2 and 3.">
            <line x1={LX[0]} y1={LIFE_Y0} x2={LX[0]} y2={LIFE_Y1} style={{ stroke: roleColour('c1') }} strokeWidth={1.5} />
            <line x1={LX[1]} y1={LIFE_Y0} x2={LX[1]} y2={LIFE_Y1} style={{ stroke: roleColour('c2') }} strokeWidth={1.5} />
            <rect x={LX[2] - 7} y={150} width={14} height={70} rx={2} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.5, stroke: 'var(--lib-c3)' }} strokeWidth={1.5} />
            <Lifelines headers={[['User'], ['Caller', 'agent'], ['Specialist', 'agent']]} />
            <Msg y={100} from={0} to={1} n={1} />
            <Msg y={150} from={1} to={2} n={2} width={1.5} />
            <Msg y={220} from={2} to={1} n={3} />
            <Msg y={290} from={1} to={0} n={4} />
          </StaticFrame>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const NODE: Record<string, Pnt> = { A: [28, 130], B: [104, 50], C: [104, 130], E: [104, 205], D: [178, 50], F: [250, 130] }
const NW = 52
const NH = 38

function F84() {
  const ef = useMemo(() => earliestFinish(LEDGER), [])
  const crit = useMemo(() => criticalPath(LEDGER), [])
  const work = totalWork(LEDGER)
  const right = (n: string): Pnt => [NODE[n][0] + NW / 2, NODE[n][1]]
  const left = (n: string): Pnt => [NODE[n][0] - NW / 2, NODE[n][1]]
  const isCrit = (a: string, b: string) => crit.indexOf(a) >= 0 && crit.indexOf(b) === crit.indexOf(a) + 1
  const edges: { a: string; b: string; pts: Pnt[] }[] = [
    { a: 'A', b: 'B', pts: [right('A'), left('B')] },
    { a: 'A', b: 'C', pts: [right('A'), left('C')] },
    { a: 'A', b: 'E', pts: [right('A'), left('E')] },
    { a: 'B', b: 'D', pts: [right('B'), left('D')] },
    { a: 'B', b: 'F', pts: [[NODE.B[0] + 20, NODE.B[1] + NH / 2], [188, 112], [NODE.F[0] - NW / 2, NODE.F[1] - 12]] },
    { a: 'C', b: 'F', pts: [right('C'), [NODE.F[0] - NW / 2, NODE.F[1] + 10]] },
    { a: 'D', b: 'F', pts: [[NODE.D[0] + 20, NODE.D[1] + NH / 2], [NODE.F[0] + 8, NODE.F[1] - NH / 2]] },
  ]
  const bars: { row: 1 | 2; name: string; from: number; to: number; idle?: boolean }[] = [
    { row: 1, name: 'A', from: 0, to: 3 },
    { row: 1, name: 'B', from: 3, to: 7 },
    { row: 1, name: 'D', from: 7, to: 9 },
    { row: 1, name: 'F', from: 9, to: 12 },
    { row: 2, name: 'idle', from: 0, to: 3, idle: true },
    { row: 2, name: 'C', from: 3, to: 8 },
    { row: 2, name: 'E', from: 8, to: 10 },
    { row: 2, name: 'idle', from: 10, to: 12, idle: true },
  ]
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="A task ledger as a dependency graph with a two-agent schedule drawn under it."
      note="Top: tasks with durations and what must finish first; the thick path is the longest chain, 3 + 4 + 2 + 3 = 12 hours. Bottom: one possible schedule for two agents. Total work is 19 hours, one agent needs 19, two finish in 12, and a third would not help."
    >
      <p className="label-mono mb-2 text-ink-muted">Dependency graph: name (hours), EF = earliest finish</p>
      <StaticFrame w={280} h={238} maxWidth={380} label="Task dependency graph. A takes 3 hours and finishes at 3. B takes 4, finishes at 7. C takes 5, finishes at 8. E takes 2, finishes at 5. D takes 2, finishes at 9. F takes 3, finishes at 12. Edges: A to B, A to C, A to E, B to D, B to F, C to F, D to F. The thick critical path is A, B, D, F.">
        {edges.map((e) => (
          <DArrow key={e.a + e.b} pts={e.pts} role={isCrit(e.a, e.b) ? 'c4' : 'muted'} width={isCrit(e.a, e.b) ? 3.6 : 1.4} head={isCrit(e.a, e.b) ? 10 : 7} />
        ))}
        {LEDGER.map((t) => (
          <DBox key={t.name} x={NODE[t.name][0] - NW / 2} y={NODE[t.name][1] - NH / 2} w={NW} h={NH} lines={[`${t.name} (${t.hours})`, `EF ${ef[t.name]}`]} role={crit.includes(t.name) ? 'c4' : 'c1'} size={12.5} />
        ))}
      </StaticFrame>
      <p className="label-mono mb-2 mt-5 text-ink-muted">Schedule for two agents (hours)</p>
      <ChartPlot
        x={[0, 12]}
        y={[0, 2]}
        xTicks={(w) => (w < 430 ? [0, 2, 4, 6, 8, 10, 12] : Array.from({ length: 13 }, (_, i) => i))}
        yTicks={[0.5, 1.5]}
        yFormat={(v) => (v > 1 ? '1' : '2')}
        xLabel="Hours"
        yLabel="Agent"
        label="Gantt chart over 0 to 12 hours. Agent 1 runs A from 0 to 3, B from 3 to 7, D from 7 to 9 and F from 9 to 12. Agent 2 is idle from 0 to 3, runs C from 3 to 8 and E from 8 to 10, and is idle from 10 to 12. Finish at 12 hours."
        height={() => 170}
      >
        {(c: ChartCtx) => (
          <g>
            <HatchDef id="uc64-f84-hatch" series="muted" />
            {bars.map((b, i) => {
              const yc = b.row === 1 ? 1.5 : 0.5
              const x0 = c.sx(b.from)
              const x1 = c.sx(b.to)
              const y0 = c.sy(yc + 0.32)
              const y1 = c.sy(yc - 0.32)
              const role = b.row === 1 ? 'c1' : 'c2'
              return (
                <g key={i}>
                  <rect x={x0 + 1} y={y0} width={x1 - x0 - 2} height={y1 - y0} rx={3} style={b.idle ? { fill: 'url(#uc64-f84-hatch)', stroke: 'var(--color-ink-muted)' } : { fill: roleColour(role), fillOpacity: 0.3, stroke: roleColour(role) }} strokeWidth={1.5} />
                  {b.idle ? null : <DText x={(x0 + x1) / 2} y={(y0 + y1) / 2} lines={[b.name]} bold halo={false} />}
                </g>
              )
            })}
            <VRule c={c} x={12} y0={0} y1={2} series="lib-c4" />
            <Lbl c={c} at={[12, 2]} dx={-6} dy={14} anchor="end" series="lib-c4" bold>finish 12 h</Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Agent 1' },
          { series: 'lib-c2', text: 'Agent 2' },
          { series: 'lib-c4', text: 'Critical path A, B, D, F (thick) and finish line' },
          { series: 'lib-ink', text: 'Hatched: idle time' },
        ]}
      />
      <Reading items={[`Critical path ${crit.join(', ')}: 12 hours. Total work ${work} hours; Agent 2 is idle for 3 + 2 = 5 of the 12 hours.`]} />
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

const FAIL_COLS: { title: string; role: Role; cats: string[]; evidence: string }[] = [
  { title: 'General failures', role: 'c1', cats: ['System design', 'Inter-agent', 'Verification'], evidence: 'Taxonomy built from many multi-agent traces (Cemri et al., 2025)' },
  { title: 'Coordination failures', role: 'c2', cats: ['Expectation', 'Commitment', 'Communication'], evidence: 'CooperBench: 600 coding tasks, 12 libraries, 4 languages; a single agent beats two coordinating agents (Khatua et al., 2026)' },
  { title: 'Behavioural failures', role: 'c3', cats: ['Lack of diversity', 'Hostile conflict resolution'], evidence: 'Conformity and incompatible goals (Zou, 2026)' },
]
const DEFS: [string, string][] = [
  ['Expectation', 'a hidden assumption about another agent'],
  ['Commitment', 'a promise not kept'],
  ['Communication', 'a message missing or not understood'],
]

function F85() {
  return (
    <Fig
      id="f8-5"
      number="8.7"
      title="A map of why multi-agent systems fail: three groups of failure and the evidence behind each."
      evidence={['SYNTHESIS']}
      note="The groups and categories are the lecture's summary of its failure slides. The evidence strips name the studies the slides cite; numeric results inside those studies are not reproduced here."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[40rem]:grid-cols-3">
          {FAIL_COLS.map((col) => (
            <section key={col.title} className="flex min-w-0 flex-col gap-2" aria-label={col.title}>
              <h4 className="flex items-center gap-2 rounded-sm px-3 py-2 font-semibold text-ink" style={{ background: tint(col.role, 22), borderBottom: `3px solid ${roleColour(col.role)}` }}>
                <svg width={12} height={12} viewBox="0 0 12 12" role="img" aria-label={`${col.title} colour`} className="shrink-0">
                  <rect width={12} height={12} rx={2} style={{ fill: roleColour(col.role) }} />
                </svg>
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.cats.map((c) => (
                  <li key={c} className="rounded-sm border px-3 py-3 text-sm text-ink" style={{ borderColor: roleColour(col.role), background: tint(col.role, 8) }}>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-auto rounded-sm px-3 py-2 text-sm leading-snug text-ink-muted" style={{ background: 'color-mix(in srgb, var(--color-ink-muted) 10%, var(--color-paper))' }}>
                <span className="label-mono block">Evidence</span>
                {col.evidence}
              </p>
            </section>
          ))}
        </div>
        <dl className="mt-4 space-y-1 rounded-sm border border-line-strong px-3 py-2 text-sm leading-snug text-ink" style={{ borderLeft: '4px solid var(--lib-c2)' }}>
          {DEFS.map(([k, v]) => (
            <div key={k} className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81() {
  const [p, setP] = useState<TeamParams>(TEAM_DEFAULTS)
  const set = (patch: Partial<TeamParams>) => setP((x) => ({ ...x, ...patch }))
  const r = useMemo(() => team(p), [p])
  const curve = useMemo(() => Array.from({ length: 12 }, (_, i) => [i + 1, teamTime(p.T1, p.p, i + 1, p.c)] as [number, number]), [p.T1, p.p, p.c])
  const asym = (1 - p.p) * p.T1 + p.c
  const ymax = Math.max(p.T1, curve[0][1], asym) * 1.1
  const yt = niceTicks(0, ymax, 5)
  const top = yt[yt.length - 1] >= ymax ? yt[yt.length - 1] : ymax
  const tokenMax = Math.max(r.single, r.orchestrated, r.swarm, 1)
  const bars: { key: Pattern | 'single'; label: string; v: number }[] = [
    { key: 'single', label: 'Single agent', v: r.single },
    { key: 'orchestrated', label: 'Orchestrated', v: r.orchestrated },
    { key: 'swarm', label: 'Swarm', v: r.swarm },
  ]
  const notes: string[] = []
  if (p.p === 0) notes.push('Nothing can be parallelised: speedup is at most 1')
  if (r.overheadExceeds) notes.push('Overhead exceeds the break-even point')
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="Vary team size, parallel fraction and overhead, and see time, speedup, tokens and channels respond."
      note="The time curve shows how little each extra agent buys once the sequential part dominates. The bars are an illustrative token model, not measured costs. Change one parameter at a time."
    >
      <div className="mb-4">
        <Toggle
          label="Pattern"
          value={p.pattern}
          onChange={(v) => set({ pattern: v as Pattern })}
          options={[
            { value: 'orchestrated', label: 'Orchestrated' },
            { value: 'swarm', label: 'Swarm' },
          ]}
        />
      </div>
      <ControlGrid>
        <SliderField label="Single-agent time T1" value={p.T1} min={10} max={600} step={10} unit="minutes" format={(v) => String(v)} onChange={(v) => set({ T1: v })} />
        <SliderField label="Parallel fraction p" value={p.p} min={0} max={1} step={0.05} format={(v) => f(v, 2)} onChange={(v) => set({ p: v })} />
        <SliderField label="Agents n" value={p.n} min={1} max={12} step={1} format={(v) => String(v)} onChange={(v) => set({ n: v })} />
        <SliderField label="Overhead c" value={p.c} min={0} max={200} step={5} unit="minutes" format={(v) => String(v)} onChange={(v) => set({ c: v })} />
        <SliderField label="Shared context s" value={p.s} min={1000} max={20000} step={500} unit="tokens" format={(v) => thousands(v)} onChange={(v) => set({ s: v })} />
        <SliderField label="Work per agent w" value={p.w} min={500} max={10000} step={500} unit="tokens" format={(v) => thousands(v)} onChange={(v) => set({ w: v })} />
        <SliderField label="Context fraction f" value={p.f} min={0} max={1} step={0.05} format={(v) => f(v, 2)} onChange={(v) => set({ f: v })} />
        <SliderField label="Message cost m" value={p.m} min={0} max={5000} step={100} unit="tokens" format={(v) => thousands(v)} onChange={(v) => set({ m: v })} />
        <SliderField label="Cost per channel message q" value={p.q} min={0} max={2000} step={100} unit="tokens" format={(v) => thousands(v)} onChange={(v) => set({ q: v })} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setP(TEAM_DEFAULTS)} />
      </div>

      <p className="label-mono mb-2 mt-6 text-ink-muted">Team time against number of agents</p>
      <ChartPlot
        x={[1, 12]}
        y={[0, top]}
        xTicks={(w) => (w < 430 ? [1, 3, 6, 9, 12] : Array.from({ length: 12 }, (_, i) => i + 1))}
        yTicks={yt}
        xLabel="Agents n"
        yLabel="Minutes"
        label={`Team time against agents n from 1 to 12 for T1 ${p.T1} minutes, p ${f(p.p, 2)}, overhead ${p.c} minutes. At n ${p.n} the time is ${f(r.time, 1)} minutes. Dashed lines: single-agent time ${p.T1} and the limit ${f(asym, 1)}.`}
        height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.6)))}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={p.T1} series="lib-c3" />
            <HRule c={c} y={asym} series="lib-c4" />
            <Lbl c={c} at={[1, p.T1]} dx={4} dy={-6} series="lib-c3" bold>T1</Lbl>
            <Lbl c={c} at={[12, asym]} dx={-4} dy={asym > p.T1 ? -6 : 14} anchor="end" series="lib-c4" bold>limit</Lbl>
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={p.n} y0={0} y1={top} series="muted" dotted />
            <circle cx={c.sx(p.n)} cy={c.sy(r.time)} r={6} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Team time T_n' },
          { series: 'lib-c3', text: 'Single agent T1' },
          { series: 'lib-c4', text: 'Limit (1 − p)·T1 + c' },
        ]}
      />

      <p className="label-mono mb-2 mt-6 text-ink-muted">Token cost (illustrative)</p>
      <ul className="space-y-2" aria-label="Token cost by design">
        {bars.map((b) => {
          const on = b.key === 'single' || b.key === p.pattern
          return (
            <li key={b.key} className="text-sm text-ink">
              <div className="flex flex-wrap justify-between gap-x-3">
                <span className={on && b.key !== 'single' ? 'font-semibold' : undefined}>{b.label}{b.key === p.pattern ? ' (selected)' : ''}</span>
                <span className="font-mono">{thousands(b.v)}</span>
              </div>
              <div className="mt-1 h-4 rounded-sm border border-line">
                <div className="h-full rounded-sm" style={{ width: `${(100 * b.v) / tokenMax}%`, background: roleColour('c2'), opacity: b.key === p.pattern ? 1 : 0.35 }} />
              </div>
            </li>
          )
        })}
      </ul>

      <Lines>
        <p>Team time T = {f(r.time, 1)} min</p>
        <p>Speedup = {f(r.speedup, 2)}</p>
        <p>Break-even overhead = {f(r.breakEven, 1)} min</p>
        <p>Tokens: single {thousands(r.single)}, orchestrated {thousands(r.orchestrated)}, swarm {thousands(r.swarm)}</p>
        <p>Team cost / single cost = {f(r.costRatio, 2)}</p>
        <p>Channels = {r.channels}</p>
      </Lines>
      <StatusLine tone={r.status === 'faster' ? 'info' : 'warn'}>
        {r.status === 'faster' ? 'Team is faster' : r.status === 'same' ? 'Same as one agent' : 'Team is slower than one agent'}
      </StatusLine>
      {notes.map((n) => (
        <StatusLine key={n} tone="warn">{n}</StatusLine>
      ))}
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

const AGENT_ROLE: Role[] = ['c1', 'c2', 'c3', 'c4']
const I82_DEFAULTS = { m: 20, k: 3, n: 2, iso: false }

function I82() {
  const [m, setM] = useState(I82_DEFAULTS.m)
  const [k, setK] = useState(I82_DEFAULTS.k)
  const [n, setN] = useState(I82_DEFAULTS.n)
  const [iso, setIso] = useState(I82_DEFAULTS.iso)
  const [seed, setSeed] = useState(1)
  const draw = useMemo(() => drawEdits(m, k, n, seed), [m, k, n, seed])
  const shared = useMemo(() => new Set(sharedFiles(draw)), [draw])
  const bad = k > m
  const certain = !bad && n * k > m
  const prob = bad ? null : collisionProbability(m, k, n)
  const curve = useMemo(() => (bad ? [] : [2, 3, 4, 5, 6].map((x) => [x, 100 * collisionProbability(m, k, x)] as [number, number])), [m, k, bad])
  const owners = (file: number) => draw.flatMap((a, i) => (a.includes(file) ? [i] : []))
  const reset = () => {
    setM(I82_DEFAULTS.m)
    setK(I82_DEFAULTS.k)
    setN(I82_DEFAULTS.n)
    setIso(I82_DEFAULTS.iso)
    setSeed(1)
  }
  return (
    <Fig
      id="i8-2"
      number="8.6"
      kind="Interactive"
      title="How likely are agents to edit the same file, with and without worktree isolation?"
      note="Squares are files; coloured outlines are the files each agent edits. The curve assumes every file is equally likely to be chosen, which understates real collisions because real changes cluster in a few shared files."
    >
      <ControlGrid>
        <SliderField label="Files in the repository m" value={m} min={10} max={200} step={1} unit="files" format={(v) => String(v)} onChange={setM} />
        <SliderField label="Files per agent k" value={k} min={1} max={10} step={1} unit="files per agent" format={(v) => String(v)} onChange={setK} />
        <SliderField label="Agents n" value={n} min={2} max={6} step={1} format={(v) => String(v)} onChange={setN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Toggle
          label="Worktree isolation"
          value={iso ? 'on' : 'off'}
          onChange={(v) => setIso(v === 'on')}
          options={[
            { value: 'off', label: 'Isolation off' },
            { value: 'on', label: 'Isolation on' },
          ]}
        />
        <ActionButton onClick={() => setSeed((s) => s + 1)} disabled={bad}>Draw random edits</ActionButton>
        <ResetButton onClick={reset} />
      </div>
      {bad ? <StatusLine tone="warn">k cannot exceed m</StatusLine> : null}

      {!bad ? (
        <div className="mt-5" role="img" aria-label={`${m} files; ${draw.map((a, i) => `agent ${i + 1} edits files ${a.map((x) => x + 1).join(', ')}`).join('; ')}. ${shared.size} files are edited by two or more agents.`}>
          <ul className="flex flex-wrap gap-1" aria-hidden>
            {Array.from({ length: m }, (_, file) => {
              const o = owners(file)
              const multi = o.length >= 2
              const colour = o.length === 1 ? roleColour(AGENT_ROLE[o[0] % 4]) : 'var(--color-line-strong, currentColor)'
              return (
                <li
                  key={file}
                  className="flex h-6 w-6 items-center justify-center rounded-sm text-xs font-semibold leading-none text-paper"
                  style={{ border: `${o.length ? 3 : 1}px solid ${multi ? 'var(--lib-c4)' : colour}`, background: multi ? 'var(--lib-c4)' : o.length ? tint(AGENT_ROLE[o[0] % 4], 18) : 'transparent' }}
                >
                  {multi ? '×' : ''}
                </li>
              )
            })}
          </ul>
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink">
            {draw.map((a, i) => (
              <li key={i} className="flex gap-2">
                <Swatch role={AGENT_ROLE[i % 4]}>
                  Agent {i + 1}: <span className="font-mono">{a.map((x) => x + 1).join(', ')}</span>
                </Swatch>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="label-mono mb-2 mt-6 text-ink-muted">Collision probability against number of agents (m = {m}, k = {k})</p>
      <ChartPlot
        x={[2, 6]}
        y={[0, 100]}
        xTicks={[2, 3, 4, 5, 6]}
        yTicks={[0, 25, 50, 75, 100]}
        yFormat={(v) => `${v}`}
        xLabel="Agents n"
        yLabel="Collision probability (percent)"
        label={`Collision probability in percent for 2 to 6 agents, m ${m} files and k ${k} per agent: ${curve.map(([x, y]) => `n ${x}: ${f(y, 1)}`).join(', ')}.`}
        height={() => 230}
      >
        {(c: ChartCtx) => (
          <g>
            {curve.length ? <Trace pts={curve} c={c} series="lib-c1" width={2.5} /> : null}
            {curve.map(([x, y]) => (
              <circle key={x} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c1)' }} />
            ))}
            {prob !== null ? <circle cx={c.sx(n)} cy={c.sy(100 * prob)} r={7} style={{ fill: 'none', stroke: 'var(--lib-c4)' }} strokeWidth={3} /> : null}
          </g>
        )}
      </ChartPlot>
      <Key items={[{ series: 'lib-c1', text: 'Collision probability 1 − P' }, { series: 'lib-c4', text: 'Current n (ring) and files edited by two or more agents (×)' }]} />

      <Lines>
        {bad ? null : certain ? <p>More files requested than exist: collision is certain</p> : null}
        {prob !== null ? <p>Collision probability = {f(100 * prob, 1)} percent</p> : null}
        {!bad ? <p>Expected shared files per pair = k squared / m = {f(expectedSharedPerPair(m, k), 2)}</p> : null}
        {!bad ? (
          iso ? (
            <p>Isolation on: overlaps appear as merge conflicts after the run (count: {shared.size})</p>
          ) : (
            <p>Isolation off: conflicting edits overwrite silently</p>
          )
        ) : null}
      </Lines>
    </Fig>
  )
}

/** Dispatcher for chapter 8 figures. */
export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'i8-1':
      return <I81 />
    case 'f8-2':
      return <F82 />
    case 'f8-3':
      return <F83 />
    case 'f8-4':
      return <F84 />
    case 'i8-2':
      return <I82 />
    case 'f8-5':
      return <F85 />
    default:
      return null
  }
}
