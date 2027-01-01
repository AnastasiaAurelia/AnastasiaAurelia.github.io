import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { HaloText, ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton } from '@/components/library/viz-kit'
import { ClipBox, DArrow, DBox, DText, Fig, Key, Lbl, Panel, PanelGrid, Reading, StaticFrame, Trace, VRule, f, roleColour, Chip, type Role } from './shared'
import { Frame, wrap } from './parts'
import { ValidatedField, Chunk } from './fields'
import { InsetTable, DArr } from '../uc17/shared'
import { SBar } from '../uc11/draw'
import {
  CALL2_CHIPS,
  RETRIEVAL_DEPTHS,
  TF_A,
  TF_B,
  TF_C,
  TF_C_UNHELPFUL,
  TF_TAU,
  TF_TOKENS,
  TWO_CALL,
  WINDOW,
  allToolsTokens,
  ceiling,
  fracText,
  fracValue,
  indepAll,
  lossParts,
  passAt,
  passCaret,
  passCurves,
  shareOfWindow,
  toolformerFilter,
  topKTokens,
  type FilterResult,
  type Probs,
} from './math-ch04'

const TOKEN_ROLES = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const fmtK = (v: number) => (v === 0 ? '0' : `${v / 1000}k`)

/* ───────────────────────── f4-1 ───────────────────────── */

function F41() {
  const X = { user: 14, model: 72, harness: 150, tool: 238 }
  const y = (i: number) => 66 + i * 44
  const H = y(7) + 40
  const arrow = (i: number, from: number, to: number, role: Role, label: string[], dashed = false) => (
    <g key={i}>
      <DArrow pts={[[from, y(i)], [to, y(i)]]} role={role} width={1.8} dashed={dashed} head={8} />
      <DText x={(from + to) / 2} y={y(i) - 9 - (label.length - 1) * 7} lines={label} lh={14} role={dashed ? 'c4' : 'ink'} />
    </g>
  )
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="One tool call as a round trip between the model, the harness and the tool."
      evidence={['SYNTHESIS']}
      note="Time runs downward. The model never runs anything: its call is only text, which the harness checks and executes. The result returns as another message, so the model can read it."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={440}
        label="Sequence diagram, time downward, lifelines User, Model, Harness, Tool. 1 User to Harness: What is 17,423 times 892. 2 Harness to Model: messages, system plus user. 3 Model to Harness, dashed, text only: calculate(17423 * 892). 4 Harness validates against the schema. 5 Harness to Tool: run. 6 Tool to Harness: 15541316. 7 Harness to Model: TOOL_RESULT ok 15541316. 8 Model to User: It is 15,541,316. A bracket marks arrows 3 to 7 as one iteration of the loop."
      >
        {[X.user, X.model, X.harness, X.tool].map((x, i) => (
          <line key={i} x1={x} x2={x} y1={34} y2={H - 12} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.2} strokeDasharray="4 4" />
        ))}
        <DText x={3} y={20} lines={['User']} anchor="start" bold halo={false} />
        <DBox x={X.model - 33} y={6} w={66} h={28} lines={['Model']} role="c1" bold />
        <DBox x={X.harness - 33} y={6} w={66} h={28} lines={['Harness']} role="c2" bold />
        <DBox x={X.tool - 33} y={6} w={66} h={28} lines={['Tool']} role="c3" bold />
        {arrow(0, X.user, X.harness, 'ink', ['17,423 × 892?'])}
        {arrow(1, X.harness, X.model, 'c2', ['messages'])}
        {arrow(2, X.model, X.harness, 'c4', ['calculate(…)', 'text only'], true)}
        <DBox x={X.harness - 52} y={y(3) - 14} w={104} h={28} lines={['validate schema']} role="c2" size={12} />
        {arrow(4, X.harness, X.tool, 'c2', ['run'])}
        {arrow(5, X.tool, X.harness, 'c3', ['15541316'])}
        {arrow(6, X.harness, X.model, 'c2', ['TOOL_RESULT'])}
        {arrow(7, X.model, X.user, 'c1', ['answer'])}
        <path d={`M256,${y(2) - 12}L262,${y(2) - 12}L262,${y(6) + 12}L256,${y(6) + 12}`} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
        <text transform={`translate(268 ${(y(2) + y(6)) / 2}) rotate(90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink)' }}>
          one iteration of the loop
        </text>
      </StaticFrame>
      <Reading
        items={[
          '1 User to Harness: "What is 17,423 × 892?"  2 Harness to Model: "messages: system + user".',
          '3 Model to Harness (dashed, text only): "calculate(17423 * 892)".  4 Harness: validate against the schema.',
          '5 Harness to Tool: run.  6 Tool to Harness: 15541316.  7 Harness to Model: "TOOL_RESULT ok: 15541316".',
          '8 Model to User: "It is 15,541,316." Arrows 3 to 7 (bracket) are one iteration of the loop.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-2 / i4-1 shared chart ───────────────────────── */

const ROW_NAMES = ['no call', 'call without result', 'call and result'] as const

/** Three stacked horizontal bars of weighted loss, the baseline, the gain arrow and the threshold marker. */
function LossBars({ rows, r, tau }: { rows: Probs[]; r: FilterResult; tau: number }) {
  const parts = rows.map(lossParts)
  const totals = [r.la, r.lb, r.lc]
  const xMax = Math.max(4, Math.ceil(Math.max(...totals) * 2) / 2)
  const centres = [5.0, 3.9, 2.8]
  const baseRow = r.baselineRow === 'no call' ? 0 : 1
  const thr = r.baseline - tau
  const showGain = Math.abs(r.gain) >= 0.05
  return (
    <ChartPlot
      x={[0, xMax]}
      y={[0, 6]}
      xTicks={(w) => Array.from({ length: Math.floor(xMax / (w < 430 ? 1 : 0.5)) + 1 }, (_, i) => i * (w < 430 ? 1 : 0.5))}
      yTicks={[]}
      xLabel="Weighted loss (nats)"
      label={`Three stacked horizontal bars of weighted loss. No call ${f(r.la, 4)}, call without result ${f(r.lb, 4)}, call and result ${f(r.lc, 4)}. Baseline ${f(r.baseline, 4)} from the row ${r.baselineRow}. Gain ${f(r.gain, 4)}. Threshold marker at ${f(thr, 4)}.`}
      height={() => 340}
    >
      {(c: ChartCtx) => (
        <g>
          {rows.map((_, i) => {
            let acc = 0
            return (
              <g key={i}>
                <Lbl c={c} at={[0, centres[i] + 0.5]} dx={2} anchor="start" bold={i === baseRow}>
                  {`${ROW_NAMES[i]} · ${f(totals[i], 4)}${i === baseRow ? ' (baseline)' : ''}`}
                </Lbl>
                {parts[i].map((v, j) => {
                  const a = acc
                  acc += v
                  const wpx = c.sx(acc) - c.sx(a)
                  return (
                    <g key={j}>
                      <rect x={c.sx(a)} y={c.sy(centres[i] + 0.25)} width={Math.max(0, wpx)} height={c.sy(centres[i] - 0.25) - c.sy(centres[i] + 0.25)} style={{ fill: `var(--${TOKEN_ROLES[j]})`, fillOpacity: 0.8, stroke: 'var(--color-paper)' }} strokeWidth={1} />
                      {wpx >= 42 ? (
                        <HaloText x={c.sx(a) + wpx / 2} y={c.sy(centres[i]) + 4} anchor="middle" size={11}>
                          {f(v, 4)}
                        </HaloText>
                      ) : null}
                    </g>
                  )
                })}
              </g>
            )
          })}
          <VRule c={c} x={r.baseline} y0={0.3} y1={5.7} series="lib-ink" />
          <Lbl c={c} at={[r.baseline, 0.45]} dx={-5} anchor="end" bold>{`baseline ${f(r.baseline, 4)}`}</Lbl>
          {showGain ? (
            <g>
              <DArr c={c} a={[r.lc, 1.55]} b={[r.baseline, 1.55]} series="lib-ink" />
              <Lbl c={c} at={[(r.lc + r.baseline) / 2, 1.0]} anchor="middle" bold>{`gain ${f(r.gain, 4)}`}</Lbl>
            </g>
          ) : (
            <Lbl c={c} at={[r.baseline, 1.0]} dx={-5} anchor="end" bold>{`gain ${f(r.gain, 4)}`}</Lbl>
          )}
          {thr >= 0 && thr <= xMax ? (
            <g>
              <ClipBox c={c}>
                <VRule c={c} x={thr} y0={2.4} y1={3.2} series="lib-c4" dashed={false} width={3} />
              </ClipBox>
              <Lbl c={c} at={[thr, 2.1]} anchor="middle" series="lib-c4">{`threshold ${f(thr, 2)}`}</Lbl>
            </g>
          ) : null}
        </g>
      )}
    </ChartPlot>
  )
}

function LossKey() {
  return (
    <Key
      items={[
        { series: 'lib-c1', text: <>“the” (w = 1)</> },
        { series: 'lib-c2', text: <>“Steel” (w = 0.6)</> },
        { series: 'lib-c3', text: <>“City” (w = 0.2)</> },
      ]}
    />
  )
}

function LossTable({ rows }: { rows: Probs[] }) {
  return (
    <InsetTable
      caption="Weighted loss of each token, by setting"
      head={['Setting', ...TF_TOKENS, 'Total']}
      rows={rows.map((p, i) => [ROW_NAMES[i], ...lossParts(p).map((v) => f(v, 4)), f(lossParts(p).reduce((a, b) => a + b, 0), 4)])}
    />
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42() {
  const rows = [TF_A, TF_B, TF_C]
  const r = toolformerFilter(TF_A, TF_B, TF_C, TF_TAU)
  return (
    <Fig
      id="f4-2"
      number="4.3"
      title="The Toolformer filter on the Pittsburgh example: a call survives only if its result lowers the loss."
      note="Each bar is the weighted cross-entropy of the next three tokens in one setting; shorter is better. The baseline is the lower of the two bars without the result. The probabilities are invented for illustration."
    >
      <ol className="mb-3 grid grid-cols-1 gap-2 text-sm text-ink @min-[30rem]:grid-cols-3" style={{ listStyle: 'none', padding: 0 }}>
        {[
          <>1 sample (<InlineMath latex="p_i > \tau_s" />)</>,
          <>2 execute</>,
          <>3 filter (<InlineMath latex="\tau_f" />)</>,
        ].map((t, i) => (
          <li key={i} className="rounded-sm border border-line-strong px-3 py-2">
            {t}
          </li>
        ))}
      </ol>
      <LossBars rows={rows} r={r} tau={TF_TAU} />
      <LossKey />
      <LossTable rows={rows} />
      <Reading
        items={[
          'Baseline: the lower of “no call” (3.4021) and “call, no result” (3.5567) is 3.4021.',
          'Gain: 3.4021 − 1.1261 = 2.2761. Threshold marker: 3.4021 − 1.0 = 2.4021; the call survives while the bar for “call and result” ends at or left of it (1.1261).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43() {
  const all = allToolsTokens()
  const top = topKTokens(5)
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="Retrieving tool descriptions: what fits in the window and the recall ceiling."
      evidence={['SYNTHESIS']}
      note="Left: tokens needed to describe the tools. Right: the best end-to-end success is the product of recall and selection accuracy. The recall and accuracy values are illustrative assumptions, not measurements."
    >
      <PanelGrid>
        <Panel title="Tokens to describe the tools">
          <ChartPlot
            x={[0, 160000]}
            y={[0, 4.2]}
            xTicks={[0, 40000, 80000, 120000, 160000]}
            yTicks={[]}
            xFormat={fmtK}
            xLabel="Tokens"
            label={`Two horizontal bars on a token axis from 0 to 160,000 with the context window at ${WINDOW.toLocaleString('en-US')}. All 1,000 tools times 150 tokens is ${all.toLocaleString('en-US')}, ${f(shareOfWindow(all), 1)} percent of the window, past the line. The top 5 retrieved tools times 150 tokens is ${top}, ${f(shareOfWindow(top), 1)} percent.`}
            height={() => 250}
          >
            {(c: ChartCtx) => (
              <g>
                {[
                  { v: all, row: 3.0, s: 'lib-c2', name: 'all 1,000 tools' },
                  { v: top, row: 1.5, s: 'lib-c1', name: 'top 5 retrieved' },
                ].map((b) => (
                  <g key={b.name}>
                    <Lbl c={c} at={[0, b.row + 0.62]} dx={2} bold>{b.name}</Lbl>
                    <rect x={c.sx(0)} y={c.sy(b.row + 0.3)} width={Math.max(2, c.sx(b.v) - c.sx(0))} height={c.sy(b.row - 0.3) - c.sy(b.row + 0.3)} style={{ fill: `var(--${b.s})`, fillOpacity: 0.85 }} />
                    {b.v > 100000 ? (
                      <Lbl c={c} at={[b.v, b.row]} dx={-6} dy={4} anchor="end">{`${b.v.toLocaleString('en-US')} · ${f(shareOfWindow(b.v), 1)}%`}</Lbl>
                    ) : (
                      <Lbl c={c} at={[b.v, b.row]} dx={8} dy={4}>{`${b.v} · ${f(shareOfWindow(b.v), 1)}%`}</Lbl>
                    )}
                  </g>
                ))}
                <VRule c={c} x={WINDOW} y0={0} y1={4.2} series="lib-ink" />
                <Lbl c={c} at={[WINDOW, 4.0]} dx={-5} anchor="end" bold>window 128k</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="End-to-end ceiling">
          <ChartPlot
            x={[0, 2]}
            y={[0, 1.3]}
            xTicks={[0.5, 1.5]}
            yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
            xFormat={(v) => (v < 1 ? 'k = 5' : 'k = 10')}
            xLabel="Retrieval depth"
            label={`Grouped bars of recall, selection accuracy and their product. At k = 5: recall 0.80, selection 0.90, ceiling ${f(ceiling(0.8, 0.9), 4)}. At k = 10: recall 0.95, selection 0.85, ceiling ${f(ceiling(0.95, 0.85), 4)}.`}
            height={() => 250}
          >
            {(c: ChartCtx) => (
              <g>
                {RETRIEVAL_DEPTHS.map((d, gi) =>
                  [
                    { v: d.recall, s: 'lib-c1' as const, t: f(d.recall, 2) },
                    { v: d.selection, s: 'lib-c2' as const, t: f(d.selection, 2) },
                    { v: ceiling(d.recall, d.selection), s: 'lib-c3' as const, t: f(ceiling(d.recall, d.selection), 4) },
                  ].map((b, bi) => {
                    const x = gi + 0.5 + (bi - 1) * 0.3
                    return (
                      <g key={`${gi}${bi}`}>
                        <SBar c={c} x={x} w={0.26} to={b.v} series={b.s} />
                        <g transform={`translate(${c.sx(x) + 4} ${c.sy(b.v) - 5}) rotate(-90)`}>
                          <HaloText x={0} y={0} size={11} bold={bi === 2}>
                            {b.t}
                          </HaloText>
                        </g>
                      </g>
                    )
                  }),
                )}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c2', text: 'All 1,000 tools × 150 tokens (left); selection accuracy (right)' },
          { series: 'lib-c1', text: 'Top 5 retrieved × 150 tokens (left); recall (right)' },
          { series: 'lib-c3', text: 'Ceiling = recall × selection' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

const GENS: { role: Role; title: string; ex: string; bullets: string[] }[] = [
  { role: 'c1', title: 'REST API (human-facing)', ex: 'GET /v1/weather?city=SF', bullets: ['endpoints + docs', 'auth per service', 'no machine-readable contract'] },
  { role: 'c2', title: 'Function calling (model-facing)', ex: '{name: get_weather, arguments: {city: SF}}', bullets: ['JSON schema per tool', 'model emits name + arguments', 'schemas live in your codebase'] },
  { role: 'c3', title: 'MCP (ecosystem-facing)', ex: 'tools/list then tools/call', bullets: ['one protocol, any client', 'servers expose tools, resources and prompts', 'discovery at run time'] },
]

function F44() {
  const LH = 15
  const blocks = GENS.map((g) => {
    const ex = wrap(g.ex, 32)
    const bl = g.bullets.map((b) => wrap(b, 36))
    const h = 10 + LH + 6 + ex.length * LH + 6 + bl.reduce((s, l) => s + l.length * LH, 0) + 8
    return { g, ex, bl, h }
  })
  let y = 6
  const placed = blocks.map((b) => {
    const top = y
    y += b.h + 10
    return { ...b, top }
  })
  const roleTop = y + 8
  const roles = [
    { lines: ['MCP host (contains the model)'], y: roleTop },
    { lines: ['MCP client'], y: roleTop + 76 },
    { lines: ['MCP server (tools, resources, prompts)'], y: roleTop + 152 },
  ]
  const H = roleTop + 152 + 40 + 56
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Three generations of tool interfaces, and the three roles of the Model Context Protocol."
      evidence={['SYNTHESIS']}
      note="The model-facing schema is the same in function calling and MCP. What MCP adds is run-time discovery and a shared protocol, so a server written once serves many hosts."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={440}
        label="Top: three interface generations. REST API, human-facing, example GET /v1/weather?city=SF, endpoints plus docs, auth per service, no machine-readable contract. Function calling, model-facing, JSON schema per tool, the model emits a name and arguments, schemas live in your codebase. MCP, ecosystem-facing, tools/list then tools/call, one protocol for any client, servers expose tools, resources and prompts, discovery at run time. Bottom: MCP host containing the model, joined in-process to the MCP client, joined by JSON-RPC 2.0 requests tools/list and tools/call to the MCP server. N hosts plus M servers is N plus M pieces, not N times M."
      >
        {placed.map(({ g, ex, bl, top, h }) => {
          let yy = top + 10 + LH / 2
          const els: ReactNode[] = []
          els.push(<DText key="t" x={14} y={yy} lines={[g.title]} anchor="start" bold halo={false} />)
          yy += LH / 2 + 6 + LH / 2
          els.push(
            <text key="e" x={14} y={yy + 4} fontSize={12} fontFamily="ui-monospace, monospace" style={{ fill: 'var(--color-ink)' }}>
              {ex.map((l, i) => (
                <tspan key={i} x={14} y={yy + 4 + i * LH}>
                  {l}
                </tspan>
              ))}
            </text>,
          )
          yy += (ex.length - 1) * LH + LH / 2 + 6 + LH / 2
          bl.forEach((lines, bi) => {
            els.push(<DText key={`b${bi}`} x={14} y={yy + ((lines.length - 1) * LH) / 2} lines={lines.map((l, li) => (li === 0 ? `• ${l}` : `  ${l}`))} anchor="start" halo={false} />)
            yy += lines.length * LH
          })
          return (
            <g key={g.title}>
              <rect x={4} y={top} width={272} height={h} rx={6} style={{ fill: roleColour(g.role), fillOpacity: 0.1, stroke: roleColour(g.role) }} strokeWidth={2} />
              {els}
            </g>
          )
        })}
        <DText x={4} y={roleTop - 8} lines={['The three MCP roles']} anchor="start" bold halo={false} />
        {roles.map((r, i) => (
          <g key={i}>
            <DBox x={4} y={r.y} w={272} h={40} lines={r.lines} role="c4" />
            {i < 2 ? <DArrow pts={[[40, r.y + 40], [40, roles[i + 1].y]]} role="ink" width={1.8} head={8} /> : null}
          </g>
        ))}
        <DText x={52} y={roles[0].y + 58} lines={['in-process']} anchor="start" />
        <DText x={52} y={roles[1].y + 58} lines={['JSON-RPC 2.0 requests:', 'tools/list, tools/call']} anchor="start" lh={14} />
        <Frame x={1} y={roleTop - 2} w={278} h={152 + 40 + 6} role="c4" />
        <DText x={140} y={roles[2].y + 40 + 22} lines={['N hosts + M servers =', 'N + M pieces, not N × M']} bold lh={15} />
      </StaticFrame>
    </Fig>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

function Padlock({ x, y, role }: { x: number; y: number; role: Role }) {
  const c = roleColour(role)
  return (
    <g>
      <path d={`M${x - 4},${y - 2}v-3a4,4 0 0 1 8,0v3`} fill="none" style={{ stroke: c }} strokeWidth={2} />
      <rect x={x - 7} y={y - 2} width={14} height={11} rx={2} style={{ fill: c }} />
    </g>
  )
}

function F45() {
  const rows = [
    { route: 'GET /assignments', tool: 'list_assignments', write: false },
    { route: 'GET /submissions', tool: 'get_submissions', write: false },
    { route: 'POST /grade', tool: 'post_grade', write: true },
  ]
  const sTop = 92
  const rowH = (w: boolean) => (w ? 58 : 38)
  const sH = 30 + rows.reduce((s, r) => s + rowH(r.write), 0) + 14
  const o2 = sTop + sH
  const lms = o2 + 60
  const H = lms + 40
  let yy = sTop + 30
  return (
    <Fig
      id="f4-5"
      number="4.6"
      title="A course LMS exposed as MCP tools, with separate inbound and outbound authentication."
      evidence={['SYNTHESIS']}
      note="Each arrow has its own secret, which can be changed independently. A stolen agent token gives access to every route the server exposes; a stolen LMS token bypasses the server altogether."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={440}
        label="Agent, then Course MCP server, then LMS REST API. The arrow from the agent to the server carries the inbound AGENT_TOKEN, checked against accepted tokens, identity ta-agent. The arrow from the server to the LMS carries the outbound LMS_TOKEN, taken from the server's environment and never shown to the agent. Inside the server, GET /assignments is list_assignments, GET /submissions is get_submissions, and POST /grade is post_grade, marked with a warning: write, changes records."
      >
        <DBox x={70} y={6} w={140} h={30} lines={['Agent']} role="c1" bold />
        <DArrow pts={[[140, 36], [140, sTop]]} role="c1" width={2} head={9} />
        <Padlock x={118} y={58} role="c1" />
        <DText x={152} y={64} lines={['inbound:', 'AGENT_TOKEN']} anchor="start" lh={14} />
        <rect x={4} y={sTop} width={272} height={sH} rx={8} style={{ fill: roleColour('c3'), fillOpacity: 0.08, stroke: roleColour('c3') }} strokeWidth={2} />
        <DText x={14} y={sTop + 16} lines={['Course MCP server']} anchor="start" bold halo={false} />
        {rows.map((r) => {
          const top = yy
          yy += rowH(r.write)
          return (
            <g key={r.route}>
              <rect x={12} y={top} width={256} height={rowH(r.write) - 4} rx={4} style={{ fill: 'var(--color-paper)', stroke: r.write ? roleColour('c4') : 'var(--color-line-strong)' }} strokeWidth={r.write ? 2 : 1} />
              {r.write ? (
                <g>
                  <polygon points={`26,${top + 8} 36,${top + 26} 16,${top + 26}`} style={{ fill: roleColour('c4') }} />
                  <text x={26} y={top + 24} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-paper)' }}>
                    !
                  </text>
                </g>
              ) : null}
              <DText x={r.write ? 44 : 20} y={top + 11} lines={[r.route]} anchor="start" halo={false} />
              <DText x={r.write ? 44 : 20} y={top + 27} lines={[`→ ${r.tool}`]} anchor="start" bold halo={false} />
              {r.write ? <DText x={44} y={top + 43} lines={['write: changes records']} anchor="start" role="c4" bold halo={false} /> : null}
            </g>
          )
        })}
        <DArrow pts={[[140, o2], [140, lms]]} role="c2" width={2} head={9} />
        <Padlock x={118} y={o2 + 20} role="c2" />
        <DText x={152} y={o2 + 26} lines={['outbound:', 'LMS_TOKEN']} anchor="start" lh={14} />
        <DBox x={70} y={lms} w={140} h={30} lines={['LMS REST API']} role="c2" bold />
      </StaticFrame>
      <Reading
        items={[
          'Inbound: AGENT_TOKEN, checked against the accepted tokens; identity ta-agent.',
          'Outbound: LMS_TOKEN, taken from the server’s environment and never shown to the agent.',
          'Route to tool: GET /assignments → list_assignments; GET /submissions → get_submissions; POST /grade → post_grade (a write: changes records).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-6 ───────────────────────── */

function F46() {
  const [c1, c2] = TWO_CALL
  return (
    <Fig
      id="f4-6"
      number="4.7"
      title="Tokens used by the two-call agent loop, and where each budget check happens."
      note="The toy counter charges one token per four characters. Tokens in grow from 26 to 46 because the first reply and its result are re-sent. The budget is tested before each call, never during one."
    >
      <ChartPlot
        x={[0, 100]}
        y={[0, 8.5]}
        xTicks={(w) => (w < 430 ? [0, 20, 40, 60, 80, 100] : [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])}
        yTicks={[]}
        xLabel="Cumulative tokens used"
        label="One row of two stacked call blocks on a cumulative token axis from 0 to 100. Call 1: tokens in 26, reply 15, running total 41. Call 2: tokens in 46, reply 4, running total 91. A diamond at 41 marks the check before call 2, used 41. Three dashed budget lines at 41, 42 and 91."
        height={() => 280}
      >
        {(cc: ChartCtx) => (
          <g>
            {[c1, c2].map((b) => (
              <g key={b.call}>
                <rect x={cc.sx(b.start)} y={cc.sy(4.6)} width={cc.sx(b.afterInput) - cc.sx(b.start)} height={cc.sy(3.2) - cc.sy(4.6)} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.75, stroke: 'var(--color-paper)' }} strokeWidth={1} />
                <rect x={cc.sx(b.afterInput)} y={cc.sy(4.6)} width={cc.sx(b.end) - cc.sx(b.afterInput)} height={cc.sy(3.2) - cc.sy(4.6)} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.75, stroke: 'var(--color-paper)' }} strokeWidth={1} />
                <HaloText x={(cc.sx(b.start) + cc.sx(b.afterInput)) / 2} y={cc.sy(3.9) + 4} anchor="middle" size={12} bold>{b.input}</HaloText>
                <HaloText x={(cc.sx(b.afterInput) + cc.sx(b.end)) / 2} y={cc.sy(3.9) + 4} anchor="middle" size={12} bold>{b.reply}</HaloText>
                <Lbl c={cc} at={[(b.start + b.end) / 2, 2.5]} anchor="middle" bold>{`call ${b.call}: total ${b.end}`}</Lbl>
              </g>
            ))}
            <ClipBox c={cc}>
              {[41, 42, 91].map((b) => (
                <VRule key={b} c={cc} x={b} y0={0} y1={8.5} series="lib-c4" />
              ))}
            </ClipBox>
            <Lbl c={cc} at={[41, 7.9]} dx={-4} anchor="end" series="lib-c4" bold>B = 41</Lbl>
            <Lbl c={cc} at={[42, 7.9]} dx={4} anchor="start" series="lib-c4" bold>B = 42</Lbl>
            <Lbl c={cc} at={[91, 7.1]} dx={0} anchor="middle" series="lib-c4" bold>B = 91</Lbl>
            <polygon points={`${cc.sx(41)},${cc.sy(5.9) - 8} ${cc.sx(41) + 8},${cc.sy(5.9)} ${cc.sx(41)},${cc.sy(5.9) + 8} ${cc.sx(41) - 8},${cc.sy(5.9)}`} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={2} />
            <Lbl c={cc} at={[41, 5.9]} dx={-12} dy={4} anchor="end">check: used 41</Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Tokens in (re-sent history)' },
          { series: 'lib-c2', text: 'Reply' },
          { series: 'lib-c4', text: 'Budget B (dashed lines)' },
        ]}
      />
      <p className="label-mono mt-4 text-ink-muted">What call 2 re-sends</p>
      <div className="mt-2 flex flex-wrap items-center gap-2" aria-label="Message chips of call 2">
        {CALL2_CHIPS.map((c) => (
          <Chunk key={c.name} series={c.name === 'call' ? 'lib-c2' : c.name === 'result' ? 'lib-c3' : 'lib-c1'}>
            {c.name} {c.tokens}
          </Chunk>
        ))}
        <span className="font-mono text-sm text-ink">= 46</span>
      </div>
      <Reading
        items={[
          'Budget 41: used 41 is not below 41, so the check before call 2 stops the run (status token_budget after 1 call).',
          'Budget 42: used 41 is below 42, so call 2 runs and the run ends done at 91.',
          'Budget 91: call 2 starts below it and crosses it; the status is still done, because the budget is tested only before a call.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

function I41() {
  const [a, setA] = useState<Probs>([...TF_A])
  const [b, setB] = useState<Probs>([...TF_B])
  const [cc, setCc] = useState<Probs>([...TF_C])
  const [tau, setTau] = useState(TF_TAU)
  const set = (which: 'a' | 'b' | 'c', i: number, v: number) => {
    const upd = (p: Probs): Probs => p.map((x, j) => (j === i ? v : x)) as Probs
    if (which === 'a') setA(upd)
    else if (which === 'b') setB(upd)
    else setCc(upd)
  }
  const reset = () => {
    setA([...TF_A])
    setB([...TF_B])
    setCc([...TF_C])
    setTau(TF_TAU)
  }
  const unhelpful = () => {
    setA([...TF_A])
    setB([...TF_B])
    setCc([...TF_C_UNHELPFUL])
    setTau(TF_TAU)
  }
  const r = useMemo(() => toolformerFilter(a, b, cc, tau), [a, b, cc, tau])
  const rows = [a, b, cc]
  const names = ['A · no call', 'B · call without result', 'C · call and result']
  return (
    <Fig
      id="i4-1"
      number="4.2"
      kind="Interactive"
      title="Toolformer filter explorer: change the probabilities and the threshold and see whether a call survives."
      note="Each row is the probability the model gives the true next tokens in one setting. The call is kept only if the bottom row beats the better of the top two by at least the threshold."
    >
      <div className="@container space-y-5">
        {rows.map((row, ri) => (
          <fieldset key={ri} className="min-w-0">
            <legend className="label-mono mb-2 text-ink-muted">{names[ri]}</legend>
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 @min-[44rem]:grid-cols-3">
              {TF_TOKENS.map((t, i) => (
                <ValidatedField key={t} label={`${'ABC'[ri]}: p(${t})`} value={row[i]} lo={0.001} hi={1} sliderMin={0.01} step={0.01} message="Enter a probability between 0.001 and 1" onChange={(v) => set('abc'[ri] as 'a' | 'b' | 'c', i, v)} />
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          <SliderField label="Threshold τf" value={tau} min={0} max={4} step={0.1} format={(v) => v.toFixed(1)} onChange={setTau} />
          <div className="flex flex-wrap items-end gap-3">
            <ActionButton onClick={reset}>Pittsburgh example</ActionButton>
            <ActionButton onClick={unhelpful}>Unhelpful call</ActionButton>
            <ResetButton onClick={reset} />
          </div>
        </ControlGrid>
      </div>
      <div className="mt-5">
        <LossBars rows={rows} r={r} tau={tau} />
        <LossKey />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Chip tone={r.kept ? 'ok' : 'warn'}>{r.kept ? '✓ KEPT' : '✗ DISCARDED'}</Chip>
        {r.tie ? <span className="text-sm text-ink-muted">tie: the two baselines are equal, “no call” is shown</span> : null}
      </div>
      <StatGrid cols={4}>
        <Stat label="L(A) no call" value={f(r.la, 4)} />
        <Stat label="L(B) call, no result" value={f(r.lb, 4)} />
        <Stat label="L(C) call and result" value={f(r.lc, 4)} />
        <Stat label="Baseline row" value={r.baselineRow} sub={r.tie ? 'tie' : undefined} />
        <Stat label="Gain = baseline − L(C)" value={f(r.gain, 4)} emphasis />
        <Stat label="Verdict at τf" value={`${r.kept ? 'KEPT' : 'DISCARDED'} (τf = ${f(tau, 1)})`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

function I42() {
  const [n, setN] = useState(8)
  const [c, setC] = useState(6)
  const [k, setK] = useState(3)
  const [note, setNote] = useState(false)
  const reset = () => {
    setN(8)
    setC(6)
    setK(3)
    setNote(false)
  }
  const onN = (v: number) => {
    setN(v)
    if (c > v) {
      setC(v)
      setNote(true)
    }
    if (k > v) setK(v)
  }
  const p = c / n
  const caret = passCaret(n, c, k)
  const at = passAt(n, c, k)
  const curves = useMemo(() => passCurves(n, c), [n, c])
  const stride = n <= 10 ? 1 : Math.ceil(n / 8)
  const ticks = Array.from({ length: n }, (_, i) => i + 1).filter((v) => v === 1 || v === n || v % stride === 0)
  return (
    <Fig
      id="i4-2"
      number="4.8"
      kind="Interactive"
      title="pass@k against pass^k: one set of trials, two verdicts."
      note="The curves use the same n trials and c successes. pass@k asks whether at least one of k draws succeeds, pass^k whether all k succeed. The dotted curve assumes independent trials."
    >
      <ControlGrid>
        <SliderField label="Trials n" value={n} min={1} max={50} step={1} format={(v) => String(v)} onChange={onN} />
        <SliderField
          label="Successes c"
          value={c}
          min={0}
          max={n}
          step={1}
          format={(v) => String(v)}
          onChange={(v) => {
            setNote(false)
            setC(v)
          }}
        />
        <SliderField label="Draws k" value={k} min={1} max={n} step={1} format={(v) => String(v)} onChange={setK} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <ResetButton onClick={reset} />
        {note ? (
          <span className="text-sm text-ink" role="status">
            c was lowered to n
          </span>
        ) : null}
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[n === 1 ? 0.7 : 1, n === 1 ? 1.3 : n]}
          y={[0, 1.05]}
          xTicks={ticks}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xLabel="Draws k"
          label={`Three curves against k from 1 to ${n} for ${c} successes in ${n} trials. At k = ${k}: pass@k ${f(fracValue(at), 4)}, pass^k ${f(fracValue(caret), 4)}, independent p^k ${f(indepAll(p, k), 4)}.`}
          height={(w) => Math.round(Math.min(320, Math.max(240, w * 0.6)))}
        >
          {(cx: ChartCtx) => (
            <g>
              <VRule c={cx} x={k} y0={0} y1={1.05} series="lib-ink" />
              <Trace pts={curves.indep} c={cx} series="lib-c3" dotted width={2.5} />
              <Trace pts={curves.atK} c={cx} series="lib-c1" width={2.5} />
              <Trace pts={curves.caret} c={cx} series="lib-c2" width={2.5} />
              {[
                { v: fracValue(at), s: 'lib-c1' },
                { v: fracValue(caret), s: 'lib-c2' },
                { v: indepAll(p, k), s: 'lib-c3' },
              ].map((d) => (
                <circle key={d.s} cx={cx.sx(k)} cy={cx.sy(d.v)} r={4.5} style={{ fill: `var(--${d.s})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              ))}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'pass@k (at least one of k succeeds)' },
            { series: 'lib-c2', text: 'pass^k (all k succeed)' },
            { series: 'lib-c3', text: 'p^k, independent approximation (dotted)' },
          ]}
        />
      </div>
      <StatGrid cols={4}>
        <Stat label="pass^k" value={k > c ? '0 (only c successes exist)' : `${fracText(caret)} = ${f(fracValue(caret), 4)}`} />
        <Stat label="pass@k" value={`${fracText(at)} = ${f(fracValue(at), 4)}`} />
        <Stat label="p = c / n" value={f(p, 4)} />
        <Stat label="p^k" value={f(indepAll(p, k), 4)} />
      </StatGrid>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'i4-1':
      return <I41 />
    case 'f4-2':
      return <F42 />
    case 'f4-3':
      return <F43 />
    case 'f4-4':
      return <F44 />
    case 'f4-5':
      return <F45 />
    case 'f4-6':
      return <F46 />
    case 'i4-2':
      return <I42 />
    default:
      return null
  }
}
