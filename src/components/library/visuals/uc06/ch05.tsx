import { useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { LogRealSliderField } from '@/components/library/visuals/uc03/shared'
import { Fig, HAxis, HaloText, INK, INK_MUTED, Key, LINE, LegendList, Lines, Panel, SelectField } from './shared'
import { BandBox, Dots, HLine, PolyLine, VLine, XYPlot } from './seqplot'
import {
  LIMITS51,
  SEQ51,
  SERIES52,
  bisection,
  f4,
  harmonicDiag,
  infP,
  mWin,
  raisePlot,
  sci,
  seriesData,
  sig6,
  subClass,
  supP,
  tailInf,
  tailSup,
  term51,
  xP,
  xTri,
  type Seq51,
  type Series52,
} from './math-ch05'

const M = (s: string | number): string => String(s).replace('-', '−')
const ints = (a: number, b: number): number[] => Array.from({ length: b - a + 1 }, (_, i) => a + i)

/* ───────────────────────── f5-1 ───────────────────────── */

export function F51Fig() {
  const N = 30
  const ns = ints(1, N)
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="For x_n = (-1)^n (1 + 1/n) the tail suprema step down to 1 and the tail infima step up to -1, while the terms keep jumping."
      note="Each dot is a term x_n. The upper staircase is the supremum of all terms from position n on, the lower staircase the infimum. Moving right can only remove terms from the tail, so the upper staircase never rises and the lower one never falls; they level off at the limit superior 1 and the limit inferior −1."
    >
      <XYPlot
        label="Plot of x_n = (−1)^n (1 + 1/n) for n = 1 to 30: odd terms −2, −1.33, −1.2, … rise towards −1 and even terms 1.5, 1.25, 1.167, … fall towards 1. An upper staircase a_n (1.5, 1.5, 1.25, 1.25, 1.167, …) steps down to 1; a lower staircase b_n (−2, −1.33, −1.33, −1.2, −1.2, …) steps up to −1. Dashed lines mark limsup = 1 and liminf = −1."
        x={[0, 31]}
        y={[-2.2, 1.7]}
        xTicks={[0, 5, 10, 15, 20, 25, 30]}
        yTicks={[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5]}
        xLabel="n"
        right={80}
        height={(w) => Math.min(430, Math.max(320, w * 0.8))}
      >
        {(c) => (
          <g>
            <HLine c={c} py={c.sy(1)} col="lib-c1" width={1.25} dashed />
            <HLine c={c} py={c.sy(-1)} col="lib-c2" width={1.25} dashed />
            <g clipPath={c.clip}>
              <PolyLine
                pts={ns.flatMap((n) => [[c.sx(n - 0.5), c.sy(supP(n))] as [number, number], [c.sx(n + 0.5), c.sy(supP(n))] as [number, number]])}
                c="lib-c1"
                width={2.25}
              />
              <PolyLine
                pts={ns.flatMap((n) => [[c.sx(n - 0.5), c.sy(infP(n))] as [number, number], [c.sx(n + 0.5), c.sy(infP(n))] as [number, number]])}
                c="lib-c2"
                width={2.25}
              />
              <Dots pts={ns.map((n) => [c.sx(n), c.sy(xP(n))])} c="lib-ink" r={3.4} />
            </g>
            <path d={`M${c.sx(5) - 4},${c.sy(-1.9)} v6 H${c.sx(30.4)} v-6`} fill="none" style={{ stroke: INK }} strokeWidth={1.5} />
            <HaloText x={c.sx(5)} y={c.sy(-1.9) + 22} size={12}>
              tail {'{'}x_k : k ≥ 5{'}'}
            </HaloText>
            <HaloText x={c.R + 6} y={c.sy(1) + 4} series="lib-c1">
              limsup = 1
            </HaloText>
            <HaloText x={c.R + 6} y={c.sy(-1) + 4} series="lib-c2">
              liminf = −1
            </HaloText>
            <HaloText x={c.sx(7)} y={c.sy(1.52)} series="lib-c1" bold>
              a_n = sup of the tail
            </HaloText>
            <HaloText x={c.sx(7)} y={c.sy(1.52) + 16} series="lib-c1">
              ↓ a_n only decreases
            </HaloText>
            <HaloText x={c.sx(7)} y={c.sy(-1.42)} series="lib-c2" bold>
              b_n = inf of the tail
            </HaloText>
            <HaloText x={c.sx(7)} y={c.sy(-1.42) + 16} series="lib-c2">
              ↑ b_n only increases
            </HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-ink">terms x_n (x_1 = −2, x_2 = 1.5, x_3 = −1.3333, x_4 = 1.25)</Key>
        <Key c="lib-c1">upper staircase a_n; a_1 = a_2 = 1.5, a_3 = a_4 = 1.25, a_5 = a_6 = 1.1667</Key>
        <Key c="lib-c2">lower staircase b_n; b_1 = −2, b_2 = b_3 = −1.3333, b_4 = b_5 = −1.2</Key>
      </LegendList>
      <Lines>
        <p>Bracket at n = 5: a_5 = x_6 = 1.1667, b_5 = x_5 = −1.2</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const I51_DEFAULT = { seq: 'A' as Seq51, n: 1, N: 40 }

function attainedText(at: number | null): string {
  return at === null ? '(not attained)' : `(attained at k = ${at})`
}

export function I51Fig() {
  const [seq, setSeq] = useState<Seq51>(I51_DEFAULT.seq)
  const [n, setNState] = useState(I51_DEFAULT.n)
  const [Np, setNp] = useState(I51_DEFAULT.N)
  const reset = () => {
    setSeq(I51_DEFAULT.seq)
    setNState(I51_DEFAULT.n)
    setNp(I51_DEFAULT.N)
  }
  const setN = (v: number) => {
    setNState(v)
    setNp((p) => raisePlot(p, v))
  }
  const setPlot = (v: number) => setNp(raisePlot(v, n))
  const ks = ints(1, Np)
  const terms = useMemo(() => ks.map((k) => term51(seq, k)), [seq, Np]) // eslint-disable-line react-hooks/exhaustive-deps
  const a = tailSup(seq, n)
  const b = tailInf(seq, n)
  const lim = LIMITS51[seq]
  const sups = useMemo(() => ks.map((j) => tailSup(seq, j).value), [seq, Np]) // eslint-disable-line react-hooks/exhaustive-deps
  const infs = useMemo(() => ks.map((j) => tailInf(seq, j).value), [seq, Np]) // eslint-disable-line react-hooks/exhaustive-deps
  const [y0, y1] = useMemo(() => {
    const lo = Math.min(...terms, ...infs)
    const hi = Math.max(...terms, ...sups)
    const pad = (hi - lo) * 0.12 || 0.5
    return [lo - pad, hi + pad] as [number, number]
  }, [terms, sups, infs])
  const converges = lim.limsup === lim.liminf
  const xT = niceTicks(0, Np + 1, 6).filter((t) => Number.isInteger(t))
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="Slide the starting position n and watch the supremum and infimum of the tail {x_k : k ≥ n}."
      note="The bright dots form the tail of the sequence from position n on; the two lines are its supremum and infimum. Increasing n removes terms from the tail, so the top line can only come down and the bottom line can only go up; their limits are the limit superior and limit inferior. A dashed line means no term reaches that value."
    >
      <ControlGrid max={2}>
        <SelectField label="Sequence" value={seq} onChange={(v) => setSeq(v as Seq51)} options={SEQ51.map((s) => ({ value: s.id, label: `(${s.id}) ${s.label}` }))} />
        <SliderField label="Start position n" value={n} min={1} max={60} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Terms plotted N_plot" value={Np} min={10} max={200} step={10} onChange={setPlot} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Plot of ${SEQ51.find((s) => s.id === seq)?.label} for k = 1 to ${Np}. Terms from k = ${n} on form the tail. The supremum of the tail is ${f4(a.value)} ${attainedText(a.at)} and the infimum is ${f4(b.value)} ${attainedText(b.at)}.`}
          x={[0, Np + 1]}
          y={[y0, y1]}
          xTicks={xT}
          yTicks={niceTicks(y0, y1, 5)}
          xLabel="k"
          right={92}
          height={(w) => Math.min(400, Math.max(280, w * 0.66))}
        >
          {(c) => {
            const ya = c.sy(a.value)
            const yb = c.sy(b.value)
            const yaLabel = Math.max(c.T + 12, Math.min(ya, yb - 32))
            return (
              <g>
                <g clipPath={c.clip}>
                  <VLine c={c} px={c.sx(n - 0.5)} col="muted" width={0.75} dashed />
                  <line x1={c.sx(n)} y1={ya} x2={c.sx(Np)} y2={ya} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} strokeDasharray={a.at === null ? '6 4' : undefined} />
                  <line x1={c.sx(n)} y1={yb} x2={c.sx(Np)} y2={yb} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2} strokeDasharray={b.at === null ? '6 4' : undefined} />
                  <Dots pts={ks.map((k, i) => [c.sx(k), c.sy(terms[i])])} c={(i) => (i + 1 < n ? 'muted' : 'lib-ink')} r={Np > 100 ? 2.4 : 3.4} />
                  {a.at !== null && a.at <= Np ? <circle cx={c.sx(a.at)} cy={c.sy(term51(seq, a.at))} r={8} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} /> : null}
                  {b.at !== null && b.at <= Np ? <circle cx={c.sx(b.at)} cy={c.sy(term51(seq, b.at))} r={8} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} /> : null}
                </g>
                <HaloText x={c.R + 6} y={yaLabel + 4} series="lib-c1">
                  sup of tail
                </HaloText>
                {a.at === null ? (
                  <HaloText x={c.R + 6} y={yaLabel + 18} size={11} series="lib-c1">
                    not attained
                  </HaloText>
                ) : null}
                <HaloText x={c.R + 6} y={yb + 4} series="lib-c2">
                  inf of tail
                </HaloText>
                {b.at === null ? (
                  <HaloText x={c.R + 6} y={yb + 18} size={11} series="lib-c2">
                    not attained
                  </HaloText>
                ) : null}
              </g>
            )
          }}
        </XYPlot>
      </div>
      <Panel title="Inset: the tail suprema a_j and infima b_j, with their limits">
        <XYPlot
          label={`Inset plot of a_j (decreasing) and b_j (increasing) for j = 1 to ${Np}; a marker at j = ${n}. Dashed lines at limsup = ${lim.limsup} and liminf = ${lim.liminf}.`}
          x={[0, Np + 1]}
          y={[y0, y1]}
          xTicks={xT}
          yTicks={niceTicks(y0, y1, 4)}
          xLabel="j"
          right={92}
          height={(w) => Math.min(260, Math.max(190, w * 0.4))}
        >
          {(c) => (
            <g>
              <g clipPath={c.clip}>
                <VLine c={c} px={c.sx(n)} col="muted" width={1} dashed />
                <HLine c={c} py={c.sy(lim.limsup)} col="lib-c3" width={1.5} dashed />
                <HLine c={c} py={c.sy(lim.liminf)} col="lib-c4" width={1.5} dashed />
                <PolyLine pts={ks.map((j, i) => [c.sx(j), c.sy(sups[i])])} c="lib-c1" width={2} />
                <PolyLine pts={ks.map((j, i) => [c.sx(j), c.sy(infs[i])])} c="lib-c2" width={2} />
                <circle cx={c.sx(n)} cy={c.sy(a.value)} r={5} style={{ fill: 'var(--lib-c1)' }} />
                <circle cx={c.sx(n)} cy={c.sy(b.value)} r={5} style={{ fill: 'var(--lib-c2)' }} />
              </g>
              <HaloText x={c.R + 6} y={Math.min(c.sy(lim.limsup), c.sy(lim.liminf) - 16) + 4} series="lib-c3">
                limsup = {lim.limsup}
              </HaloText>
              <HaloText x={c.R + 6} y={c.sy(lim.liminf) + 4} series="lib-c4">
                liminf = {M(lim.liminf)}
              </HaloText>
            </g>
          )}
        </XYPlot>
      </Panel>
      <LegendList>
        <Key c="lib-ink">tail dots (k ≥ n); earlier dots are faded</Key>
        <Key c="lib-c1">a_n = supremum of the tail; ringed dot = attaining term</Key>
        <Key c="lib-c2">b_n = infimum of the tail; ringed dot = attaining term</Key>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label={`a_${n}`} value={f4(a.value)} sub={attainedText(a.at)} />
        <Stat label={`b_${n}`} value={f4(b.value)} sub={attainedText(b.at)} />
        <Stat label={`width a_${n} − b_${n}`} value={f4(a.value - b.value)} />
      </StatGrid>
      <Lines>
        <p>
          limsup = {M(lim.limsup)}, liminf = {M(lim.liminf)}
        </p>
        <p role="status" className="font-semibold">
          {converges ? 'limsup = liminf: the sequence converges (Theorem 5.7)' : 'limsup ≠ liminf: the sequence diverges'}
        </p>
        {(a.at !== null && a.at > Np) || (b.at !== null && b.at > Np) ? <p className="text-ink-muted">An attaining term lies beyond the plotted window (increase N_plot to see it ringed).</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

export function F52Fig() {
  const N = 40
  const classes: { cls: 1 | 0 | -1; col: 'lib-c1' | 'lib-c3' | 'lib-c2' }[] = [
    { cls: 1, col: 'lib-c1' },
    { cls: 0, col: 'lib-c3' },
    { cls: -1, col: 'lib-c2' },
  ]
  return (
    <Fig
      id="f5-2"
      number="5.3"
      title="The sequence sin(nπ/2) + 1/n splits into three subsequences with limits 1, 0 and -1; the largest is the limsup and the smallest the liminf."
      note="Each colour is one subsequence. The three subsequences approach 1, 0 and −1. The limit superior is the largest of these limits and the limit inferior the smallest; no subsequence can have a limit outside the interval between them."
    >
      <XYPlot
        label="Plot of x_n = sin(nπ/2) + 1/n for n = 1 to 40, split into three joined subsequences: n ≡ 1 mod 4 gives 2, 1.2, … approaching 1; even n gives 0.5, 0.25, … approaching 0; n ≡ 3 mod 4 gives −0.667, −0.857, … approaching −1. In the right margin a number line marks the subsequential limits −1, 0, 1 with a bracket from −1 to 1 labelled [liminf, limsup]."
        x={[0, 41]}
        y={[-1.2, 2.1]}
        xTicks={[0, 5, 10, 15, 20, 25, 30, 35, 40]}
        yTicks={[-1, -0.5, 0, 0.5, 1, 1.5, 2]}
        xLabel="n"
        right={120}
        height={(w) => Math.min(420, Math.max(310, w * 0.78))}
      >
        {(c) => {
          const nx = c.R + 16
          return (
            <g>
              {classes.map(({ cls, col }) => {
                const sel = ints(1, N).filter((n) => subClass(n) === cls)
                const pts = sel.map((n) => [c.sx(n), c.sy(xTri(n))] as [number, number])
                return (
                  <g key={cls}>
                    <HLine c={c} py={c.sy(cls)} col={col} width={1.25} dashed />
                    <PolyLine pts={pts} c={col} width={1} opacity={0.8} />
                    <Dots pts={pts} c={col} r={3.6} />
                  </g>
                )
              })}
              <HaloText x={c.R - 4} y={c.sy(1) - 12} anchor="end" series="lib-c1">
                limsup = 1
              </HaloText>
              <HaloText x={c.R - 4} y={c.sy(0) + 20} anchor="end" series="lib-c3">
                subsequential limit 0
              </HaloText>
              <HaloText x={c.R - 4} y={c.sy(-1) + 20} anchor="end" series="lib-c2">
                liminf = −1
              </HaloText>
              <line x1={nx} y1={c.sy(2.1)} x2={nx} y2={c.sy(-1.2)} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
              {classes.map(({ cls, col }) => (
                <g key={cls}>
                  <circle cx={nx} cy={c.sy(cls)} r={5} style={{ fill: `var(--${col})` }} />
                  <text x={nx + 9} y={c.sy(cls) + 4} className="fill-ink text-[12px]">
                    {M(cls)}
                  </text>
                </g>
              ))}
              <path d={`M${nx + 34},${c.sy(1)} h6 V${c.sy(-1)} h-6`} fill="none" style={{ stroke: INK }} strokeWidth={1.5} />
              <text x={nx + 46} y={c.sy(0.25)} className="fill-ink text-[12px]">
                [liminf,
              </text>
              <text x={nx + 46} y={c.sy(0.25) + 15} className="fill-ink text-[12px]">
                limsup]
              </text>
            </g>
          )
        }}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">n ≡ 1 (mod 4): x_n = 1 + 1/n → 1</Key>
        <Key c="lib-c3">n even: x_n = 1/n → 0</Key>
        <Key c="lib-c2">n ≡ 3 (mod 4): x_n = −1 + 1/n → −1</Key>
      </LegendList>
      <Lines>
        <p>Right margin: the set of subsequential limits is {'{'}−1, 0, 1{'}'}; the vertical bracket spans [liminf, limsup] = [−1, 1].</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

export function F53Fig() {
  const rows = useMemo(() => bisection(6), [])
  const terms40 = useMemo(() => ints(1, 40).map(xP), [])
  const ROW = 66
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="Repeated halving traps a subsequence of x_n = (-1)^n (1 + 1/n) in nested intervals shrinking to -1."
      note="Each row halves the previous interval and keeps a half that still contains infinitely many terms. One term is chosen in each row, always further along the sequence than the previous choice. The intervals shrink to the point −1, so the chosen subsequence converges to −1. This proof is supplementary; the course proves Bolzano–Weierstrass through limsup."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartFrame
        label={`Seven stacked rows, one per interval I_0 to I_6: [−2, 2], [−2, 0], [−2, −1], [−1.5, −1], [−1.25, −1], [−1.125, −1], [−1.0625, −1], with lengths 4, 2, 1, 0.5, 0.25, 0.125, 0.0625. In each row a thick bar is the interval and one chosen term is a dot: n_1 = 1, n_2 = 3, n_3 = 5, n_4 = 7, n_5 = 9, n_6 = 17. A dashed vertical line marks the limit −1 = liminf.`}
        height={() => 34 + rows.length * ROW + 34}
      >
        {(W) => {
          const L = 10
          const R = W - 92
          const sx = (v: number) => L + ((v + 2.1) / 4.2) * (R - L)
          const clampX = (x: number, half: number) => Math.min(R - half, Math.max(L + half, x))
          // A centred caption of ~5.8 px per character is kept inside the whole figure width (not just the plot area), and the optional list of discarded indices is dropped when it would not fit.
          const clampWide = (x: number, text: string) => {
            const half = (text.length * 5.8) / 2 + 4
            return Math.min(W - half, Math.max(half, x))
          }
          const discardedText = (r: (typeof rows)[number]) => {
            if (!r.discarded) return ''
            if (r.discarded.why === 'no terms') return 'not kept: empty'
            if (r.discarded.why !== 'finitely many terms') return W >= 220 ? 'not kept: left half preferred' : 'left half preferred'
            const list = r.discardedN.length > 0 && r.discardedN.length <= 4 && W >= 300 ? ` (n = ${r.discardedN.join(', ')})` : ''
            return `finitely many terms${list}`
          }
          const bottom = 34 + rows.length * ROW - 14
          const labelled = W < 430 ? [-2, -1, 0, 1, 2] : [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2]
          return (
            <g>
              <line x1={sx(-1)} y1={22} x2={sx(-1)} y2={bottom} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.5} strokeDasharray="5 4" />
              <HaloText x={clampX(sx(-1), 70)} y={14} anchor="middle" series="lib-c3" bold>
                limit −1 = liminf
              </HaloText>
              {rows.map((r) => {
                const yb = 52 + r.j * ROW
                const members = terms40.filter((v) => v >= r.lo && v <= r.hi)
                const cx = r.chosen === null ? 0 : sx(xP(r.chosen))
                return (
                  <g key={r.j}>
                    {members.map((v, i) => (
                      <line key={i} x1={sx(v)} y1={yb - 13} x2={sx(v)} y2={yb - 6} style={{ stroke: INK_MUTED }} strokeWidth={1} />
                    ))}
                    {r.discarded ? (
                      <g>
                        <line x1={sx(r.discarded.lo)} y1={yb + 13} x2={sx(r.discarded.hi)} y2={yb + 13} style={{ stroke: LINE }} strokeWidth={3} />
                        <HaloText x={clampWide(sx((r.discarded.lo + r.discarded.hi) / 2), discardedText(r))} y={yb + 28} anchor="middle" size={11}>
                          {discardedText(r)}
                        </HaloText>
                      </g>
                    ) : null}
                    <line x1={sx(r.lo)} y1={yb} x2={sx(r.hi)} y2={yb} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={7} />
                    {r.chosen !== null ? (
                      <g>
                        <circle cx={cx} cy={yb} r={5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                        <HaloText x={clampX(cx, 38)} y={yb - 18} anchor="middle" size={11} series="lib-c2">
                          n_{r.j} = {r.chosen}
                        </HaloText>
                      </g>
                    ) : null}
                    <text x={R + 12} y={yb + 4} className="fill-ink text-[12px]">
                      I_{r.j}: {String(Number(r.len.toFixed(4)))}
                    </text>
                  </g>
                )
              })}
              <HAxis sx={sx} y={bottom + 4} from={-2.1} to={2.1} ticks={[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2]} labelled={labelled} fmtLabel={(v) => M(v)} />
            </g>
          )
        }}
      </ChartFrame>
      <LegendList>
        <Key c="lib-c1">interval I_j (thick bar); the length is printed at the right</Key>
        <Key c="lib-c2">chosen term x_(n_j), strictly later than the previous choice (x_1 = −2, x_3 = −1.3333, x_5 = −1.2, x_7 = −1.1429, x_9 = −1.1111, x_17 = −1.0588)</Key>
        <Key c="muted">grey ticks: terms x_1 … x_40 lying in the interval; the thin grey bar is the half that was not kept</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

type NodeDef = { id: string; text: string; thm?: string; rOnly: boolean; uses: string[] }

const N_DEFS: Record<string, NodeDef> = {
  N1: { id: 'N1', text: 'Least upper bound property (Ch. 2)', rOnly: true, uses: [] },
  N2: { id: 'N2', text: 'Monotone convergence theorem (Thms 4.5, 4.6)', rOnly: true, uses: ['N1'] },
  N3: { id: 'N3', text: 'Tail suprema and infima exist', rOnly: true, uses: ['N1'] },
  N4: { id: 'N4', text: 'limsup and liminf exist (Thm 5.2)', rOnly: true, uses: ['N2', 'N3'] },
  N5: { id: 'N5', text: 'Subsequences converge to limsup/liminf (Thm 5.3)', rOnly: true, uses: ['N4'] },
  N6: { id: 'N6', text: 'Bolzano–Weierstrass (Thm 5.6)', rOnly: true, uses: ['N5'] },
  N7: { id: 'N7', text: 'Cauchy ⇒ bounded (Thm 5.10)', rOnly: false, uses: [] },
  N8: { id: 'N8', text: 'Cauchy + convergent subsequence ⇒ convergent (Thm 5.11)', rOnly: false, uses: [] },
  N9: { id: 'N9', text: 'Completeness: Cauchy ⇔ convergent (Thm 5.12)', rOnly: true, uses: ['N6', 'N7', 'N8'] },
  N10: { id: 'N10', text: 'Cauchy criterion for series (Thms 5.16, 5.17)', rOnly: false, uses: ['N9'] },
}

function FlowNode({ id, children }: { id: string; children?: ReactNode }) {
  const d = N_DEFS[id]
  return (
    <div className="min-w-0 rounded-md bg-paper px-3 py-2 text-sm leading-snug text-ink" style={{ border: `2px solid ${d.rOnly ? 'var(--lib-c2)' : 'var(--lib-c1)'}` }}>
      <p className="font-semibold">
        <span className="font-mono text-xs text-ink-muted">{d.id}</span> {d.text}
      </p>
      <p className="mt-1 text-xs text-ink-muted">
        {d.uses.length > 0 ? `uses ${d.uses.join(', ')}` : 'starting point'}
        {d.id === 'N10' ? '' : ' → used below'}
      </p>
      {d.rOnly && d.id !== 'N10' ? <p className="mt-1 inline-block rounded-sm px-1.5 py-0.5 text-xs" style={{ border: '1px solid var(--lib-c2)' }}>fails in Q</p> : null}
      {children}
    </div>
  )
}

const Down = ({ label }: { label?: string }) => (
  <p aria-hidden="true" className="my-1 text-center text-lg leading-none text-ink">
    ↓ {label ? <span className="text-xs text-ink-muted">{label}</span> : null}
  </p>
)

export function F54Fig() {
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="The chain of results that makes Cauchy sequences converge in R, and the links that break in Q."
      note="Read the arrows as “is used to prove”. Everything in the left column comes from the least upper bound property, which the rationals lack; the two facts on the right hold even in Q. That is why Cauchy sequences converge in R but not in Q."
      evidence={['SYNTHESIS']}
    >
      <div role="group" aria-label="Dependency chart: N1 leads to N2 and N3, which lead to N4, then N5, N6, and N9; N7 and N8 also lead to N9; N9 leads to N10." className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[40rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">From the least upper bound property</p>
            <FlowNode id="N1" />
            <Down label="used to prove" />
            <div className="grid grid-cols-1 gap-2 @min-[28rem]:grid-cols-2">
              <FlowNode id="N2" />
              <FlowNode id="N3" />
            </div>
            <Down label="both feed" />
            <FlowNode id="N4" />
            <Down />
            <FlowNode id="N5" />
            <Down />
            <FlowNode id="N6" />
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Only the triangle inequality (true in Q too)</p>
            <FlowNode id="N7" />
            <div className="h-3" />
            <FlowNode id="N8" />
          </div>
        </div>
        <Down label="N6, N7 and N8 together prove" />
        <FlowNode id="N9" />
        <p className="mt-2 rounded-sm px-3 py-2 text-sm text-ink" style={{ border: `1px dashed ${LINE}` }}>
          In Q: 1, 3/2, 17/12, 577/408, … is Cauchy but has no rational limit (its limit is √2 ∉ Q).
        </p>
        <Down />
        <FlowNode id="N10" />
      </div>
      <LegendList>
        <Key c="lib-c1">holds in R and Q</Key>
        <Key c="lib-c2">holds in R only (tagged “fails in Q”)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const I52_DEFAULT = { series: 'G' as Series52, r: 0.5, mmax: 50, eps: 0.05 }

/** Vertical range: the data range, or for divergent geometric series the first 30 values capped to [−50, 50]. */
function clipRange(vals: number[], diverging: boolean): { lo: number; hi: number; clipped: boolean } {
  let lo = Math.min(...vals)
  let hi = Math.max(...vals)
  if (diverging) {
    const first = vals.slice(0, 30)
    lo = Math.min(...first)
    hi = Math.max(...first)
    if (lo < -50 || hi > 50) {
      lo = -50
      hi = 50
    }
  }
  const clipped = vals.some((v) => v < lo - 1e-9 || v > hi + 1e-9)
  const pad = (hi - lo) * 0.1 || 0.5
  return { lo: lo - pad, hi: hi + pad, clipped }
}

export function I52Fig() {
  const [series, setSeries] = useState<Series52>(I52_DEFAULT.series)
  const [r, setR] = useState(I52_DEFAULT.r)
  const [mmax, setMmax] = useState(I52_DEFAULT.mmax)
  const [eps, setEps] = useState(I52_DEFAULT.eps)
  const reset = () => {
    setSeries(I52_DEFAULT.series)
    setR(I52_DEFAULT.r)
    setMmax(I52_DEFAULT.mmax)
    setEps(I52_DEFAULT.eps)
  }
  const d = useMemo(() => seriesData(series, r, mmax), [series, r, mmax])
  const win = useMemo(() => mWin(d, eps), [d, eps])
  const hd = harmonicDiag(d)
  const geoDiv = series === 'G' && Math.abs(r) >= 1
  const sR = clipRange(d.s, geoDiv)
  const xR = clipRange(d.x, geoDiv)
  const last = d.s[d.s.length - 1]
  const sumLine = d.sum !== null && Math.abs(d.sum) < 1e6
  const xT = niceTicks(d.m0, mmax, 6).filter((t) => Number.isInteger(t))
  const dotR = mmax > 150 ? 1.8 : mmax > 60 ? 2.4 : 3.4
  return (
    <Fig
      id="i5-2"
      number="5.6"
      kind="Interactive"
      title="Plot the partial sums of a series and test the Cauchy criterion on them."
      note="The dots are partial sums s_m. A series converges exactly when these dots settle down; the shaded window shows where all later partial sums lie within ε of each other inside the plotted range. For the harmonic series the terms shrink to 0, yet the last readout shows that the block s_{2h} − s_h stays above 1/2, so the partial sums never settle."
    >
      <ControlGrid max={2}>
        <SelectField label="Series" value={series} onChange={(v) => setSeries(v as Series52)} options={SERIES52.map((s) => ({ value: s.id, label: `(${s.id}) ${s.label}` }))} />
        <fieldset disabled={series !== 'G'} className={`m-0 min-w-0 border-0 p-0 ${series !== 'G' ? 'opacity-50' : ''}`}>
          <SliderField label="Ratio r (geometric series only)" value={r} min={-1.5} max={1.5} step={0.01} onChange={setR} format={(v) => M(v.toFixed(2))} />
        </fieldset>
        <SliderField label="Last index m_max" value={mmax} min={10} max={500} step={10} onChange={setMmax} format={(v) => String(v)} />
        <LogRealSliderField label="Tolerance ε" value={eps} min={0.001} max={1} step={0.001} onChange={setEps} format={(v) => String(Number(v.toFixed(3)))} hint="Logarithmic slider; type any value from 0.001 to 1." />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Plot of the partial sums s_m for m = ${d.m0} to ${mmax} of ${SERIES52.find((s) => s.id === series)?.label}. The last partial sum is ${sig6(last)}.${d.sum !== null ? ` The sum ${sig6(d.sum)} is a dashed line with a band of half-width ε = ${eps}.` : ' There is no sum.'}${win ? ` Every block from M = ${win.M} on is smaller than ε.` : ''}`}
          x={[d.m0 - 0.5, mmax + 0.5]}
          y={[sR.lo, sR.hi]}
          xTicks={xT}
          yTicks={niceTicks(sR.lo, sR.hi, 5)}
          xLabel="m"
          right={30}
        >
          {(c) => (
            <g>
              <g clipPath={c.clip}>
                {win ? <rect x={c.sx(win.M)} y={c.T} width={c.sx(mmax) - c.sx(win.M)} height={c.B - c.T} style={{ fill: 'var(--lib-c2)' }} opacity={0.12} /> : null}
                {sumLine && d.sum !== null ? (
                  <g>
                    <BandBox c={c} y1={c.sy(d.sum + eps)} y2={c.sy(d.sum - eps)} col="lib-c3" opacity={0.2} />
                    <HLine c={c} py={c.sy(d.sum)} col="lib-c3" width={1.5} dashed />
                  </g>
                ) : null}
                {win ? <VLine c={c} px={c.sx(win.M)} col="lib-c2" dashed /> : null}
                <PolyLine pts={d.m.map((m, i) => [c.sx(m), c.sy(d.s[i])])} c="muted" width={1} opacity={0.7} />
                <Dots pts={d.m.map((m, i) => [c.sx(m), c.sy(d.s[i])])} c="lib-c1" r={dotR} />
              </g>
              {win ? (
                <HaloText x={c.sx(win.M) + 5} y={c.T + 12} series="lib-c2" bold>
                  M_win = {win.M}
                </HaloText>
              ) : null}
              {d.sum !== null && sumLine ? (
                <HaloText x={c.L + 6} y={c.sy(d.sum) - 7} series="lib-c3" bold>
                  {series === 'S' ? 'sum π²/6 (Euler’s value, beyond the course)' : `sum S = ${sig6(d.sum)}`}
                </HaloText>
              ) : null}
            </g>
          )}
        </XYPlot>
      </div>
      <Panel title="Terms x_n on the same horizontal axis">
        <XYPlot
          label={`Plot of the terms x_n for n = ${d.m0} to ${mmax}.`}
          x={[d.m0 - 0.5, mmax + 0.5]}
          y={[xR.lo, xR.hi]}
          xTicks={xT}
          yTicks={niceTicks(xR.lo, xR.hi, 3)}
          xLabel="n"
          right={30}
          height={(w) => Math.min(220, Math.max(160, w * 0.3))}
        >
          {(c) => (
            <g clipPath={c.clip}>
              <HLine c={c} py={c.sy(0)} col="muted" width={0.75} opacity={0.6} />
              <Dots pts={d.m.map((m, i) => [c.sx(m), c.sy(d.x[i])])} c="lib-c4" r={dotR} />
            </g>
          )}
        </XYPlot>
      </Panel>
      <LegendList>
        <Key c="lib-c1">partial sums s_m (joined by a thin line)</Key>
        <Key c="lib-c3" dashed>
          known sum, with the band S ± ε
        </Key>
        <Key c="lib-c2" box>
          window from M_win to m_max (all blocks smaller than ε)
        </Key>
        <Key c="lib-c4">terms x_n</Key>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label={`s_${mmax}`} value={sig6(last)} />
        {d.sum !== null ? <Stat label="sum S" value={sig6(d.sum)} sub={series === 'S' ? 'π²/6, Euler’s value, beyond the course' : undefined} /> : <Stat label="sum S" value="—" sub="No sum: divergent series" />}
        {d.sum !== null ? <Stat label={`|S − s_${mmax}|`} value={sci(Math.abs(d.sum - last), 2)} /> : <Stat label={`|S − s_${mmax}|`} value="—" />}
        <Stat label={`s_{2h} − s_h, h = ${hd.h}`} value={Math.abs(hd.D) < 1e-3 && hd.D !== 0 ? sci(hd.D, 2) : sig6(hd.D)} />
        {win ? <Stat label={`W(${win.M}), largest block from M_win`} value={Number(win.W.toPrecision(6)).toString()} /> : <Stat label="Largest block W(M_win)" value="—" />}
      </StatGrid>
      <Lines>
        {geoDiv ? (
          <p role="status" className="font-semibold">
            Diverges: |r^n| ≥ 1, so the terms do not tend to 0 (Theorem 5.18)
          </p>
        ) : null}
        <p role="status">
          {win
            ? `Within the plotted window, every block from M = ${win.M} on is smaller than ε`
            : `No M up to m_max/2 makes all blocks in the window smaller than ε`}
        </p>
        {sR.clipped || xR.clipped ? <p>partial sums leave the plot</p> : null}
        <p className="text-ink-muted">A finite window can suggest but never prove the Cauchy property</p>
      </Lines>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'i5-2':
      return <I52Fig />
    default:
      return null
  }
}
