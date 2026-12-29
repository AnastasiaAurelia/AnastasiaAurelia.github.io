import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { fmtTrim } from '@/components/library/format'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BarLayer, BoxClip, CheckField, Curve, Fig, HaloText, Hint, Panel, STROKE, Seg, Status, VLine, boxSw, fx, thousands, useSvgId } from './shared'
import { ClampNotice, TableBox } from './parts'
import {
  CB_RANGE,
  CB_TABLE,
  DREAM_DEFAULT,
  DREAM_LIMITS,
  DT_AST,
  DT_DEF,
  DT_HGT,
  DT_N,
  DT_PTS,
  DT_REB,
  DT_TEAMS,
  G1,
  G2,
  HANDLERS,
  KS_COST,
  KS_NAMES,
  KS_BUDGET,
  KS_VALUE,
  branchAndBound,
  evalDream,
  feetInches,
  fracText,
  staircase,
  type BBNodeK,
  type DreamControls,
} from './math-ch08'

const C1 = STROKE[0]
const C2 = STROKE[1]
const C3 = STROKE[2]

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  /** Players sharing the same (height, points) point get one combined label (players 9 and 15 coincide). */
  const groups = useMemo(() => {
    const m = new Map<string, number[]>()
    DT_HGT.forEach((h, j) => {
      const k = `${h}|${DT_PTS[j]}`
      m.set(k, [...(m.get(k) ?? []), j + 1])
    })
    return [...m.values()]
  }, [])
  const feetAt = new Set([72, 78, 84, 90])
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The twenty Dream Team players by height and points per game, with the best feasible team and the five top scorers marked."
      note="Each dot is one player. The five top scorers contain only one ball handler (player 10) and include both players 12 and 18, so they break two requirements. The optimal team scores 116 points per game."
    >
      <ChartPlot
        x={[68, 90]}
        y={[0, 32]}
        xTicks={(w) => (w < 460 ? [72, 78, 84, 90] : [68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90])}
        xFormat={(v) => (feetAt.has(v) ? `${v} (${feetInches(v)})` : String(v))}
        yTicks={[0, 4, 8, 12, 16, 20, 24, 28, 32]}
        xLabel="Height (inches)"
        yLabel="Points per game"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.75)))}
        label={`Scatter of the twenty players by height in inches and points per game. Optimal team of players ${G1.join(', ')} scores 116. The five top scorers ${G2.join(', ')} score 132 and are infeasible. A vertical dashed line marks the required average height of 78 inches. Players ${HANDLERS.join(', ')} are ball handlers.`}
      >
        {(c: ChartCtx) => (
          <g>
            <VLine c={c} x={78} dash="6 4" width={1.5} />
            <HaloText x={c.sx(78) - 5} y={c.box.t + 12} anchor="end" size={11}>
              {c.width < 460 ? '78 in (6\'6") needed' : 'average height needed: 78 in (6\'6")'}
            </HaloText>
            {groups.map((g) => {
              const j = g[0] - 1
              const x = c.sx(DT_HGT[j])
              const y = c.sy(DT_PTS[j])
              const inG1 = g.some((p) => G1.includes(p))
              const inG2 = g.some((p) => G2.includes(p))
              const handler = g.some((p) => HANDLERS.includes(p))
              return (
                <g key={g.join('-')}>
                  <title>{`Player ${g.join(' and ')}: height ${DT_HGT[j]} in, ${DT_PTS[j]} points per game`}</title>
                  {handler ? <circle cx={x} cy={y} r={11} style={{ fill: 'none', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} /> : null}
                  {inG2 ? <circle cx={x} cy={y} r={8} style={{ fill: 'none', stroke: 'var(--lib-c2)' }} strokeWidth={2.5} /> : null}
                  <circle cx={x} cy={y} r={inG1 ? 5.5 : 4.5} style={{ fill: inG1 ? 'var(--lib-c1)' : 'var(--lib-c3)', stroke: inG1 ? 'var(--color-ink)' : 'var(--color-paper)' }} strokeWidth={inG1 ? 2 : 1} />
                  <HaloText x={x + (handler ? 13 : inG2 ? 10 : 7)} y={y - (handler ? 8 : 6)} size={11} bold={inG1 || inG2}>
                    {g.join(', ')}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          {
            swatch: (
              <svg width="24" height="14" aria-hidden="true">
                <circle cx="12" cy="7" r="5" style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-ink)' }} strokeWidth={2} />
              </svg>
            ),
            label: 'optimal team, 116 points',
          },
          {
            swatch: (
              <svg width="24" height="14" aria-hidden="true">
                <circle cx="12" cy="7" r="5" style={{ fill: 'none', stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
              </svg>
            ),
            label: 'five top scorers, 132 points, infeasible',
          },
          {
            swatch: (
              <svg width="24" height="14" aria-hidden="true">
                <circle cx="12" cy="7" r="6" style={{ fill: 'none', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
              </svg>
            ),
            label: 'ring: height at most 76 in (ball handler)',
          },
          { swatch: boxSw(2), label: 'other players' },
        ]}
      />
      <Hint>Optimal team: players {G1.join(', ')}. Top five scorers: players {G2.join(', ')} (players 10, 13 and 18 are in both groups). Players 9 and 15 share the same point (82 in, 17 points).</Hint>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

const teamText = (t: number[]) => `{${t.join(', ')}}`
const SHOWN_TEAMS = 12

function I81Fig() {
  const [ctl, setCtl] = useState<DreamControls>(DREAM_DEFAULT)
  const set = <K extends keyof DreamControls>(k: K, v: DreamControls[K]) => setCtl((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => evalDream(ctl), [ctl])
  const inOpt = useMemo(() => new Set(r.teams.flat()), [r])
  const inAll = useMemo(() => new Set(r.teams.length ? r.teams[0].filter((p) => r.teams.every((t) => t.includes(p))) : []), [r])
  const none = r.best === null
  const relaxOk = r.relax.status === 'optimal'
  const L = DREAM_LIMITS
  const slider = (k: 'avgHeight' | 'avgReb' | 'avgAst' | 'avgDef' | 'handlers', label: string, unit: string, step: number) => (
    <ClampNotice min={L[k][0]} max={L[k][1]}>
      <SliderField label={label} value={ctl[k]} min={L[k][0]} max={L[k][1]} step={step} onChange={(v) => set(k, v)} format={(v) => fmtTrim(v, 1)} unit={unit} />
    </ClampNotice>
  )
  const bound = none ? (relaxOk ? 'feasible, but no whole team fits' : 'no feasible fractional plan') : relaxOk ? fx(r.relax.value, 1) : 'no feasible fractional plan'
  const gap = !none && relaxOk ? fx(r.relax.value - (r.best as number), 1) : '—'
  const shown = r.teams.slice(0, SHOWN_TEAMS)
  const share = r.counts.map((n, i) => ({ x: i + 1, h: r.teams.length ? n / r.teams.length : 0, title: `Player ${i + 1}: in ${n} of ${r.teams.length} optimal teams` }))
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="Move the requirements of the Dream Team model and watch the optimal team change."
      note="Each control sets a requirement of the model in Section 8.4; the readouts are recomputed from scratch by listing every five-player team. The LP bound is what the model would give if players could be split into fractions."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[46rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Players: number, points, rebounds, assists, height, defence</p>
            <ul className="grid grid-cols-2 gap-1.5 @min-[22rem]:grid-cols-4" aria-label="The twenty players">
              {Array.from({ length: DT_N }, (_, i) => {
                const p = i + 1
                const opt = inOpt.has(p)
                const all = inAll.has(p)
                return (
                  <li
                    key={p}
                    className="min-w-0 rounded-md border px-1.5 py-1 text-[11px] leading-tight text-ink"
                    style={{
                      borderColor: opt ? 'var(--lib-c1)' : 'var(--color-line)',
                      borderWidth: all ? 3 : 1,
                      background: opt ? 'color-mix(in srgb, var(--lib-c1) 16%, var(--color-paper))' : undefined,
                    }}
                    aria-label={`Player ${p}: ${DT_PTS[i]} points, ${DT_REB[i]} rebounds, ${DT_AST[i]} assists, height ${DT_HGT[i]} inches, defence ${DT_DEF[i]}${opt ? ', in an optimal team' : ''}`}
                  >
                    <p className="text-[13px] font-semibold">
                      {p}
                      {HANDLERS.includes(p) ? <span className="ml-1 font-normal text-ink-muted" title="ball handler (height at most 76 in)">◯</span> : null}
                    </p>
                    <p className="font-mono">{DT_PTS[i]} pts</p>
                    <p className="font-mono text-ink-muted">
                      {DT_REB[i]}r {DT_AST[i]}a
                    </p>
                    <p className="font-mono text-ink-muted">
                      {DT_HGT[i]}in d{DT_DEF[i]}
                    </p>
                  </li>
                )
              })}
            </ul>
            <p className="mt-2 text-xs leading-snug text-ink-muted">Blue: in an optimal team; thick border: in every optimal team; ◯ marks a ball handler.</p>
          </div>
          <div className="min-w-0">
            <ControlGrid>
              {slider('avgHeight', 'Average height needed', 'inches', 1)}
              {slider('avgReb', 'Average rebounds needed', 'per game', 0.5)}
              {slider('avgAst', 'Average assists needed', 'per game', 0.5)}
              {slider('avgDef', 'Average defence needed', 'score', 0.5)}
              {slider('handlers', 'Minimum ball handlers', 'players', 1)}
            </ControlGrid>
            <div className="mt-3 flex flex-col gap-2">
              <CheckField label="players 12 and 18 never together" checked={ctl.ruleA} onChange={(v) => set('ruleA', v)} />
              <CheckField label="17 only with 2" checked={ctl.ruleB} onChange={(v) => set('ruleB', v)} />
            </div>
            <div className="mt-3">
              <ResetButton onClick={() => setCtl(DREAM_DEFAULT)} />
            </div>
          </div>
        </div>
      </div>
      {none ? <Status>No team satisfies all requirements. Relax one of the controls.{relaxOk ? ' The relaxation is feasible, but no whole team fits.' : ''}</Status> : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="Feasible teams" value={`${thousands(r.feasible)} of ${thousands(DT_TEAMS)}`} sub={`${fx(r.percent, 1)} percent`} emphasis />
          <Stat label="Best total points" value={none ? '—' : String(r.best)} emphasis />
          <Stat label="LP relaxation bound" value={bound} />
          <Stat label="Gap = bound − best" value={gap} />
        </StatGrid>
      </div>
      <div className="mt-3 text-sm leading-relaxed text-ink" aria-live="polite">
        <p className="label-mono mb-1 text-ink-muted">{r.teams.length > 1 ? `Optimal teams (${r.teams.length} tied)` : 'Optimal team'}</p>
        {none ? <p>—</p> : <p className="font-mono">{shown.map(teamText).join('  ')}{r.teams.length > shown.length ? `  … and ${r.teams.length - shown.length} more` : ''}</p>}
      </div>
      <div className="mt-4">
        <Panel title="Share of optimal teams each player belongs to">
          <ChartPlot
            x={[0.4, 20.6]}
            y={[0, 1]}
            xTicks={(w) => (w < 420 ? [1, 5, 10, 15, 20] : Array.from({ length: 20 }, (_, i) => i + 1))}
            yTicks={[0, 0.5, 1]}
            yFormat={(v) => `${Math.round(v * 100)}%`}
            xLabel="Player number"
            height={() => 190}
            label={`Share of the ${r.teams.length} optimal team${r.teams.length === 1 ? '' : 's'} containing each player: ${share.filter((s) => s.h > 0).map((s) => `player ${s.x} ${Math.round(s.h * 100)} percent`).join(', ') || 'none'}.`}
          >
            {(c: ChartCtx) => <BarLayer c={c} bars={share} width={0.7} series="lib-c1" minH={0} />}
          </ChartPlot>
        </Panel>
      </div>
      <Hint>All {thousands(DT_TEAMS)} teams are listed in the browser; a team is feasible when its height, rebound, assist and defence totals reach 5 × the control, it has enough ball handlers and the two rules hold.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

/** Fixings in the order they were made along the path from the root. */
const fixText = (n: BBNodeK) => (n.path.length ? n.path.map((e) => `${KS_NAMES[e.item]} = ${e.value}`).join(', ') : 'no fixings')

function F82Fig() {
  const { nodes, incumbent } = useMemo(() => branchAndBound(), [])
  const ringId = useSvgId()
  const describe = (n: BBNodeK): string => {
    const vec = n.x ? `(${n.x.map(fracText).join(', ')})` : ''
    const b = n.bound === null ? '' : fmtTrim(n.bound, 3)
    switch (n.status) {
      case 'branched':
        return `relaxation ${vec}, bound ${b}`
      case 'incumbent':
        return `relaxation ${vec}, value ${b}, integral: incumbent`
      case 'integral':
        return `relaxation ${vec}, value ${b}, integral, not better`
      case 'pruned':
        return `relaxation ${vec}, bound ${b}, pruned: floor of bound ${Math.floor((n.bound ?? 0) + 1e-9)} does not beat ${incumbent}`
      default:
        return `infeasible: cost ${n.overCost} exceeds ${KS_BUDGET}`
    }
  }
  const style = (s: BBNodeK['status']) => {
    if (s === 'incumbent') return { borderColor: 'var(--lib-c1)', background: 'color-mix(in srgb, var(--lib-c1) 14%, var(--color-paper))', borderWidth: 3 }
    if (s === 'integral') return { borderColor: 'var(--lib-c2)', background: 'color-mix(in srgb, var(--lib-c2) 12%, var(--color-paper))', borderWidth: 2 }
    if (s === 'pruned') return { borderColor: 'var(--lib-c3)', background: 'color-mix(in srgb, var(--lib-c3) 22%, var(--color-paper))', borderWidth: 2 }
    if (s === 'infeasible') return { borderColor: 'var(--color-ink-muted)', background: 'color-mix(in srgb, var(--color-ink-muted) 14%, var(--color-paper))', borderWidth: 2, borderStyle: 'dashed' as const }
    return { borderColor: 'var(--color-ink)', background: 'var(--color-paper)', borderWidth: 1 }
  }
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Branch and bound on the four-project budget problem finds the optimum with seven relaxations."
      note="Numbers in the nodes are the relaxation bounds; each is an upper bound for everything below it. The incumbent 21 is found at node 5 of the order shown, and the node with bound 21.67 can be abandoned since integer values cannot exceed 21."
    >
      <p className="mb-3 text-sm leading-relaxed text-ink-muted">
        Maximise {KS_NAMES.map((n, j) => `${KS_VALUE[j]}${n}`).join(' + ')} subject to {KS_NAMES.map((n, j) => `${KS_COST[j]}${n}`).join(' + ')} ≤ {KS_BUDGET}, all binary. Each node solves the relaxation with the listed variables fixed; the vector is (A, B, C, D).
      </p>
      <ol className="space-y-2" aria-label="Nodes of the branch-and-bound tree in the order they are solved">
        {nodes.map((n) => (
          <li key={n.id} style={{ marginLeft: Math.min(n.depth, 3) * 18 }} className="min-w-0">
            {n.edge ? (
              <p className="mb-0.5 text-xs text-ink-muted">
                <span aria-hidden="true">↳ </span>from N{n.parent}: branch {KS_NAMES[n.edge.item]} = {n.edge.value}
              </p>
            ) : null}
            <div className="relative rounded-md border py-2 pr-3 pl-9 text-sm leading-snug text-ink" style={style(n.status)}>
              <span className="absolute top-1.5 left-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-ink-muted bg-paper font-mono text-xs font-semibold" aria-label={`solved ${ordinal(n.id + 1)}`} title={`Solved ${ordinal(n.id + 1)}`}>
                {n.id + 1}
              </span>
              <p className="font-semibold">
                N{n.id}: {fixText(n)}
                {n.status === 'incumbent' ? (
                  <svg className="ml-1.5 inline-block align-text-bottom" width="16" height="16" viewBox="0 0 16 16" aria-label="incumbent">
                    <circle cx="8" cy="8" r="6.5" style={{ fill: 'none', stroke: 'var(--lib-c1)' }} strokeWidth={2.5} id={ringId} />
                    <path d="M8 3.6 9.3 6.6 12.5 6.9 10.1 9 10.8 12.2 8 10.5 5.2 12.2 5.9 9 3.5 6.9 6.7 6.6Z" style={{ fill: 'var(--lib-c1)' }} />
                  </svg>
                ) : null}
                {n.status === 'infeasible' ? <span aria-hidden="true"> ✕</span> : null}
              </p>
              <p className="font-mono text-[13px] [overflow-wrap:anywhere]">{describe(n)}</p>
            </div>
          </li>
        ))}
      </ol>
      <Legend
        items={[
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ outline: '3px solid var(--lib-c1)', outlineOffset: '-2px' }} />, label: 'incumbent (ring and star)' },
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ outline: '2px solid var(--lib-c2)', outlineOffset: '-2px' }} />, label: 'integral, not better' },
          { swatch: boxSw(2, true), label: 'pruned by bound' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border-2 border-dashed border-ink-muted" />, label: 'infeasible' },
        ]}
      />
      <Hint>The number in the circle is the order of solving. Seven relaxations are solved; the full binary tree has 31 nodes. Node N0 gives the bound 22; the best whole plan is B, C, D with value 21.</Hint>
    </Fig>
  )
}

const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`

/* ───────────────────────── f8-3 ───────────────────────── */

/** Step curve through values defined per integer budget (the best NPV is constant on [b, b + 1)). */
function stepPoints(budgets: number[], v: number[]): [number, number][] {
  const out: [number, number][] = []
  budgets.forEach((b, i) => {
    if (i > 0) out.push([b, v[i - 1]])
    out.push([b, v[i]])
  })
  out.push([budgets[budgets.length - 1], v[v.length - 1]])
  return out
}

function F83Fig() {
  const s = useMemo(() => staircase(), [])
  const rules = useMemo(() => stepPoints(s.budgets, s.rules), [s])
  const free = useMemo(() => stepPoints(s.budgets, s.free), [s])
  const relax = useMemo(() => s.budgets.map((b, i): [number, number] => [b, s.relax[i]]), [s])
  const clipId = useSvgId()
  const at100 = s.relax[s.budgets.indexOf(100)]
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="The best NPV as a function of budget is a staircase, not a line."
      note="Each flat stretch is a range of budgets where the best set of projects does not change; each jump is a new best set becoming affordable. The relaxation lies on or above both staircases."
      evidence={['FORMAL MODEL']}
    >
      <ChartPlot
        x={[CB_RANGE[0], CB_RANGE[1]]}
        y={[60, 180]}
        xTicks={(w) => (w < 420 ? [60, 80, 100, 120] : [60, 70, 80, 90, 100, 110, 120, 130])}
        yTicks={[60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180]}
        xLabel="Budget B (millions)"
        yLabel="Best NPV (millions)"
        padBottom={0}
        height={(w) => Math.round(Math.min(480, Math.max(360, w * 0.8)))}
        label={`Best net present value against budget from ${CB_RANGE[0]} to ${CB_RANGE[1]} million, as a staircase with the two rules, a dashed staircase without the rules and a dotted linear relaxation. Marked points: ${CB_TABLE.map(([b, v]) => `budget ${b} NPV ${v}`).join('; ')}. At budget 125 the rules cost 6; from 120 to 125 an extra 5 buys nothing; the relaxation at 100 is ${at100.toFixed(2)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <BoxClip c={c} id={`${clipId}-clip`} />
            <g clipPath={`url(#${clipId}-clip)`}>
              <Curve c={c} pts={relax} series="lib-c3" width={2.25} dash="2 4" />
              <Curve c={c} pts={free} series="lib-c2" width={2} dash="7 4" />
              <Curve c={c} pts={rules} series="lib-c1" width={2.75} />
            </g>
            {CB_TABLE.map(([b, v]) => (
              <g key={b}>
                <circle cx={c.sx(b)} cy={c.sy(v)} r={4.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                  <title>{`Budget ${b}: best NPV ${v}`}</title>
                </circle>
                <HaloText x={c.sx(b) + 5} y={c.sy(v) + 16} size={11} bold>
                  {String(v)}
                </HaloText>
              </g>
            ))}
            <circle cx={c.sx(100)} cy={c.sy(at100)} r={4.5} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
            <HaloText x={c.sx(100) - 7} y={c.sy(at100) - 8} anchor="end" size={11}>
              {`relaxation ${fx(at100, 2)}`}
            </HaloText>
            {/* double-headed arrow: rules cost 6 at B = 125 */}
            <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5}>
              <line x1={c.sx(125)} x2={c.sx(125)} y1={c.sy(151) - 5} y2={c.sy(157) + 5} />
              <polyline points={`${c.sx(125) - 3.5},${c.sy(157) + 8} ${c.sx(125)},${c.sy(157) + 2} ${c.sx(125) + 3.5},${c.sy(157) + 8}`} fill="none" />
              <polyline points={`${c.sx(125) - 3.5},${c.sy(151) - 8} ${c.sx(125)},${c.sy(151) - 2} ${c.sx(125) + 3.5},${c.sy(151) - 8}`} fill="none" />
            </g>
            <HaloText x={c.sx(125) - 6} y={c.sy(154) + 4} anchor="end" size={11} bold>
              rules cost 6
            </HaloText>
            {/* bracket: extra 5 buys nothing */}
            <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} fill="none">
              <polyline points={`${c.sx(120)},${c.sy(142) - 5} ${c.sx(120)},${c.sy(142)} ${c.sx(125)},${c.sy(142)} ${c.sx(125)},${c.sy(142) - 5}`} />
            </g>
            <HaloText x={c.sx(122.5)} y={c.sy(142) + 15} anchor="middle" size={11} bold>
              extra 5 buys nothing
            </HaloText>
            <Seg c={c} a={[120, 151]} b={[120, 142]} dash="2 3" width={1} />
            <Seg c={c} a={[125, 151]} b={[125, 142]} dash="2 3" width={1} />
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(C1), label: 'best NPV with the two rules' },
          { swatch: lineSwatch(C2, '7 4'), label: 'best NPV without the rules' },
          { swatch: lineSwatch(C3, '2 4'), label: 'linear relaxation (no rules)' },
        ]}
      />
      <div className="mt-3">
        <TableBox label="Best NPV at the marked budgets">
          <table className="w-full min-w-[24rem] text-left text-sm text-ink">
            <thead>
              <tr className="label-mono text-ink-muted">
                <th className="py-1 pr-3 font-normal">Budget</th>
                {CB_TABLE.map(([b]) => (
                  <th key={b} className="py-1 pr-3 text-right font-normal">
                    {b}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono">
              {(
                [
                  ['With rules', (i: number) => s.rules[s.budgets.indexOf(CB_TABLE[i][0])]],
                  ['No rules', (i: number) => s.free[s.budgets.indexOf(CB_TABLE[i][0])]],
                ] as const
              ).map(([name, f]) => (
                <tr key={name} className="border-t border-line">
                  <td className="py-1 pr-3 font-sans">{name}</td>
                  {CB_TABLE.map(([b], i) => (
                    <td key={b} className="py-1 pr-3 text-right">
                      {f(i)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      </div>
      <Hint>
        Rules: project 3 needs project 1 (x₃ ≤ x₁) and projects 4 and 5 are alternatives (x₄ + x₅ ≤ 1). Without them the plan {'{3, 5}'} (cost 60, NPV 75) becomes allowed, so the staircases also differ at budgets 60–64, not only at 125–129.
      </Hint>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    default:
      return null
  }
}
