import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton } from '@/components/library/viz-kit'
import { DiagGrid, Fig, HAxis, HaloText, Hop, INK, INK_MUTED, Key, LegendList, LINE, Lines, Panel, PxArrow, RED, SelectField } from './shared'
import {
  ALL_ONES,
  COLS,
  EX316,
  F31,
  F32_PANELS,
  F34_POINTS,
  F34_U,
  PRESETS,
  ROWS,
  WORKED,
  absFacts,
  archimedeanN,
  chips,
  cloneDigits,
  copyYIntoRow,
  decReal,
  density,
  digitsText,
  diagDigits,
  elementA,
  fracText,
  hasZeroOrNine,
  irrationalShift,
  isEx316Case,
  multiples,
  rangeText,
  roomIn01,
  rowAllZero,
  sig,
  yDigits,
  type Digits,
  type Real,
  type Rule,
} from './math-ch03'

const M = (s: string | number): string => String(s).replace('-', '−')
const f6 = (v: number): string => M(v.toFixed(6))
const f8 = (v: number): string => M(v.toFixed(8))

/* ───────────────────────── f3-1 ───────────────────────── */

export function F31Fig() {
  const { x, y } = F31
  const n = archimedeanN(x, y)
  const pts = multiples(x, n)
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Equal steps of length x always overtake y: the Archimedean property on the number line."
      note="Each hop has length x = 0.7. The marker shows y = 4.5. The first multiple of x to pass y is 7x = 4.9; the Archimedean property says such a multiple exists for every x > 0 and every y, which the chapter derives from the least upper bound property."
    >
      <ChartFrame
        label={`Number line from −0.2 to 5.5. Starting at 0, hops of length x = 0.7 land on ${pts.map((p, i) => `${i + 1}x = ${p}`).join(', ')}. A dashed marker at y = 4.5 lies between 6x = 4.2 and 7x = 4.9, so the first multiple past y is n = 7.`}
        height={() => 236}
      >
        {(W) => {
          const L = 20
          const R = W - 20
          const sx = (v: number) => L + ((v + 0.2) / 5.7) * (R - L)
          const y0 = 130
          const ticks = Array.from({ length: 12 }, (_, i) => i * 0.5)
          return (
            <g>
              <HAxis sx={sx} y={y0} from={-0.2} to={5.5} ticks={ticks} labelled={[0, 1, 2, 3, 4, 5]} />
              <line x1={sx(y)} y1={34} x2={sx(y)} y2={y0 + 6} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2} strokeDasharray="5 4" />
              <HaloText x={sx(y) - 6} y={28} anchor="end" series="lib-c2" bold>
                y = {y}
              </HaloText>
              {[0, ...pts.slice(0, -1)].map((p, i) => (
                <Hop key={i} x1={sx(p)} x2={sx(pts[i])} y={y0 - 7} lift={13} c="lib-c1" width={1.5} label={i === 0 ? 'x' : undefined} />
              ))}
              <circle cx={sx(0)} cy={y0} r={4} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={1.5} />
              {pts.map((p, i) => {
                const last = i === pts.length - 1
                return (
                  <g key={i}>
                    {last ? <circle cx={sx(p)} cy={y0} r={11} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} /> : null}
                    <circle cx={sx(p)} cy={y0} r={last ? 7 : 4.5} style={{ fill: 'var(--lib-c1)' }} />
                    <line x1={sx(p)} y1={y0 + 8} x2={sx(p)} y2={y0 + 40 + (i % 3) * 15 - 12} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="1 3" />
                    <HaloText x={sx(p)} y={y0 + 44 + (i % 3) * 15} anchor="middle" size={11} series={undefined}>
                      {i === 5 ? `${i + 1}x = ${p} ≤ y` : `${i + 1}x = ${p}`}
                    </HaloText>
                  </g>
                )
              })}
              <line x1={sx(pts[n - 1])} y1={y0 - 14} x2={sx(pts[n - 1])} y2={56} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1} />
              <HaloText x={W - 6} y={52} anchor="end" series="lib-c3" bold>
                n = {n}: {n}x = {pts[n - 1]} &gt; y
              </HaloText>
            </g>
          )
        }}
      </ChartFrame>
      <p className="mt-3 text-sm text-ink">
        y/x = {(y / x).toFixed(2)}, so n = {n} is the first multiple past y.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function BandPanel({ eps, n, value }: { eps: number; n: number; value: number }) {
  const els = Array.from({ length: 30 }, (_, i) => i + 1)
  return (
    <ChartFrame
      label={`Number line from −0.05 to 1.1 with the points 1 − 1/n for n = 1 to 30. Band (1 − ε, 1] with ε = ${eps} is shaded; the first point inside is n = ${n}, value ${value.toFixed(3)}. The number 1 is an upper bound drawn as an open circle because it is not attained.`}
      height={() => 168}
    >
      {(W) => {
        const L = 24
        const R = W - 20
        const sx = (v: number) => L + ((v + 0.05) / 1.15) * (R - L)
        const y0 = 104
        const nearEnd = sx(value) > W - 90
        return (
          <g>
            <rect x={sx(1 - eps)} y={y0 - 26} width={sx(1) - sx(1 - eps)} height={52} style={{ fill: 'var(--lib-c3)' }} opacity={0.25} />
            <line x1={sx(1 - eps)} y1={46} x2={sx(1 - eps)} y2={y0 + 30} style={{ stroke: INK_MUTED }} strokeWidth={1.25} strokeDasharray="5 4" />
            <HaloText x={sx(1 - eps) - 4} y={42} anchor="end" size={11}>
              1 − ε is not an upper bound
            </HaloText>
            <path d={`M${sx(1 - eps)},${y0 - 32} v-5 H${sx(1)} v5`} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.75} />
            <HaloText x={(sx(1 - eps) + sx(1)) / 2} y={y0 - 43} anchor="middle" size={12} series="lib-c3" bold>
              ε = {eps}
            </HaloText>
            <line x1={sx(1)} y1={y0 - 28} x2={sx(1)} y2={y0 + 28} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
            {W < 260 ? (
              <>
                <HaloText x={W - 6} y={14} anchor="end" size={12} series="lib-c2" bold>
                  sup A = 1
                </HaloText>
                <HaloText x={W - 6} y={28} anchor="end" size={12} series="lib-c2" bold>
                  (upper bound, not in A)
                </HaloText>
              </>
            ) : (
              <HaloText x={W - 6} y={16} anchor="end" size={12} series="lib-c2" bold>
                sup A = 1 (upper bound, not in A)
              </HaloText>
            )}
            <HAxis sx={sx} y={y0} from={-0.05} to={1.1} ticks={Array.from({ length: 12 }, (_, i) => i / 10)} labelled={[0, 0.5, 1]} fmtLabel={(v) => String(v)} />
            {els.map((k) => (
              <circle key={k} cx={sx(elementA(k))} cy={y0} r={k === n ? 5.5 : 3} style={{ fill: 'var(--lib-c1)' }} stroke={k === n ? 'var(--lib-c3)' : undefined} strokeWidth={k === n ? 2.5 : 0} />
            ))}
            <circle cx={sx(1)} cy={y0} r={5.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
            {[1, 2, 3, 4].map((k) => (
              <HaloText key={k} x={sx(elementA(k))} y={y0 - 10} anchor="middle" size={11}>
                {k}
              </HaloText>
            ))}
            <HaloText x={nearEnd ? sx(value) + 14 : sx(value)} y={y0 + 50} anchor={nearEnd ? 'end' : 'middle'} size={12} series="lib-c3" bold>
              n = {n}: {n - 1}/{n} = {value.toFixed(3)}
            </HaloText>
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F32Fig() {
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="The supremum test: every band (1 − ε, 1] contains points of the set {1 − 1/n}."
      note="Dots are the elements 1 − 1/n. The shaded band is (1 − ε, 1]; however small ε is, some dot falls inside it (first at n = 7 for ε = 0.15 and at n = 21 for ε = 0.05), so no number below 1 is an upper bound. This is the picture proof of Theorem 3.5."
    >
      <div className="space-y-5">
        <Panel title="(a) ε = 0.15, band (0.85, 1]">
          <BandPanel {...F32_PANELS[0]} />
        </Panel>
        <Panel title="(b) ε = 0.05, band (0.95, 1]">
          <BandPanel {...F32_PANELS[1]} />
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c1">dots: 1 − 1/n for n = 1, …, 30 (the rest continue towards 1; labels 1 to 4 are n)</Key>
        <Key c="lib-c3" box>
          band (1 − ε, 1]; the first dot inside is outlined
        </Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function AbsPanel({ x, y, opposite }: { x: number; y: number; opposite: boolean }) {
  const f = absFacts(x, y)
  return (
    <ChartFrame
      label={
        opposite
          ? `Number line from −3.5 to 4.5 with x = ${M(x)}, y = ${y} and x + y = ${f.sum}. Brackets show |x| = ${f.ax}, |y| = ${f.ay} and |x − y| = ${f.dist}. The two steps from 0, 2 to the left then 3 to the right, end at ${f.sum}.`
          : `Number line from −3.5 to 4.5 with x = ${x}, y = ${y} and x + y = ${f.sum}. Two steps from 0 of lengths ${x} and ${y} both point right and end at ${f.sum}.`
      }
      height={() => (opposite ? 250 : 170)}
    >
      {(W) => {
        const L = 20
        const R = W - 20
        const sx = (v: number) => L + ((v + 3.5) / 8) * (R - L)
        const y0 = opposite ? 100 : 36
        const ticks = Array.from({ length: 9 }, (_, i) => -3 + i - 0.5 + 0.5)
        const bracket = (a: number, b: number, yy: number, label: string, c: string | undefined) => (
          <g>
            <path d={`M${sx(a)},${yy + 5} V${yy} H${sx(b)} V${yy + 5}`} fill="none" style={{ stroke: c ? `var(--${c})` : INK_MUTED }} strokeWidth={1.75} />
            <HaloText x={(sx(a) + sx(b)) / 2} y={yy - 5} anchor="middle" size={12} series={c as 'lib-c1' | undefined}>
              {label}
            </HaloText>
          </g>
        )
        const ay = y0 + 28
        const by = ay + 22
        return (
          <g>
            {opposite ? (
              <g>
                {bracket(0, x, y0 - 22, `|x| = ${f.ax}`, 'lib-c1')}
                {bracket(0, y, y0 - 22, `|y| = ${f.ay}`, 'lib-c2')}
                {bracket(x, y, y0 - 52, `|x − y| = ${f.dist}`, undefined)}
              </g>
            ) : null}
            <HAxis sx={sx} y={y0} from={-3.5} to={4.5} ticks={ticks} labelled={ticks} />
            <circle cx={sx(0)} cy={y0} r={4} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={1.5} />
            <PxArrow x1={sx(0)} y1={ay} x2={sx(x)} y2={ay} c="lib-c1" width={2.5} />
            <PxArrow x1={sx(x)} y1={by} x2={sx(x + y)} y2={by} c="lib-c2" width={2.5} />
            <line x1={sx(x)} y1={ay} x2={sx(x)} y2={by} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="2 3" />
            <circle cx={sx(x)} cy={y0} r={5.5} style={{ fill: 'var(--lib-c1)' }} />
            <circle cx={sx(y)} cy={y0} r={5.5} style={{ fill: 'var(--lib-c2)' }} />
            <circle cx={sx(x + y)} cy={y0} r={5.5} style={{ fill: 'var(--lib-c3)' }} />
            <HaloText x={sx(0) + (opposite ? 6 : -6)} y={ay - 5} anchor={opposite ? 'start' : 'end'} size={11} series="lib-c1">
              {opposite ? `step ${M(x)}` : `step ${x}`}
            </HaloText>
            <HaloText x={sx(x + y) + 8} y={by + 4} anchor="start" size={11} series="lib-c2" bold={false}>
              {opposite ? `step ${y}` : `step ${y}`}
            </HaloText>
            <HaloText x={sx(x + y)} y={by + 22} anchor="middle" size={12} series="lib-c3" bold>
              x + y = {f.sum}
            </HaloText>
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F33Fig() {
  const a = absFacts(-2, 3)
  const b = absFacts(1.5, 2)
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="Absolute value as distance: the triangle inequality and its reverse on the number line."
      note="Brackets measure distances from 0 (|x|, |y|) and between points (|x − y|). Adding x and y means taking two steps from 0; when the steps point in opposite directions they partly cancel, so |x + y| is smaller than |x| + |y|; when they point the same way, equality holds. The reverse inequality says the sizes |x| and |y| differ by at most the distance between x and y."
    >
      <div className="space-y-6">
        <Panel title="(a) opposite signs: x = −2, y = 3">
          <AbsPanel x={-2} y={3} opposite />
          <Lines>
            <p>
              |x + y| = {a.absSum} &lt; |x| + |y| = {a.sumAbs}: the steps partly cancel
            </p>
            <p>
              ||x| − |y|| = |2 − 3| = {a.rev} ≤ |x − y| = {a.dist}
            </p>
          </Lines>
        </Panel>
        <Panel title="(b) same sign: x = 1.5, y = 2">
          <AbsPanel x={1.5} y={2} opposite={false} />
          <Lines>
            <p>
              |x + y| = {b.absSum} = |x| + |y| = {b.sumAbs}: same sign, no cancellation
            </p>
          </Lines>
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c1">x and its step from 0</Key>
        <Key c="lib-c2">y and its step (starting at the tip of the first)</Key>
        <Key c="lib-c3">x + y, where the two steps end</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

const F34_AX = (W: number) => {
  const L = 22
  const R = W - 22
  return { L, R, sx: (v: number) => L + ((v + 0.1) / 2.2) * (R - L) }
}
const F34_TICKS = Array.from({ length: 23 }, (_, i) => Number((-0.1 + i * 0.1).toFixed(1)))
const F34_LABELS = [0, 0.5, 1, 1.5, 2]

function OpenRow() {
  return (
    <ChartFrame label="Number line from −0.1 to 2.1. U = (0, 1) is a thick bar with open circles at 0 and 1. At the points 0.1, 0.5, 0.9 and 0.97 the intervals of radius 0.1, 0.5, 0.1 and 0.03 stay inside U." height={() => 190}>
      {(W) => {
        const { sx } = F34_AX(W)
        const yb = 150
        return (
          <g>
            <HAxis sx={sx} y={yb + 14} from={-0.1} to={2.1} ticks={F34_TICKS} labelled={F34_LABELS} fmtLabel={(v) => String(v)} />
            <line x1={sx(0)} y1={yb} x2={sx(1)} y2={yb} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={7} />
            <circle cx={sx(0)} cy={yb} r={5.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
            <circle cx={sx(1)} cy={yb} r={5.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
            <HaloText x={sx(2.0)} y={yb + 4} anchor="end" series="lib-c1" bold>
              U = (0, 1)
            </HaloText>
            {F34_POINTS.map((p, i) => {
              const e = roomIn01(p)
              const yy = yb - 20 - i * 30
              const lx = sx(p + e) + 5
              return (
                <g key={p}>
                  <rect x={sx(p - e)} y={yy - 7} width={sx(p + e) - sx(p - e)} height={14} style={{ fill: 'var(--lib-c3)' }} opacity={0.35} />
                  <circle cx={sx(p)} cy={yy} r={3.5} style={{ fill: INK }} />
                  <HaloText x={lx} y={yy + 4} size={11}>
                    x = {p}, ε = {e}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )
      }}
    </ChartFrame>
  )
}

function ClosedRow() {
  return (
    <ChartFrame label="Number line from −0.1 to 2.1. [0, 1] is a thick bar with filled circles at 0 and 1. Around x = 1 the interval (0.9, 1.1) sticks out to the right: the point 1.05 is not in [0, 1], so no ε works at 1." height={() => 150}>
      {(W) => {
        const { sx } = F34_AX(W)
        const yb = 106
        const hid = 'f34hatch'
        return (
          <g>
            <defs>
              <pattern id={hid} patternUnits="userSpaceOnUse" width={6} height={6} patternTransform="rotate(45)">
                <line x1={0} y1={0} x2={0} y2={6} style={{ stroke: RED }} strokeWidth={2} />
              </pattern>
            </defs>
            <HAxis sx={sx} y={yb + 14} from={-0.1} to={2.1} ticks={F34_TICKS} labelled={F34_LABELS} fmtLabel={(v) => String(v)} />
            <rect x={sx(0.9)} y={yb - 32} width={sx(1.1) - sx(0.9)} height={20} style={{ fill: 'var(--lib-c3)' }} opacity={0.35} />
            <rect x={sx(1)} y={yb - 32} width={sx(1.1) - sx(1)} height={20} fill={`url(#${hid})`} />
            <line x1={sx(1.05)} y1={yb - 36} x2={sx(1.05)} y2={yb - 8} style={{ stroke: RED }} strokeWidth={1.5} />
            <line x1={sx(0)} y1={yb} x2={sx(1)} y2={yb} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={7} />
            <circle cx={sx(0)} cy={yb} r={5.5} style={{ fill: 'var(--lib-c2)' }} />
            <circle cx={sx(1)} cy={yb} r={5.5} style={{ fill: 'var(--lib-c2)' }} />
            <HaloText x={sx(0.5)} y={yb - 14} anchor="middle" series="lib-c2" bold>
              [0, 1]
            </HaloText>
            <HaloText x={W - 6} y={26} anchor="end" size={12}>
              1.05 is not in [0, 1]:
            </HaloText>
            <HaloText x={W - 6} y={42} anchor="end" size={12}>
              no ε works at 1
            </HaloText>
            <line x1={sx(1.05)} y1={48} x2={sx(1.05)} y2={yb - 38} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="1 3" />
          </g>
        )
      }}
    </ChartFrame>
  )
}

function IntersectionRow() {
  return (
    <ChartFrame label="Number line from −0.1 to 2.1. Five open intervals U_n = (0, 1 + 1/n) for n = 1 to 5 end at 2, 1.5, 1.3333, 1.25 and 1.2. Their intersection is (0, 1], drawn with an open circle at 0 and a filled circle at 1." height={() => 190}>
      {(W) => {
        const { sx } = F34_AX(W)
        return (
          <g>
            <line x1={sx(1)} y1={10} x2={sx(1)} y2={146} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="2 3" />
            {F34_U.map((u, i) => {
              const yy = 22 + i * 21
              return (
                <g key={u.n}>
                  <HaloText x={sx(0.02)} y={yy - 3} size={11}>
                    U_{u.n} = (0, 1 + 1/{u.n})
                  </HaloText>
                  <line x1={sx(0)} y1={yy + 3} x2={sx(u.hi)} y2={yy + 3} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={4} />
                </g>
              )
            })}
            <line x1={sx(0)} y1={136} x2={sx(1)} y2={136} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={6} />
            <circle cx={sx(0)} cy={136} r={5.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c3)' }} strokeWidth={2.25} />
            <circle cx={sx(1)} cy={136} r={5.5} style={{ fill: 'var(--lib-c3)' }} />
            <HaloText x={sx(1) + 10} y={140} size={12} series="lib-c3" bold>
              intersection = (0, 1]
            </HaloText>
            <HAxis sx={sx} y={160} from={-0.1} to={2.1} ticks={F34_TICKS} labelled={F34_LABELS} fmtLabel={(v) => String(v)} />
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F34Fig() {
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="Open versus not open: every point of (0, 1) has room, the endpoint of [0, 1] has none, and infinitely many open sets can intersect in a set that is not open."
      note="Row 1: each point of (0, 1) gets its own amount of room, smaller near the ends but always positive. Row 2: at the endpoint 1 of [0, 1], every interval around 1 sticks out to the right. Row 3: each U_n is open, but the room available at x = 1 is only 1/n, which shrinks to nothing; the intersection (0, 1] is not open."
    >
      <div className="space-y-6">
        <Panel title="Row 1: U = (0, 1), room ε = min(x, 1 − x) at each point">
          <OpenRow />
        </Panel>
        <Panel title="Row 2: [0, 1] at x = 1, sample ε = 0.1">
          <ClosedRow />
        </Panel>
        <Panel title="Row 3: U_n = (0, 1 + 1/n) for n = 1, …, 5">
          <IntersectionRow />
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c3" box>
          the interval (x − ε, x + ε) around a point
        </Key>
        <li>Red hatching: the part of that interval outside [0, 1].</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function DensityLine({ r, x, y, s, label }: { r: ReturnType<typeof density> & { status: 'ok' }; x: Real; y: Real; s: number | null; label: string }) {
  const hasRef = r.reflected !== null
  return (
    <ChartFrame label={label} height={() => (hasRef ? 250 : 190)}>
      {(W) => {
        const L = 24
        const R = W - 24
        const [a, b] = r.window
        const sx = (v: number) => L + ((v - a) / (b - a)) * (R - L)
        const y0 = 110
        const rt = r.rVal
        return (
          <g>
            <rect x={sx(x.v)} y={y0 - 14} width={sx(y.v) - sx(x.v)} height={28} style={{ fill: 'var(--lib-c2)' }} opacity={0.14} />
            <line x1={L} y1={y0} x2={R} y2={y0} style={{ stroke: INK_MUTED }} strokeWidth={1.5} />
            {r.ticks.map((t, i) => (
              <line key={i} x1={sx(t)} y1={y0 - 7} x2={sx(t)} y2={y0 + 7} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
            ))}
            {[x.v, y.v].map((v, i) => (
              <g key={i}>
                <line x1={sx(v)} y1={y0 - 20} x2={sx(v)} y2={y0 + 20} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3.5} />
                <HaloText x={sx(v)} y={y0 + 44} anchor="middle" size={12} series="lib-c2" bold>
                  {i === 0 ? 'x' : 'y'} = {M(v.toFixed(5))}
                </HaloText>
              </g>
            ))}
            <circle cx={sx(rt)} cy={y0} r={7} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <line x1={sx(rt)} y1={y0 - 9} x2={sx(rt)} y2={60} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1} />
            <HaloText x={Math.min(Math.max(sx(rt), 46), W - 46)} y={54} anchor="middle" size={12} series="lib-c1" bold>
              {r.case === 1 ? 'r = 0' : `r = ${M(fracText(r.r))}`}
            </HaloText>
            {s !== null ? (
              <g>
                <circle cx={sx(s)} cy={y0} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <line x1={sx(s)} y1={y0 - 8} x2={sx(s)} y2={24} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1} />
                <HaloText x={Math.min(Math.max(sx(s), 60), W - 60)} y={20} anchor="middle" size={12} series="lib-c3" bold>
                  s = r′ + √2
                </HaloText>
              </g>
            ) : null}
            {hasRef && r.reflected ? (
              <g>
                <HaloText x={L} y={176} size={11}>
                  reflected interval (−y, −x) = ({M(r.reflected[0].toFixed(5))}, {M(r.reflected[1].toFixed(5))}) with its grid
                </HaloText>
                <line x1={L} y1={206} x2={R} y2={206} style={{ stroke: INK_MUTED }} strokeWidth={1} />
                {(() => {
                  const ra = -b
                  const rb = -a
                  const rsx = (v: number) => L + ((v - ra) / (rb - ra)) * (R - L)
                  return (
                    <g>
                      <rect x={rsx(r.reflected![0])} y={198} width={rsx(r.reflected![1]) - rsx(r.reflected![0])} height={16} style={{ fill: 'var(--lib-c2)' }} opacity={0.14} />
                      {r.ticks.map((t, i) => (
                        <line key={i} x1={rsx(-t)} y1={200} x2={rsx(-t)} y2={212} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
                      ))}
                      <circle cx={rsx(-rt)} cy={206} r={5} style={{ fill: 'var(--lib-c1)' }} />
                      <HaloText x={Math.min(Math.max(rsx(-rt), 40), W - 40)} y={236} anchor="middle" size={11} series="lib-c1">
                        m/n = {M(fracText({ n: -r.r.n, d: r.r.d }))}
                      </HaloText>
                    </g>
                  )
                })()}
              </g>
            ) : null}
          </g>
        )
      }}
    </ChartFrame>
  )
}

function Check({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <span aria-hidden="true" className="font-semibold" style={{ color: ok ? 'var(--lib-c1)' : RED }}>
        {ok ? '✓' : '✗'}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {children} <span className="text-xs text-ink-muted">({ok ? 'true' : 'internal error'})</span>
      </span>
    </li>
  )
}

export function I31Fig() {
  const [x, setX] = useState<Real>(PRESETS[0].x)
  const [y, setY] = useState<Real>(PRESETS[0].y)
  const [irr, setIrr] = useState(false)
  const r = useMemo(() => density(x, y), [x, y])
  const sh = useMemo(() => (irr ? irrationalShift(x, y) : null), [irr, x, y])
  const reset = () => {
    setX(PRESETS[0].x)
    setY(PRESETS[0].y)
    setIrr(false)
  }
  const ok = r.status === 'ok' ? r : null
  const caseName = ok ? (ok.case === 3 ? 'Case 3 (reflected)' : `Case ${ok.case}`) : ''
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="The density machine: watch the proof of Theorem 3.3 find a fraction between any two numbers you choose."
      note="Choose two numbers. The machine picks n so that the grid spacing 1/n is smaller than the gap, then takes the first grid point m/n beyond x; the proof chain shows why it lands inside. Narrow the gap and watch n grow. The toggle shifts by √2 to produce an irrational in the same gap."
    >
      <ControlGrid max={2}>
        <SliderField label="x" value={x.v} min={-5} max={5} step={0.001} onChange={(v) => setX(decReal(v))} format={(v) => M(v.toFixed(8))} />
        <SliderField label="y" value={y.v} min={-5} max={5} step={0.001} onChange={(v) => setY(decReal(v))} format={(v) => M(v.toFixed(8))} />
      </ControlGrid>
      <div role="group" aria-label="Presets" className="mt-4 flex flex-wrap items-center gap-2">
        {PRESETS.map((p) => (
          <ActionButton
            key={p.id}
            onClick={() => {
              setX(p.x)
              setY(p.y)
            }}
          >
            {p.label}
          </ActionButton>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle
          label="irrational too"
          value={irr ? 'on' : 'off'}
          onChange={(v) => setIrr(v === 'on')}
          options={[
            { value: 'off', label: 'irrational too: off' },
            { value: 'on', label: 'irrational too: on' },
          ]}
        />
        <ResetButton onClick={reset} />
      </div>
      {!ok ? (
        <p role="status" className="mt-5 text-sm font-semibold" style={{ color: RED }}>
          Choose x &lt; y
        </p>
      ) : (
        <div className="mt-5">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="rounded-sm px-2 py-0.5 text-sm font-semibold text-ink" style={{ border: `1px solid ${LINE}` }}>
              {caseName}
            </span>
            {ok.thinned ? <span className="text-xs text-ink-muted">grid thinned for display</span> : null}
          </div>
          {ok.tiny ? (
            <p role="status" className="my-3 text-sm font-semibold" style={{ color: RED }}>
              Gap too small to draw reliably: n would exceed 1 000 000
            </p>
          ) : (
            <DensityLine
              r={ok}
              x={x}
              y={y}
              s={sh && sh.inside ? sh.sVal : null}
              label={`Number line window around the interval (x, y) = (${M(x.v.toFixed(5))}, ${M(y.v.toFixed(5))}). ${ok.case === 1 ? '0 lies between x and y, so r = 0.' : `Grid ticks of spacing 1/${ok.n}; the grid point m/n = ${M(fracText(ok.r))} lies inside the interval.`}${sh ? ' The irrational number s = r′ + √2 is marked too.' : ''}`}
            />
          )}
          <Lines>
            <p>Case: {ok.case}</p>
            <p>Gap y − x = {sig(ok.gap, 8)}</p>
            {ok.case === 1 ? (
              <p className="font-semibold">0 lies between x and y, so r = 0</p>
            ) : (
              <>
                <p>
                  n = {ok.n} (least with n(y − x) &gt; 1), n(y − x) = {f6(ok.nGap ?? 0)}
                </p>
                <p>
                  {ok.case === 3 ? 'reflected: ' : ''}nx = {f6(ok.nx ?? 0)}
                </p>
                <p>m = {ok.m}</p>
              </>
            )}
            <p className="font-semibold">
              r = {ok.case === 1 ? '0' : `m/n = ${M(fracText(ok.r))}`} = {f8(ok.rVal)}
            </p>
            {sh ? (
              <>
                <p>
                  r′ = {M(fracText(sh.inner.r))} (the machine on x − √2 = {f6(sh.xs.v)}, y − √2 = {f6(sh.ys.v)})
                </p>
                <p>
                  s = r′ + √2 = {f8(sh.sVal)}
                </p>
                <p>s is irrational (rational + irrational, Lemma 3.9)</p>
              </>
            ) : null}
          </Lines>
          {ok.case !== 1 ? (
            <div className="mt-4">
              <p className="label-mono mb-2 text-ink-muted">Proof chain{ok.case === 3 ? ' (on the reflected interval (−y, −x))' : ''}</p>
              <ul className="space-y-1 text-sm text-ink" aria-label="Proof chain">
                {ok.chain.map((c) => (
                  <Check key={c.label} ok={c.ok}>
                    {c.label}: {f6(c.lhs)} {c.rel} {f6(c.rhs)}
                  </Check>
                ))}
                <Check ok={ok.inside}>
                  x &lt; r &lt; y: {f6(x.v)} &lt; {f6(ok.rVal)} &lt; {f6(y.v)}
                </Check>
              </ul>
              {ok.internalError ? <p className="mt-2 text-sm font-semibold" style={{ color: RED }}>internal error</p> : null}
            </div>
          ) : null}
        </div>
      )}
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

export function I32Fig() {
  const [D, setD] = useState<Digits>(() => cloneDigits(WORKED))
  const [rule, setRule] = useState<Rule>('course')
  const [copyRow, setCopyRow] = useState('1')
  const [note, setNote] = useState<string | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  const diag = useMemo(() => diagDigits(D), [D])
  const y = useMemo(() => yDigits(D, rule), [D, rule])
  const cs = useMemo(() => chips(D, rule), [D, rule])
  const range = rangeText(y)
  const setDigit = (r: number, c: number, v: number) => {
    const n = cloneDigits(D)
    n[r][c] = v
    setD(n)
    setNote(null)
  }
  const focusCell = (r: number, c: number) => grid.current?.querySelector<HTMLInputElement>(`input[data-r="${r}"][data-c="${c}"]`)?.focus()
  const onKey = (e: KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }
    const m = d[e.key]
    if (!m) return
    e.preventDefault()
    const nr = Math.min(ROWS - 1, Math.max(0, r + m[0]))
    const nc = Math.min(COLS - 1, Math.max(0, c + m[1]))
    focusCell(nr, nc)
  }
  const preset = (P: Digits) => {
    setD(cloneDigits(P))
    setNote(null)
  }
  const reset = () => {
    setD(cloneDigits(WORKED))
    setRule('course')
    setCopyRow('1')
    setNote(null)
  }
  const copy = () => {
    const k = Number(copyRow)
    setD(copyYIntoRow(D, y, k - 1))
    setNote(`Row ${k} now starts with the old y; its diagonal digit changed, so y changed too.`)
  }
  const bug = rule === 'course' && cs.some((c) => !c.differs)
  const yTxt = `0.${digitsText(y)}...`
  return (
    <Fig
      id="i3-2"
      number="3.6"
      kind="Interactive"
      title="Cantor's diagonal machine: edit a list of decimals and watch the new number y escape every row."
      note="Each row is the start of a number's decimal expansion. The machine reads the outlined diagonal and builds y by writing 1 where the diagonal digit is not 1 and 2 where it is 1, so y disagrees with row n in place n. Copying y into a row only moves y. Switch to the student's rule to see how trailing 0s and 9s can break the argument."
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Toggle
          label="Rule"
          value={rule}
          onChange={(v) => setRule(v === 'student' ? 'student' : 'course')}
          options={[
            { value: 'course', label: 'course rule (1 and 2)' },
            { value: 'student', label: 'student rule (add 1)' },
          ]}
        />
      </div>
      <div ref={grid}>
        <DiagGrid
          ariaLabel="Six decimals, each shown to eight digits; the diagonal digits are outlined and the number y built from them is shown under the grid"
          rows={ROWS}
          cols={COLS}
          cell={27}
          labelW={40}
          prefixW={16}
          rowPrefix="0."
          rowLabel={(r) => `x(${r + 1})`}
          colHeader={(c) => String(c + 1)}
          renderCell={(r, c) => (
            <input
              data-r={r}
              data-c={c}
              inputMode="numeric"
              maxLength={1}
              aria-label={`x(${r + 1}) digit ${c + 1}`}
              value={String(D[r][c])}
              onFocus={(e) => e.currentTarget.select()}
              onKeyDown={(e) => onKey(e, r, c)}
              onChange={(e) => {
                const ch = e.target.value.slice(-1)
                if (/^[0-9]$/.test(ch)) {
                  setDigit(r, c, Number(ch))
                  if (c < COLS - 1 && ch !== '') focusCell(r, c + 1)
                }
              }}
              className="h-full w-full rounded-[1px] bg-transparent text-center font-mono text-base text-ink outline-none focus-visible:outline-2 focus-visible:outline-focus"
            />
          )}
          rowSuffix={(r) => {
            const c = cs[r]
            return (
              <span className="block text-xs leading-snug">
                <span className="inline-block rounded-sm px-1.5 py-0.5" style={{ border: `1px solid ${c.differs ? 'var(--lib-c3)' : RED}` }}>
                  differs from y at digit {r + 1}: {c.d} vs {c.e}
                </span>
                {rowAllZero(D[r]) ? <span className="ml-1 text-ink-muted">only the first 8 digits are shown</span> : null}
              </span>
            )
          }}
          resultLabel="y ="
          resultCols={ROWS}
          resultCell={(c) => (c < ROWS ? y[c] : '…')}
          arrowLabel=""
          resultTint
        />
      </div>
      <div role="group" aria-label="Presets and copy" className="mt-4 flex flex-wrap items-end gap-2">
        <ActionButton onClick={() => preset(WORKED)}>Worked example 3.9</ActionButton>
        <ActionButton onClick={() => preset(ALL_ONES)}>All ones</ActionButton>
        <ActionButton onClick={() => preset(EX316)}>Exercise 3.16</ActionButton>
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="w-40">
          <SelectField label="Copy y into row" value={copyRow} onChange={setCopyRow} options={[1, 2, 3, 4, 5, 6].map((k) => ({ value: String(k), label: String(k) }))} />
        </div>
        <ActionButton onClick={copy}>Copy</ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>Diagonal: {diag.join(', ')}</p>
        <p className="font-semibold">y = {yTxt}</p>
        {cs.map((c) => (
          <p key={c.row} className="text-ink-muted">
            row {c.row + 1} differs from y at digit {c.row + 1} ({c.d} vs {c.e})
          </p>
        ))}
        <p>{rule === 'course' ? `E_6 = ${range.lo} < y ≤ ${range.hi}` : `E_6 = ${range.lo} ≤ y ≤ ${range.hi} (weak bounds: a trailing 9 or 0 may change the digits)`}</p>
        {rule === 'course' ? <p>y uses only 1s and 2s, so this is y&apos;s only decimal representation: y is not in the list.</p> : null}
        {bug ? <p className="font-semibold" style={{ color: RED }}>internal error</p> : null}
        {rule === 'student' && hasZeroOrNine(y) ? (
          <p className="font-semibold">y contains a 0 or 9: it may have two decimal representations, so different digits need not mean different numbers (Exercise 3.16).</p>
        ) : null}
        {rule === 'student' && isEx316Case(D, y) ? <p className="font-semibold">y = 0.100000... = 1/10, which equals x(1) = 0.0999... as a number.</p> : null}
        {note ? <p className="text-ink-muted">{note}</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'f3-4':
      return <F34Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
