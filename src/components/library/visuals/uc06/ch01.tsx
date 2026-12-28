import { useMemo, useState } from 'react'
import { ChartFrame, ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Fig, HaloText, INK, Key, LegendList, LINE, Lines, NumberField, Panel, PanelGrid, PxArrow, RED, SelectField, Hop, HAxis, parseNum } from './shared'
import { CircleMask, RegionFill, VennFrame, useSvgId, type VennCircle } from './venn'
import {
  ARROW_PANELS,
  CSB_N,
  I12_DEFAULT,
  IDENTITIES,
  PATTERNS,
  analyzeMap,
  braces,
  deMorganSets,
  evalIdentity,
  fracToNat,
  hCSB,
  hInverse,
  identityStatus,
  inX,
  intPartner,
  natToFrac,
  patternText,
  phiInv,
  region4,
  type FracRow,
  type NatRow,
} from './math-ch01'

const MINUS = (v: number | string): string => String(v).replace('-', '−')

/* ───────────────────────── f1-1 ───────────────────────── */

const POS2: Record<number, [number, number]> = {
  1: [0.07, 0.15],
  5: [0.07, 0.86],
  7: [0.93, 0.86],
  11: [0.93, 0.15],
  2: [0.25, 0.42],
  4: [0.27, 0.62],
  8: [0.19, 0.54],
  10: [0.3, 0.5],
  6: [0.5, 0.42],
  12: [0.5, 0.6],
  3: [0.74, 0.42],
  9: [0.74, 0.62],
}

function Venn2({ mode, label }: { mode: 'left' | 'right'; label: string }) {
  const uid = useSvgId()
  return (
    <ChartFrame label={label} height={(w) => Math.round(w * 0.72)}>
      {(W, H) => {
        const r = W * 0.27
        const circles: VennCircle[] = [
          { name: 'A', cx: W * 0.37, cy: H * 0.5, r, c: 'lib-c1' },
          { name: 'B', cx: W * 0.63, cy: H * 0.5, r, c: 'lib-c2' },
        ]
        // fixed, collision-free label positions (A only: 2 4 8 10 in a 2×2 block)
        const pos: Record<number, [number, number]> = { ...POS2, 2: [0.24, 0.4], 4: [0.33, 0.4], 8: [0.24, 0.6], 10: [0.33, 0.6] }
        const p = `${uid}m`
        return (
          <g>
            <defs>
              {circles.map((c, i) => (
                <g key={c.name}>
                  <CircleMask id={`${p}${i}in`} circle={c} inside W={W} H={H} />
                  <CircleMask id={`${p}${i}out`} circle={c} inside={false} W={W} H={H} />
                </g>
              ))}
              <pattern id={`${uid}ha`} patternUnits="userSpaceOnUse" width={8} height={8} patternTransform="rotate(45)">
                <line x1={0} y1={0} x2={0} y2={8} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
              </pattern>
              <pattern id={`${uid}hb`} patternUnits="userSpaceOnUse" width={8} height={8} patternTransform="rotate(-45)">
                <line x1={0} y1={0} x2={0} y2={8} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2} />
              </pattern>
            </defs>
            {mode === 'left' ? (
              <RegionFill prefix={p} pattern={[0, 0]} W={W} H={H} fill="var(--lib-c3)" opacity={0.45} />
            ) : (
              <g>
                <RegionFill prefix={p} pattern={[0, 0]} W={W} H={H} fill="var(--lib-c3)" opacity={0.25} />
                <g mask={`url(#${p}0out)`}>
                  <rect x={0} y={0} width={W} height={H} fill={`url(#${uid}ha)`} opacity={0.75} />
                </g>
                <g mask={`url(#${p}1out)`}>
                  <rect x={0} y={0} width={W} height={H} fill={`url(#${uid}hb)`} opacity={0.75} />
                </g>
              </g>
            )}
            <VennFrame W={W} H={H} circles={circles} />
            {Object.entries(pos).map(([n, [fx, fy]]) => (
              <HaloText key={n} x={W * fx} y={H * fy + 4} anchor="middle" size={12} bold={region4(Number(n)) === 'neither'}>
                {n}
              </HaloText>
            ))}
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F11Fig() {
  const { left, right } = deMorganSets()
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Two sets inside a universe of twelve numbers, sorted into four regions."
      note="The rectangle is the universe {1, …, 12}; the circles are A (evens) and B (multiples of 3). The left panel shades what is outside both circles; the right panel shades what is outside A and also outside B. Same four numbers, as De Morgan's first law says."
    >
      <PanelGrid>
        <Panel
          title={
            <>
              Complement of the union
            </>
          }
          footer={
            <span className="text-ink">
              (A ∪ B)<sup>c</sup> = {braces(left)}
            </span>
          }
        >
          <Venn2 mode="left" label="Two overlapping circles A (even numbers) and B (multiples of 3) in the universe 1 to 12; the region outside both circles, containing 1, 5, 7 and 11, is shaded" />
        </Panel>
        <Panel
          title="Intersection of the complements"
          footer={
            <span className="text-ink">
              A<sup>c</sup> ∩ B<sup>c</sup> = {braces(right)}
            </span>
          }
        >
          <Venn2 mode="right" label="The same diagram; the area outside A is hatched in one direction and the area outside B in the other, so the double-hatched area outside both circles, containing 1, 5, 7 and 11, is exactly the shaded region" />
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1" box>
          A = {braces([2, 4, 6, 8, 10, 12])} (colour c1; hatching "outside A" in the right panel)
        </Key>
        <Key c="lib-c2" box>
          B = {braces([3, 6, 9, 12])} (colour c2; opposite hatching "outside B")
        </Key>
        <Key c="lib-c3" box>
          shaded: neither A nor B
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const POS3: [number, number][] = [
  [0.08, 0.86], // 000
  [0.5, 0.74], // 001 C only
  [0.73, 0.26], // 010 B only
  [0.63, 0.5], // 011 B and C
  [0.27, 0.26], // 100 A only
  [0.37, 0.5], // 101 A and C
  [0.5, 0.2], // 110 A and B
  [0.5, 0.42], // 111
]

function Venn3({ shade, label }: { shade: boolean[]; label: string }) {
  const uid = useSvgId()
  return (
    <ChartFrame label={label} height={(w) => Math.round(w * 0.92)}>
      {(W, H) => {
        const r = W * 0.25
        const circles: VennCircle[] = [
          { name: 'A', cx: W * 0.38, cy: H * 0.37, r, c: 'lib-c1' },
          { name: 'B', cx: W * 0.62, cy: H * 0.37, r, c: 'lib-c2' },
          { name: 'C', cx: W * 0.5, cy: H * 0.6, r, c: 'lib-c3' },
        ]
        const p = `${uid}m`
        return (
          <g>
            <defs>
              {circles.map((c, i) => (
                <g key={c.name}>
                  <CircleMask id={`${p}${i}in`} circle={c} inside W={W} H={H} />
                  <CircleMask id={`${p}${i}out`} circle={c} inside={false} W={W} H={H} />
                </g>
              ))}
            </defs>
            {PATTERNS.map((pt, i) => (shade[i] ? <RegionFill key={i} prefix={p} pattern={pt} W={W} H={H} fill="var(--color-ink)" opacity={0.28} /> : null))}
            <VennFrame W={W} H={H} circles={circles} nameOffsets={[[-12, 4], [12, 4], [0, 2 * r + 18]]} />
            {POS3.map(([fx, fy], i) => (
              <HaloText key={i} x={W * fx} y={W * fy + 4} anchor="middle" size={12} bold={shade[i]}>
                {i + 1}
              </HaloText>
            ))}
          </g>
        )
      }}
    </ChartFrame>
  )
}

function Tick({ on }: { on: boolean }) {
  return <span aria-label={on ? 'in' : 'not in'}>{on ? '✓' : '–'}</span>
}

export function I11Fig() {
  const [id, setId] = useState('1')
  const I = IDENTITIES[Number(id) - 1]
  const res = useMemo(() => evalIdentity(I.id), [I.id])
  const status = identityStatus(res)
  const sel = IDENTITIES.map((x) => ({ value: String(x.id), label: `(${x.id}) ${x.lhs} = ${x.rhs}${x.holds ? '' : '  (false)'}` }))
  const names = (a: boolean[]) => PATTERNS.filter((_, i) => a[i]).map(patternText).join('; ') || 'none'
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      title="Test a set identity on all eight regions of a three-set Venn diagram."
      note="Each of the eight small cells is one way an element can belong or not belong to A, B and C. Two set expressions are equal as sets for all choices of A, B, C exactly when they pick the same cells. The false identity shows how a disagreement appears."
    >
      <ControlGrid max={2}>
        <SelectField label="Identity (left side = right side)" value={id} onChange={setId} options={sel} />
        <div className="flex items-end">
          <ResetButton onClick={() => setId('1')} />
        </div>
      </ControlGrid>
      <div className="mt-5">
        <PanelGrid>
          <Panel title={<>Left side: {I.lhs}</>}>
            <Venn3 shade={res.left} label={`Three circles A, B, C in a rectangle with the regions of ${I.lhs} shaded: ${names(res.left)}`} />
          </Panel>
          <Panel title={<>Right side: {I.rhs}</>}>
            <Venn3 shade={res.right} label={`Three circles A, B, C in a rectangle with the regions of ${I.rhs} shaded: ${names(res.right)}`} />
          </Panel>
        </PanelGrid>
      </div>
      <div className="@container mt-5">
        <ol className="grid grid-cols-2 gap-2 @min-[26rem]:grid-cols-4 @min-[52rem]:grid-cols-8" aria-label="The eight regions">
          {PATTERNS.map((pt, i) => {
            const differs = res.left[i] !== res.right[i]
            return (
              <li key={i} className="min-w-0 rounded-sm px-2 py-1.5 text-xs leading-snug text-ink" style={{ border: differs ? `2px solid ${RED}` : `1px solid ${LINE}` }}>
                <span className="font-mono font-semibold [overflow-wrap:anywhere]">
                  {i + 1}: {patternText(pt)}
                </span>
                <span className="block">
                  Left <Tick on={res.left[i]} /> · Right <Tick on={res.right[i]} />
                </span>
                {differs ? <span className="block font-semibold" style={{ color: RED }}>differs</span> : null}
              </li>
            )
          })}
        </ol>
      </div>
      <StatGrid cols={2}>
        <Stat label="Left side" value={`${res.leftCount} region${res.leftCount === 1 ? '' : 's'}`} />
        <Stat label="Right side" value={`${res.rightCount} region${res.rightCount === 1 ? '' : 's'}`} />
      </StatGrid>
      <Lines>
        <p className="font-semibold" role="status">
          {status}
        </p>
        {res.differ.length > 0 ? <p className="text-ink-muted">One differing region is enough to disprove an identity: choose A, B, C so that an element sits in exactly that region.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function ArrowDiagram({ idx }: { idx: number }) {
  const P = ARROW_PANELS[idx]
  const a = analyzeMap(P)
  const label = `Arrow diagram, ${P.title}: ${P.map.map((t, i) => `${P.domain[i]} to ${P.codomain[t]}`).join(', ')}${a.doubled.length ? `; ${P.codomain[a.doubled[0]]} receives two arrows` : ''}${a.missed.length ? `; ${P.codomain[a.missed[0]]} receives no arrow` : ''}`
  const rows = Math.max(P.domain.length, P.codomain.length)
  return (
    <ChartFrame label={label} height={() => 34 * rows + 24}>
      {(W) => {
        const xl = W * 0.14
        const xr = Math.min(W * 0.55, W - 96)
        const yAt = (n: number, i: number) => 18 + (i + (rows - n) / 2) * 34 + 12
        return (
          <g>
            {P.map.map((t, i) => (
              <PxArrow key={i} x1={xl + 8} y1={yAt(P.domain.length, i)} x2={xr - 9} y2={yAt(P.codomain.length, t)} c="lib-c1" />
            ))}
            {P.domain.map((d, i) => (
              <g key={`d${d}`}>
                <circle cx={xl} cy={yAt(P.domain.length, i)} r={5} style={{ fill: INK }} />
                <HaloText x={xl - 11} y={yAt(P.domain.length, i) + 4} anchor="end">
                  {d}
                </HaloText>
              </g>
            ))}
            {P.codomain.map((d, j) => {
              const bad = a.hits[j] !== 1
              const y = yAt(P.codomain.length, j)
              return (
                <g key={`c${d}`}>
                  <circle cx={xr} cy={y} r={5} style={{ fill: INK }} />
                  <HaloText x={xr + 11} y={y + 4}>
                    {d}
                  </HaloText>
                  {bad ? (
                    <>
                      <circle cx={xr} cy={y} r={11} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
                      <HaloText x={xr + 28} y={y + 4} series="lib-c4" size={12}>
                        {a.hits[j] === 0 ? 'no arrow' : 'two arrows'}
                      </HaloText>
                    </>
                  ) : null}
                </g>
              )
            })}
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F12Fig() {
  return (
    <Fig
      id="f1-2"
      number="1.3"
      title="Four arrow diagrams: injective only, surjective only, bijective, and neither."
      note="Left column is the domain, right column the codomain. Circles mark where the property fails: a target with two arrows breaks injectivity, a target with none breaks surjectivity. Only the third panel has neither flaw."
    >
      <PanelGrid>
        {ARROW_PANELS.map((p, i) => (
          <Panel key={p.title} title={p.title}>
            <ArrowDiagram idx={i} />
          </Panel>
        ))}
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

const CSB_COL = Array.from({ length: CSB_N }, (_, i) => i + 1)
/** Sources whose doubling arrow leaves the drawn column, and targets reached from a source beyond it (listed in text as well as drawn). */
const CSB_OFF = CSB_COL.filter((x) => inX(x) && hCSB(x) > CSB_N)
const CSB_FROM = CSB_COL.filter((t) => hInverse(t) > CSB_N)

export function F13Fig() {
  const ns = Array.from({ length: CSB_N }, (_, i) => i + 1)
  const targetFrom = (t: number) => hInverse(t)
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="The Cantor–Schröder–Bernstein construction run on f(n) = 2n and g(m) = 3m."
      note="Every number on the right receives exactly one arrow. Solid blue arrows double their input (the numbers in X); orange arrows divide by three (the numbers outside X, which are all multiples of 3 that are not obtained by repeated multiplication by 6 from a number not divisible by 3)."
    >
      <ChartFrame
        label="Two columns of the numbers 1 to 24. Numbers in X (all numbers not divisible by 3, together with 6, 12 and 24) send a blue arrow to double their value; the numbers 3, 9, 15, 18 and 21 outside X, drawn as hollow dots, send an orange arrow to one third of their value. Doubling arrows that would pass 24 run off the top. Targets 9, 11, 13, 15, 17, 18, 19, 21 and 23 are reached from numbers larger than 24."
        height={() => 24 * 24 + 62}
      >
        {(W) => {
          const xl = Math.round(Math.max(Math.min(46, W * 0.2), W * 0.17))
          const xr = Math.round(Math.min(W * 0.76, W - 110))
          const narrow = W < 250
          const y = (n: number) => 46 + (n - 1) * 24
          return (
            <g>
              <HaloText x={xl} y={14} anchor="middle" bold>
                A
              </HaloText>
              <HaloText x={xr} y={14} anchor="middle" bold>
                B
              </HaloText>
              {ns.map((x) => {
                const dbl = inX(x)
                const t = hCSB(x)
                if (dbl && t > CSB_N) {
                  const len = narrow ? 18 : 33
                  return (
                    <g key={`a${x}`}>
                      <PxArrow x1={xl + 7} y1={y(x)} x2={xl + 7 + len} y2={y(x) - 11} c="lib-c1" head={6} />
                    </g>
                  )
                }
                return <PxArrow key={`a${x}`} x1={xl + 7} y1={y(x)} x2={xr - 8} y2={y(t)} c={dbl ? 'lib-c1' : 'lib-c2'} width={dbl ? 1.4 : 1.9} head={6} />
              })}
              {ns.map((x) => (
                <g key={`l${x}`}>
                  {inX(x) ? <circle cx={xl} cy={y(x)} r={5} style={{ fill: 'var(--lib-c1)' }} /> : <circle cx={xl} cy={y(x)} r={5} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />}
                </g>
              ))}
              {ns.map((t) => {
                const viaX = targetFrom(t) === t / 2
                return (
                  <g key={`r${t}`}>
                    <circle cx={xr} cy={y(t)} r={7.5} fill="none" style={{ stroke: viaX ? 'var(--lib-c1)' : 'var(--lib-c2)' }} strokeWidth={2} />
                    <circle cx={xr} cy={y(t)} r={3} style={{ fill: INK }} />
                  </g>
                )
              })}
              {/* One <text> per column (a tspan per row): a column is a single label box, so rows can never be reported as colliding. */}
              <HaloText x={xl - 10} y={y(1) + 4} anchor="end" size={12}>
                {ns.map((x) => (
                  <tspan key={x} x={xl - 10} y={y(x) + 4}>
                    {x}
                  </tspan>
                ))}
              </HaloText>
              <HaloText x={xr + 14} y={y(1) + 4} size={12}>
                {ns.map((t) => {
                  const src = targetFrom(t)
                  const viaX = src === t / 2
                  return (
                    <tspan key={t} x={xr + 14} y={y(t) + 4}>
                      {t}
                      {!narrow && src > CSB_N ? (
                        <tspan dx={8} fontSize={11} fontWeight={600} style={{ fill: viaX ? 'var(--lib-c1)' : 'var(--lib-c2)' }}>
                          ← from {src}
                        </tspan>
                      ) : null}
                    </tspan>
                  )
                })}
              </HaloText>
              {!narrow ? (
                <HaloText x={xl + 44} y={y(1) + 4} size={11} series="lib-c1">
                  {ns
                    .filter((x) => inX(x) && hCSB(x) > CSB_N)
                    .map((x) => (
                      <tspan key={x} x={xl + 44} y={y(x) - 8}>
                        {hCSB(x)}
                      </tspan>
                    ))}
                </HaloText>
              ) : null}
            </g>
          )
        }}
      </ChartFrame>
      <LegendList>
        <Key c="lib-c1">filled dot, blue arrow "double": x ∈ X</Key>
        <Key c="lib-c2">hollow dot, orange arrow "divide by 3": x ∉ X</Key>
        <li>
          X = numbers reachable from numbers not hit by g, by repeating "double, then triple" (multiply by 6). Right-hand dots are ringed in the colour of the arrow that reaches them; "← from n" marks a source larger than 24, outside the drawn column.
        </li>
        <li>
          Doubling arrows that leave the column: {CSB_OFF.map((x) => `${x} → ${hCSB(x)}`).join(', ')}. Targets reached from beyond 24: {CSB_FROM.map((t) => `${t} ← ${hInverse(t)}`).join(', ')}.
        </li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function Strip({ title, partner, nonpos }: { title: string; partner: (n: number) => number; nonpos?: boolean }) {
  const ns = [1, 2, 3, 4, 5, 6, 7, 8]
  return (
    <Panel title={title}>
      <ChartFrame label={`${title}: ${ns.map((n) => `${n} to ${MINUS(partner(n))}`).join(', ')}`} height={() => 96}>
        {(W) => {
          const step = (W - 48) / 8
          const x = (i: number) => 24 + step * (i + 0.5)
          return (
            <g>
              <HaloText x={4} y={22} size={11} series={undefined}>
                n
              </HaloText>
              {ns.map((n, i) => {
                const p = partner(n)
                const neg = nonpos && p <= 0
                return (
                  <g key={n}>
                    <PxArrow x1={x(i)} y1={32} x2={x(i)} y2={68} c={neg ? 'lib-c2' : 'lib-c1'} dashed={neg} head={7} />
                    <circle cx={x(i)} cy={26} r={4} style={{ fill: INK }} />
                    <HaloText x={x(i)} y={16} anchor="middle">
                      {n}
                    </HaloText>
                    <circle cx={x(i)} cy={74} r={4} style={{ fill: neg ? 'var(--lib-c2)' : 'var(--lib-c1)' }} />
                    <HaloText x={x(i)} y={92} anchor="middle" series={neg ? 'lib-c2' : 'lib-c1'}>
                      {MINUS(p)}
                    </HaloText>
                  </g>
                )
              })}
            </g>
          )
        }}
      </ChartFrame>
    </Panel>
  )
}

function IntegerPath() {
  const vals = [-3, -2, -1, 0, 1, 2, 3, 4]
  const order = [0, 1, -1, 2, -2, 3, -3, 4]
  return (
    <ChartFrame label="Number line of the integers from −3 to 4 with the order the pairing visits them: 0, 1, −1, 2, −2, 3, −3, 4" height={() => 170}>
      {(W) => {
        const x = (v: number) => 30 + ((v + 3) / 7) * (W - 60)
        const y0 = 85
        return (
          <g>
            <HAxis sx={x} y={y0} from={-3.4} to={4.4} ticks={vals} labelled={vals} />
            {order.slice(0, -1).map((v, i) => {
              const w = order[i + 1]
              const up = i % 2 === 0
              const lift = (Math.abs(w - v) * (W - 60)) / 7 / 3.2 + 8
              return up ? <Hop key={i} x1={x(v)} x2={x(w)} y={y0 - 5} lift={lift} c={i % 2 === 0 ? 'lib-c1' : 'lib-c2'} width={1.5} /> : <Hop key={i} x1={x(v)} x2={x(w)} y={y0 + 5} lift={-lift} c="lib-c2" width={1.5} />
            })}
            {order.map((v, i) => (
              <g key={v}>
                <circle cx={x(v)} cy={y0} r={4} style={{ fill: v <= 0 ? 'var(--lib-c2)' : 'var(--lib-c1)' }} />
                <HaloText x={x(v)} y={y0 + 36} anchor="middle" size={11}>
                  n = {i + 1}
                </HaloText>
              </g>
            ))}
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F14Fig() {
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="Three ways to pair the natural numbers with a part of themselves or with the integers."
      note="Top row: natural numbers. Bottom row: the partner set. Each partner appears exactly once and none is skipped. In the third strip the partners alternate between the non-positive and positive integers."
    >
      <div className="space-y-6">
        <Strip title="n ↦ 2n (the even numbers)" partner={(n) => 2 * n} />
        <Strip title="n ↦ 2n − 1 (the odd numbers)" partner={(n) => 2 * n - 1} />
        <Strip title="n ↦ n/2 for even n, −(n − 1)/2 for odd n (the integers)" partner={intPartner} nonpos />
        <Panel title="Order in which the third pairing visits the integers">
          <IntegerPath />
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c1">solid arrow: partner is a positive number (strips 1, 2, 3)</Key>
        <Key c="lib-c2" dashed>
          dashed arrow: partner is 0 or negative (strip 3)
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function Pow({ b, e }: { b: number | string; e: number | bigint }) {
  return (
    <>
      {String(b)}
      <sup>{MINUS(String(e))}</sup>
    </>
  )
}
const FACTOR_SEP = ' · '

function FactorProduct({ items }: { items: { b: number; e: number }[] }) {
  if (items.length === 0) return <>1 (empty product)</>
  return (
    <>
      {items.map((t, i) => (
        <span key={t.b}>
          {i ? FACTOR_SEP : ''}
          <Pow b={t.b} e={t.e} />
        </span>
      ))}
    </>
  )
}

function FracTable({ rows }: { rows: FracRow[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-sm" aria-label="Factorisation of the reduced fraction">
      <thead>
        <tr className="text-left text-xs text-ink-muted">
          <th className="py-1 pr-2 font-normal">prime</th>
          <th className="py-1 pr-2 font-normal">e</th>
          <th className="py-1 pr-2 font-normal">φ(e)</th>
          <th className="py-1 font-normal">prime^φ(e)</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.prime} style={{ borderLeft: `4px solid var(${r.e > 0 ? '--lib-c1' : '--lib-c2'})` }}>
            <td className="py-1 pl-2 pr-2 font-mono">{r.prime}</td>
            <td className="py-1 pr-2 font-mono">{MINUS(r.e)}</td>
            <td className="py-1 pr-2 font-mono">{r.phi}</td>
            <td className="py-1 font-mono [overflow-wrap:anywhere]">{r.power.toString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function NatTable({ rows }: { rows: NatRow[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-sm" aria-label="Factorisation of n">
      <thead>
        <tr className="text-left text-xs text-ink-muted">
          <th className="py-1 pr-2 font-normal">prime</th>
          <th className="py-1 pr-2 font-normal">a</th>
          <th className="py-1 pr-2 font-normal">φ⁻¹(a)</th>
          <th className="py-1 font-normal">side</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.prime} style={{ borderLeft: `4px solid var(${r.e > 0 ? '--lib-c1' : '--lib-c2'})` }}>
            <td className="py-1 pl-2 pr-2 font-mono">{r.prime}</td>
            <td className="py-1 pr-2 font-mono">{r.a}</td>
            <td className="py-1 pr-2 font-mono">{MINUS(phiInv(r.a))}</td>
            <td className="py-1 text-xs">{r.a % 2 === 0 ? 'numerator (even a)' : 'denominator (odd a)'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function I12Fig() {
  const [num, setNum] = useState(String(I12_DEFAULT.num))
  const [den, setDen] = useState(String(I12_DEFAULT.den))
  const [nat, setNat] = useState(String(I12_DEFAULT.n))
  const fr = useMemo(() => fracToNat(parseNum(num), parseNum(den)), [num, den])
  const nr = useMemo(() => natToFrac(parseNum(nat)), [nat])
  const reset = () => {
    setNum(String(I12_DEFAULT.num))
    setDen(String(I12_DEFAULT.den))
    setNat(String(I12_DEFAULT.n))
  }
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      title="The prime-exponent bijection between positive rationals and natural numbers, forwards and backwards."
      note="Each prime keeps its identity; only its exponent is recoded. Numerator primes get even exponents, denominator primes get odd exponents. Every natural number has exactly one such decoding, so the map pairs positive rationals with natural numbers with no gaps and no repeats."
    >
      <ControlGrid max={3}>
        <NumberField label="Numerator (1 to 99999)" value={num} onChange={setNum} />
        <NumberField label="Denominator (1 to 99999)" value={den} onChange={setDen} />
        <NumberField label="Natural number n (1 to 999999999)" value={nat} onChange={setNat} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Fraction to number">
            {!fr.ok ? (
              <p role="status" className="text-sm font-semibold" style={{ color: RED }}>
                {fr.message}
              </p>
            ) : (
              <div aria-live="polite" className="space-y-2 text-sm text-ink">
                {fr.reducedFrom ? (
                  <p>
                    {fr.reducedFrom[0]}/{fr.reducedFrom[1]} reduced to {fr.p}/{fr.d}
                  </p>
                ) : null}
                <p>
                  {fr.p}/{fr.d} ={' '}
                  <FactorProduct items={fr.rows.map((r) => ({ b: r.prime, e: r.e }))} />
                </p>
                {fr.rows.length > 0 ? <FracTable rows={fr.rows} /> : <p className="text-ink-muted">1/1: no primes, the empty product.</p>}
                <p className="font-semibold">
                  f = <FactorProduct items={fr.rows.map((r) => ({ b: r.prime, e: r.phi }))} /> = <span className="[overflow-wrap:anywhere]">{fr.value.toString()}</span>
                </p>
              </div>
            )}
          </Panel>
          <Panel title="Number to fraction">
            {!nr.ok ? (
              <p role="status" className="text-sm font-semibold" style={{ color: RED }}>
                {nr.message}
              </p>
            ) : (
              <div aria-live="polite" className="space-y-2 text-sm text-ink">
                {nr.one ? (
                  <p>1 = empty product, corresponds to the fraction 1/1</p>
                ) : (
                  <>
                    <p>
                      {parseNum(nat)} = <FactorProduct items={nr.rows.map((r) => ({ b: r.prime, e: r.a }))} />
                    </p>
                    <NatTable rows={nr.rows} />
                    <p className="font-semibold">
                      gives <FactorProduct items={nr.rows.map((r) => ({ b: r.prime, e: phiInv(r.a) }))} /> = {nr.p.toString()}/{nr.d.toString()}
                    </p>
                  </>
                )}
                <p>
                  Perfect square? <strong>{nr.isSquare ? 'yes' : 'no'}</strong>{' '}
                  <span className="text-ink-muted">(n is f of an integer exactly when n is a perfect square)</span>
                </p>
              </div>
            )}
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <Key c="lib-c1" box>
          numerator prime: e &gt; 0, even exponent in n
        </Key>
        <Key c="lib-c2" box>
          denominator prime: e &lt; 0, odd exponent in n
        </Key>
      </LegendList>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14Fig />
    case 'i1-2':
      return <I12Fig />
    default:
      return null
  }
}
