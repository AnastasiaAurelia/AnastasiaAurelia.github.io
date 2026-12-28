import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, boxSwatch, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Arrow, Plane, PlaneText, Poly, Segment, LegendItem, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour } from '@/components/library/prob-kit'
import { Fig2 } from './parts-ch07-09'
import { Bars, Note, Stems, VMark, fracLabel } from './parts-ch04-06'
import { IntegerField, LegendList, Panel, PanelGrid, PlaneRect, ScaledSvg, SelectField, Status, Fig } from './shared'
import {
  F41_COUNTS,
  F42,
  F43_MEAN,
  F43_MEAN_SQ,
  F43_SQ_MEAN,
  F43_VAR,
  F43_X,
  F44_CELLS,
  F45_MEAN_X,
  F45_MEAN_Y,
  F45_SIZES,
  F45_TOTAL,
  F45_X,
  F45_Y,
  I41_DEFAULT,
  I41_K_DEFAULT,
  I41_OVERLAY_MAX,
  I42_DEFAULT,
  I42_MAX_DRAWS,
  axisTop,
  binCoupons,
  binomMass,
  conditionalY,
  couponApprox,
  couponBinWidth,
  couponMean,
  geomMass,
  leverArms,
  marginalX,
  marginalY,
  meanYGivenX,
  minDie,
  pmfAt,
  pmfSeries,
  poisMass,
  poissonOverlay,
  simulateCoupons,
  stageMeans,
  topMasses,
  uniMass,
  type CouponSim,
  type Family,
  type PmfSpec,
} from './math-ch04'

const SER: ChartColour[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4']
const VAR = (i: number) => `var(--lib-c${i + 1})`
const p4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')
const prob4 = (v: number) => (v > 0 && v < 0.00005 ? '< 0.0001' : p4(v))
const intTicks = (lo: number, hi: number, width: number): number[] => {
  const step = Math.max(1, Math.ceil((hi - lo + 1) / Math.max(4, Math.floor((width - 70) / 42))))
  const first = Math.ceil(lo / step) * step
  const out: number[] = []
  for (let v = first; v <= hi + 1e-9; v += step) out.push(v)
  return out
}
const stepTicks = (top: number, step: number): number[] => {
  const out: number[] = []
  for (let v = 0; v <= top + 1e-9; v += step) out.push(Number(v.toFixed(6)))
  return out
}

/* ───────────────────────── f4-1 ───────────────────────── */

function F41() {
  const CELL = 56
  const X0 = 44
  const Y0 = 12
  const sixteenths = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The 16 outcomes of two four-sided dice, coloured by the value of the smaller die."
      note="Each square is one equally likely outcome. The colour is the value of the smaller die, and the bar chart records the probability of each colour. The pieces never overlap and use up all 16 squares."
    >
      <PanelGrid>
        <Panel title="Outcomes (f, s), colour = min(f, s)">
          <ScaledSvg w={300} h={290} label="A 4 by 4 grid of the outcomes of two four-sided dice, first roll horizontal and second roll vertical, each square coloured and labelled by the smaller of the two rolls: value 1 in 7 squares, 2 in 5, 3 in 3 and 4 in 1" maxWidth={320}>
            {[1, 2, 3, 4].map((s) =>
              [1, 2, 3, 4].map((f) => {
                const v = minDie(f, s)
                return (
                  <g key={`${f}${s}`}>
                    <rect x={X0 + (f - 1) * CELL} y={Y0 + (4 - s) * CELL} width={CELL} height={CELL} style={{ fill: VAR(v - 1), fillOpacity: 0.7 }} className="stroke-paper" strokeWidth={2} />
                    <text x={X0 + (f - 1) * CELL + CELL / 2} y={Y0 + (4 - s) * CELL + CELL / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} className="fill-ink">
                      {v}
                    </text>
                  </g>
                )
              }),
            )}
            {[1, 2, 3, 4].map((v) => (
              <g key={v} className="fill-ink-muted" fontSize={12}>
                <text x={X0 + (v - 1) * CELL + CELL / 2} y={Y0 + 4 * CELL + 16} textAnchor="middle">
                  {v}
                </text>
                <text x={X0 - 8} y={Y0 + (4 - v) * CELL + CELL / 2 + 4} textAnchor="end">
                  {v}
                </text>
              </g>
            ))}
            <text x={X0 + 2 * CELL} y={Y0 + 4 * CELL + 34} textAnchor="middle" fontSize={12} fontStyle="italic" className="fill-ink-muted">
              first roll f
            </text>
            <text transform={`translate(15 ${Y0 + 2 * CELL}) rotate(-90)`} textAnchor="middle" fontSize={12} fontStyle="italic" className="fill-ink-muted">
              second roll s
            </text>
          </ScaledSvg>
          <LegendList>
            {[1, 2, 3, 4].map((v, i) => (
              <LegendItem key={v} series={SER[i] as 'lib-c1'}>
                {`{X = ${v}}`}: {F41_COUNTS[i]} outcomes{v === 1 ? ' (row s = 1 and column f = 1)' : v === 4 ? ' (the square (4, 4))' : ' (an L-shaped band)'}
              </LegendItem>
            ))}
          </LegendList>
        </Panel>
        <Panel title="PMF of X = min(f, s)">
          <ChartPlot
            x={[0.4, 4.6]}
            y={[0, 0.5]}
            xTicks={[1, 2, 3, 4]}
            yTicks={sixteenths}
            yFormat={() => ''}
            xLabel="value x of the smaller die"
            height={() => 290}
            label="Bar chart of the probability that the smaller die equals 1, 2, 3 or 4: 7/16, 5/16, 3/16 and 1/16"
          >
            {(c) => {
              const yTicks = sixteenths
              return (
                <g>
                  <g className="fill-ink-muted text-[11px]">
                    {yTicks.map((k) => (
                      <text key={k} x={c.box.l - 6} y={c.sy(k / 16) + 4} textAnchor="end">
                        {fracLabel(k, 16)}
                      </text>
                    ))}
                  </g>
                  <Bars c={c} xs={[1, 2, 3, 4]} ys={F41_COUNTS.map((n) => n / 16)} w={Math.min(48, (c.sx(1) - c.sx(0)) * 0.7)} colours={SER} opacity={0.8} />
                  {F41_COUNTS.map((n, i) => (
                    <HaloText key={i} x={c.sx(i + 1)} y={c.sy(n / 16) - 6} anchor="middle" size={13} bold>
                      {n}/16
                    </HaloText>
                  ))}
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm text-ink">sum of masses = 7 + 5 + 3 + 1 = 16 of 16</p>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function PmfPanel({ title, ks, mass, yMax, yStep, mean, kind = 'stems', overlay, footer }: { title: string; ks: number[]; mass: number[]; yMax: number; yStep: number; mean: number; kind?: 'stems' | 'bars'; overlay?: number[]; footer?: string }) {
  const lo = ks[0] - 0.7
  const hi = ks[ks.length - 1] + 0.7
  return (
    <Panel title={title} footer={footer}>
      <ChartPlot
        x={[lo, hi]}
        y={[0, yMax]}
        xTicks={(w) => intTicks(ks[0], ks[ks.length - 1], Math.min(w, 300))}
        yTicks={stepTicks(yMax, yStep)}
        yFormat={(v) => String(Number(v.toFixed(2)))}
        height={() => 190}
        label={`${title}: probability of each integer, vertical axis from 0 to ${yMax}; dashed line at the mean ${fmt(mean, 2)}`}
      >
        {(c) => {
          const unit = c.sx(1) - c.sx(0)
          return (
            <g>
              {kind === 'bars' ? <Bars c={c} xs={ks} ys={mass} w={Math.max(2, unit * 0.7)} series="lib-c1" opacity={0.7} /> : <Stems c={c} xs={ks} ys={mass} series="lib-c1" />}
              {overlay ? (
                <g>
                  <path d={ks.map((k, i) => `${i ? 'L' : 'M'}${c.sx(k).toFixed(1)},${c.sy(overlay[i]).toFixed(1)}`).join('')} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1} />
                  {ks.map((k, i) => (
                    <circle key={k} cx={c.sx(k)} cy={c.sy(overlay[i])} r={3.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={1.75} />
                  ))}
                </g>
              ) : null}
              <VMark c={c} x={mean} label="mean" series="lib-c3" anchor={mean > (lo + hi) / 2 ? 'end' : 'start'} />
            </g>
          )
        }}
      </ChartPlot>
    </Panel>
  )
}

function F42Fig() {
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
  const bern = [1 - F42.bernoulliP, F42.bernoulliP]
  const bin = range(0, 10).map((k) => binomMass(F42.binom.n, F42.binom.p, k))
  const geo = range(1, F42.geom.kMax).map((k) => geomMass(F42.geom.p, k))
  const uni = range(F42.uniform.a, F42.uniform.b).map((k) => uniMass(F42.uniform.a, F42.uniform.b, k))
  const ks5 = range(0, F42.approx.kMax)
  const b5 = ks5.map((k) => binomMass(F42.approx.n, F42.approx.p, k))
  const p5 = ks5.map((k) => poisMass(F42.approx.lambda, k))
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="The standard PMFs side by side, with the Poisson shape overlaid on a binomial with small p."
      note="Height of each stem is the probability of that integer. The dashed line marks the mean. In the last panel the Poisson dots sit almost on top of the binomial bars."
    >
      <PanelGrid>
        <PmfPanel title="Bernoulli, p = 0.3" ks={[0, 1]} mass={bern} yMax={0.8} yStep={0.2} mean={0.3} />
        <PmfPanel title="Binomial, n = 10, p = 0.2" ks={range(0, 10)} mass={bin} yMax={0.8} yStep={0.2} mean={2} />
        <PmfPanel title="Geometric, p = 0.25" ks={range(1, 15)} mass={geo} yMax={0.8} yStep={0.2} mean={4} footer="Truncated at k = 15: the tail continues." />
        <PmfPanel title="Uniform on 1, …, 6" ks={range(1, 6)} mass={uni} yMax={0.8} yStep={0.2} mean={3.5} />
        <PmfPanel title="Binomial n = 100, p = 0.03, with Poisson λ = 3" ks={ks5} mass={b5} yMax={0.3} yStep={0.1} mean={3} kind="bars" overlay={p5} footer={`At k = 2: binomial ${p4(b5[2])}, Poisson ${p4(p5[2])}.`} />
      </PanelGrid>
      <Legend
        items={[
          { swatch: boxSwatch('bg-[var(--lib-c1)]'), label: 'probability of each integer' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'Poisson overlay (open circles, last panel)' },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]', '5 4'), label: 'mean' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const FAMILIES: { value: Family; label: string }[] = [
  { value: 'binomial', label: 'Binomial' },
  { value: 'geometric', label: 'Geometric' },
  { value: 'poisson', label: 'Poisson' },
  { value: 'uniform', label: 'Discrete uniform' },
]

function I41() {
  const D = I41_DEFAULT
  const [family, setFamily] = useState<Family>(D.family)
  const [n, setN] = useState(D.n)
  const [p, setP] = useState(D.p)
  const [lambda, setLambda] = useState(D.lambda)
  const [a, setA] = useState(D.a)
  const [b, setB] = useState(D.b)
  const [valid, setValid] = useState<[number, number]>([D.a, D.b])
  const [k, setK] = useState(I41_K_DEFAULT)
  const [overlayOn, setOverlayOn] = useState(false)
  const [geomVisited, setGeomVisited] = useState(false)

  const setAB = (na: number, nb: number) => {
    setA(na)
    setB(nb)
    if (na <= nb) setValid([na, nb])
  }
  const chooseFamily = (f: string) => {
    const fam = f as Family
    setFamily(fam)
    if (fam === 'geometric' && !geomVisited) {
      setGeomVisited(true)
      setP(0.25)
    }
  }
  const reset = () => {
    setFamily(D.family)
    setN(D.n)
    setP(D.p)
    setLambda(D.lambda)
    setAB(D.a, D.b)
    setValid([D.a, D.b])
    setK(I41_K_DEFAULT)
    setOverlayOn(false)
    setGeomVisited(false)
  }

  const abBad = a > b
  const spec: PmfSpec = { family, n, p, lambda, a: valid[0], b: valid[1] }
  const s = useMemo(() => pmfSeries(spec), [family, n, p, lambda, valid[0], valid[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const overlay = useMemo(() => (family === 'binomial' && overlayOn ? poissonOverlay(n, p, s.ks) : null), [family, overlayOn, n, p, s.ks])
  const overlayTooBig = family === 'binomial' && overlayOn && overlay === null
  const top = axisTop(overlay ? [...s.mass, ...overlay.mass] : s.mass)
  const top3 = topMasses(s.ks, s.mass)
  const pk = pmfAt(spec, k)
  const lo = s.ks[0] - 0.7
  const hi = s.ks[s.ks.length - 1] + 0.7
  const concentrated = family === 'geometric' && geomMass(p, 1) >= 0.99 - 1e-9
  const familyName = FAMILIES.find((f) => f.value === family)!.label
  const yStep = top <= 0.3 ? 0.05 : top <= 0.6 ? 0.1 : 0.2

  return (
    <Fig2
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Explore the binomial, geometric, Poisson and uniform PMFs, and see how well the Poisson approximates the binomial."
      note="Choose a family and move the parameters. The dashed line is the mean and the bracket is one standard deviation each side. Turn on the overlay for a binomial: with n = 20, p = 0.5 and with n = 400, p = 0.025 the mean np is 10 in both cases, but the gap shrinks sharply in the second case."
    >
      <ControlGrid>
        <SelectField label="Family" value={family} onChange={chooseFamily} options={FAMILIES} />
        {family === 'binomial' ? <SliderField label="n (trials)" value={n} min={1} max={400} step={1} onChange={setN} format={(v) => String(v)} /> : null}
        {family === 'binomial' || family === 'geometric' ? <SliderField label="p (success probability)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} /> : null}
        {family === 'poisson' ? <SliderField label="λ (rate)" value={lambda} min={0.1} max={30} step={0.1} onChange={setLambda} format={(v) => v.toFixed(1)} /> : null}
        {family === 'uniform' ? <IntegerField label="a (lowest value)" value={a} min={0} max={50} onChange={(v) => setAB(v, b)} /> : null}
        {family === 'uniform' ? <IntegerField label="b (highest value)" value={b} min={0} max={50} onChange={(v) => setAB(a, v)} /> : null}
        <IntegerField label="k for P(X = k)" value={k} min={0} max={1000} onChange={setK} />
      </ControlGrid>
      <ButtonRow>
        {family === 'binomial' ? (
          <ActionButton pressed={overlayOn} onClick={() => setOverlayOn((v) => !v)}>
            overlay Poisson with λ = np
          </ActionButton>
        ) : null}
        <ResetButton onClick={reset} />
      </ButtonRow>
      {abBad ? <Status>need a at most b (showing the last valid plot, a = {valid[0]}, b = {valid[1]})</Status> : null}
      {overlayTooBig ? <Status>overlay needs np at most {I41_OVERLAY_MAX}</Status> : null}
      {concentrated ? <Status>PMF concentrated at k = 1</Status> : null}
      {s.trimmed && family === 'geometric' ? <Status>showing the first 60 values, which cover {fmt(100 * s.coverage, 1)} % of the probability; the tail continues</Status> : null}
      <div className="mt-4">
        <ChartPlot
          x={[lo, hi]}
          y={[0, top]}
          xTicks={(w) => intTicks(s.ks[0], s.ks[s.ks.length - 1], w)}
          yTicks={stepTicks(top, yStep)}
          yFormat={(v) => String(Number(v.toFixed(2)))}
          xLabel="k"
          yLabel="P(X = k)"
          height={() => 280}
          label={`${familyName} PMF with mean ${p4(s.mean)} and standard deviation ${p4(s.sd)}; bars show the probability of each value${overlay ? `, open circles show the Poisson probabilities with lambda ${fmt(overlay.lambda, 2)}` : ''}`}
        >
          {(c) => {
            const unit = c.sx(1) - c.sx(0)
            const bw = Math.max(1.5, unit * 0.78)
            const y = c.box.t + 26
            const x1 = Math.max(c.box.l, c.sx(s.mean - s.sd))
            const x2 = Math.min(c.box.r, c.sx(s.mean + s.sd))
            return (
              <g>
                <Bars c={c} xs={s.ks} ys={s.mass} w={bw} series="lib-c1" opacity={0.8} />
                {overlay ? (
                  <g>
                    <path d={s.ks.map((kk, i) => `${i ? 'L' : 'M'}${c.sx(kk).toFixed(1)},${c.sy(overlay.mass[i]).toFixed(1)}`).join('')} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1} />
                    {s.ks.map((kk, i) => (unit < 6 && i % 2 ? null : <circle key={kk} cx={c.sx(kk)} cy={c.sy(overlay.mass[i])} r={unit < 8 ? 2.5 : 3.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />))}
                  </g>
                ) : null}
                <VMark c={c} x={Math.min(hi, Math.max(lo, s.mean))} series="lib-c3" label="mean" labelDy={14} />
                {s.sd > 0 ? (
                  <g style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} fill="none">
                    <path d={`M${x1},${y - 5}V${y + 5}M${x1},${y}H${x2}M${x2},${y - 5}V${y + 5}`} />
                  </g>
                ) : null}
                {s.sd > 0 ? (
                  <HaloText x={(x1 + x2) / 2} y={y + 18} anchor="middle" series="lib-c3" size={12}>
                    ±1 sd
                  </HaloText>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-[var(--lib-c1)]'), label: `${familyName} PMF` },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]', '5 4'), label: 'mean and ±1 standard-deviation bracket' },
          ...(overlay ? [{ swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: `Poisson λ = np = ${fmt(overlay.lambda, 2)}` }] : []),
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="mean" value={p4(s.mean)} />
        <Stat label="variance" value={p4(s.variance)} />
        <Stat label="standard deviation" value={p4(s.sd)} />
        <Stat label={`P(X = ${k})`} value={prob4(pk)} sub={overlay ? `Poisson: ${prob4(poisMass(overlay.lambda, k))}` : undefined} />
      </StatGrid>
      {overlay ? (
        <p aria-live="polite" className="mt-3 text-sm text-ink">
          largest absolute gap max over k of |binomial − Poisson| = {p4(overlay.maxGap)}
        </p>
      ) : null}
      <p className="label-mono mt-5 mb-1 text-ink-muted">three largest masses</p>
      <table className="w-full max-w-sm text-sm text-ink">
        <thead>
          <tr className="text-left text-ink-muted">
            <th className="py-1 pr-4 font-normal">k</th>
            <th className="py-1 font-normal">P(X = k)</th>
          </tr>
        </thead>
        <tbody>
          {top3.map((t) => (
            <tr key={t.k} className="border-t border-line">
              <td className="py-1 pr-4 font-mono">{t.k}</td>
              <td className="py-1 font-mono">{prob4(t.mass)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {s.trimmed && family === 'binomial' ? <Note>The far tail (total probability below 10⁻⁶) is not drawn.</Note> : null}
    </Fig2>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

const BLOCKS = [7, 5, 3, 1]

function F43() {
  const arms = leverArms()
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="The mean as a balance point, and the gap between E[X squared] and the square of E[X]."
      note="Each block is a probability mass on a weightless beam; the triangle is the balance point. In the lower panel the beam holds the squared values, and its balance point lies to the right of the square of the upper balance point, by the variance."
    >
      <Panel title="X = min of two four-sided dice: balance point E[X] = 15/8 = 1.875" footer={<>Each block is one sixteenth: masses 7/16, 5/16, 3/16, 1/16. Lever arms (x − 1.875)·p sum to {fmt(arms.reduce((s, v) => s + v, 0), 4)}.</>}>
        <Plane x={[0, 5]} y={[-3.6, 9.8]} equal={false} aspect={0.5} maxHeight={330} bare label="A beam with blocks of probability 7, 5, 3 and 1 sixteenths stacked at 1, 2, 3 and 4, balanced on a triangular pivot at 1.875; the signed lever arms above the blocks are −0.3828, 0.0391, 0.2109 and 0.1328 and sum to zero">
          <Segment a={[0, 0]} b={[5, 0]} className="stroke-ink" width={3} />
          {F43_X.map((x, i) =>
            Array.from({ length: BLOCKS[i] }, (_, j) => <PlaneRect key={`${x}-${j}`} x={[x - 0.22, x + 0.22]} y={[j * 0.9 + 0.08, (j + 1) * 0.9 - 0.02]} series="lib-c1" fillOpacity={0.55} strokeWidth={1} />),
          )}
          <Poly pts={[[F43_MEAN, 0], [F43_MEAN - 0.22, -1.3], [F43_MEAN + 0.22, -1.3]]} series="lib-c2" opacity={0.9} />
          {F43_X.map((x, i) => (
            <g key={x}>
              <PlaneText at={[x, BLOCKS[i] * 0.9 + 0.7]} anchor="middle" className="fill-ink text-[11px]">
                {arms[i] < 0 ? '−' : '+'}
                {Math.abs(arms[i]).toFixed(4)}
              </PlaneText>
              <PlaneText at={[x, -2.5]} anchor="middle" className="fill-ink-muted text-[11px]">
                {x}
              </PlaneText>
            </g>
          ))}
          <PlaneText at={[F43_MEAN + 0.35, -1.0]} anchor="start" series="lib-c2">
            pivot 15/8
          </PlaneText>
        </Plane>
      </Panel>
      <div className="mt-8" />
      <Panel title="X squared: values 1, 4, 9, 16; balance point E[X²] = 35/8 = 4.375" footer={<>Square of the mean (E[X])² = 225/64 = {fmt(F43_MEAN_SQ, 4)}; the gap is the variance 55/64 = {fmt(F43_VAR, 4)}.</>}>
        <Plane x={[0, 17]} y={[-6.8, 9.8]} equal={false} aspect={0.5} maxHeight={330} bare label="A beam holding the squared values 1, 4, 9 and 16 with probabilities 7, 5, 3 and 1 sixteenths, balanced at E of X squared equal 4.375, with a marker at the square of the mean 3.5156 and a double arrow between them labelled variance 55 over 64 equals 0.8594">
          <Segment a={[0, 0]} b={[17, 0]} className="stroke-ink" width={3} />
          {[1, 4, 9, 16].map((v, i) =>
            Array.from({ length: BLOCKS[i] }, (_, j) => <PlaneRect key={`${v}-${j}`} x={[v - 0.4, v + 0.4]} y={[j * 0.9 + 0.08, (j + 1) * 0.9 - 0.02]} series="lib-c1" fillOpacity={0.55} strokeWidth={1} />),
          )}
          {[1, 4, 9, 16].map((v, i) => (
            <PlaneText key={v} at={[v, BLOCKS[i] * 0.9 + 0.7]} anchor="middle" className="fill-ink text-[11px]">
              {v}
            </PlaneText>
          ))}
          <Poly pts={[[F43_SQ_MEAN, 0], [F43_SQ_MEAN - 0.42, -1.3], [F43_SQ_MEAN + 0.42, -1.3]]} series="lib-c2" opacity={0.9} />
          <Segment a={[F43_MEAN_SQ, 0.2]} b={[F43_MEAN_SQ, -3.4]} className="stroke-[var(--lib-c3)]" dashed width={2} />
          <Arrow from={[(F43_MEAN_SQ + F43_SQ_MEAN) / 2, -2.4]} to={[F43_MEAN_SQ, -2.4]} series="lib-c4" width={2} />
          <Arrow from={[(F43_MEAN_SQ + F43_SQ_MEAN) / 2, -2.4]} to={[F43_SQ_MEAN, -2.4]} series="lib-c4" width={2} />
          <PlaneText at={[F43_SQ_MEAN + 0.7, -2.0]} anchor="start" series="lib-c4">
            variance = 55/64 = {fmt(F43_VAR, 4)}
          </PlaneText>
          <PlaneText at={[F43_SQ_MEAN + 0.7, -4.0]} anchor="start" series="lib-c2">
            E[X²] = 35/8 = {fmt(F43_SQ_MEAN, 3)}
          </PlaneText>
          <PlaneText at={[F43_SQ_MEAN + 0.7, -5.6]} anchor="start" series="lib-c3">
            (E[X])² = 225/64 = {fmt(F43_MEAN_SQ, 4)}
          </PlaneText>
        </Plane>
      </Panel>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44() {
  const CELL = 58
  const X0 = 50
  const Y0 = 34
  const shade = (v: number) => 0.12 + 0.6 * (v / 5)
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="A joint PMF as a table, with its marginals in the margins and one conditional PMF highlighted."
      note="Each cell is the probability of one pair of values. Summing along a row or column gives a marginal, shown outside the table. Dividing the outlined column by its total gives the conditional PMF on the right."
    >
      <PanelGrid>
        <Panel title="Joint PMF p(x, y), in twentieths" footer={<span style={{ color: 'var(--lib-c4)' }}>Circled: p(1, 2) = 1/20 versus p_X(1) p_Y(2) = 9/100: not independent.</span>}>
          <ScaledSvg w={300} h={250} maxWidth={330} label="A 3 by 3 table of joint probabilities in twentieths with x across and y up. Row y equals 3: 2, 1, 1; y equals 2: 1, 3, 2; y equals 1: 3, 2, 5. Row sums 4, 6 and 10 twentieths on the right, column sums 6, 6 and 8 twentieths below. Column x equals 3 is outlined and the cell x equals 1, y equals 2 is circled">
            {[1, 2, 3].map((x) => (
              <text key={`x${x}`} x={X0 + (x - 1) * CELL + CELL / 2} y={Y0 - 10} textAnchor="middle" fontSize={12} className="fill-ink-muted">
                x = {x}
              </text>
            ))}
            {[1, 2, 3].map((y) => (
              <text key={`y${y}`} x={X0 - 8} y={Y0 + (3 - y) * CELL + CELL / 2 + 4} textAnchor="end" fontSize={12} className="fill-ink-muted">
                y = {y}
              </text>
            ))}
            {[1, 2, 3].map((y) =>
              [1, 2, 3].map((x) => {
                const v = F44_CELLS[y - 1][x - 1]
                return (
                  <g key={`${x}${y}`}>
                    <rect x={X0 + (x - 1) * CELL} y={Y0 + (3 - y) * CELL} width={CELL} height={CELL} style={{ fill: 'var(--lib-c1)', fillOpacity: shade(v) }} className="stroke-paper" strokeWidth={2} />
                    <text x={X0 + (x - 1) * CELL + CELL / 2} y={Y0 + (3 - y) * CELL + CELL / 2 + 4} textAnchor="middle" fontSize={13} className="fill-ink">
                      {v}/20
                    </text>
                  </g>
                )
              }),
            )}
            <rect x={X0 + 2 * CELL + 1} y={Y0 + 1} width={CELL - 2} height={3 * CELL - 2} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3} />
            <circle cx={X0 + CELL / 2} cy={Y0 + CELL + CELL / 2} r={CELL / 2 - 2} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={3} />
            <text x={X0 + 3 * CELL + 10} y={Y0 - 10} fontSize={12} fontStyle="italic" style={{ fill: 'var(--lib-c3)' }}>
              p_Y
            </text>
            {[3, 2, 1].map((y) => (
              <text key={`my${y}`} x={X0 + 3 * CELL + 10} y={Y0 + (3 - y) * CELL + CELL / 2 + 4} fontSize={13} fontWeight={600} style={{ fill: 'var(--lib-c3)' }}>
                {marginalY(y) * 20}/20
              </text>
            ))}
            <text x={X0 - 8} y={Y0 + 3 * CELL + 22} textAnchor="end" fontSize={12} fontStyle="italic" style={{ fill: 'var(--lib-c3)' }}>
              p_X
            </text>
            {[1, 2, 3].map((x) => (
              <text key={`mx${x}`} x={X0 + (x - 1) * CELL + CELL / 2} y={Y0 + 3 * CELL + 22} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--lib-c3)' }}>
                {marginalX(x) * 20}/20
              </text>
            ))}
          </ScaledSvg>
        </Panel>
        <Panel title="p(y given X = 3), the outlined column rescaled" footer={`E[Y given X = 3] = ${fmt(meanYGivenX(3), 1)} = 3/2.`}>
          <ChartPlot
            x={[0.4, 3.6]}
            y={[0, 0.8]}
            xTicks={[1, 2, 3]}
            yTicks={[0, 0.2, 0.4, 0.6, 0.8]}
            yFormat={(v) => String(Number(v.toFixed(1)))}
            xLabel="y"
            height={() => 250}
            label="Bar chart of the conditional PMF of Y given X equals 3: 5/8 at y equals 1, 2/8 at y equals 2, 1/8 at y equals 3, with the conditional mean 3/2 marked"
          >
            {(c) => (
              <g>
                <Bars c={c} xs={[1, 2, 3]} ys={[1, 2, 3].map((y) => conditionalY(3, y))} w={Math.min(46, (c.sx(1) - c.sx(0)) * 0.6)} series="lib-c2" opacity={0.8} />
                {[1, 2, 3].map((y) => (
                  <HaloText key={y} x={c.sx(y)} y={c.sy(conditionalY(3, y)) - 6} anchor="middle" size={13} bold>
                    {F44_CELLS[y - 1][2]}/8
                  </HaloText>
                ))}
                <VMark c={c} x={meanYGivenX(3)} series="lib-c3" label="mean 3/2" />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

interface Run {
  K: number
  N: number
  seed: number
  sim: CouponSim
}

function I42() {
  const D = I42_DEFAULT
  const [K, setK] = useState(D.K)
  const [N, setN] = useState(D.N)
  const [seed, setSeed] = useState(D.seed)
  const [run, setRun] = useState<Run | null>(null)
  const [tooBig, setTooBig] = useState(false)

  const exact = couponMean(K)
  const approx = couponApprox(K)
  const stages = useMemo(() => stageMeans(K), [K])
  const reset = () => {
    setK(D.K)
    setN(D.N)
    setSeed(D.seed)
    setRun(null)
    setTooBig(false)
  }
  const doRun = () => {
    const sim = simulateCoupons(K, N, seed)
    if (!sim) {
      setTooBig(true)
      return
    }
    setTooBig(false)
    setRun({ K, N, seed, sim })
  }
  const stale = run !== null && (run.K !== K || run.N !== N || run.seed !== seed)
  const rk = run ? run.K : K
  const w = couponBinWidth(rk)
  const bins = useMemo(() => (run ? binCoupons(run.sim.counts, run.K, w) : []), [run, w])
  const exactR = couponMean(rk)
  const maxCount = Math.max(1, ...bins.map((b) => b.count))
  const xMax = run ? Math.max(exactR * 1.3, bins.length ? bins[bins.length - 1].start + w : rk + w) : exactR * 2.2
  const yTop = Math.max(1, Math.ceil(maxCount * 1.15))
  const yStep = Math.max(1, Math.round(yTop / 4 / 10 ** Math.floor(Math.log10(yTop / 4))) * 10 ** Math.floor(Math.log10(yTop / 4)))
  const yTicks = Array.from({ length: Math.floor(yTop / yStep) + 1 }, (_, i) => i * yStep)
  const total = stages.reduce((s, v) => s + v, 0)
  const stageText = stages.length <= 12 ? stages.map((v) => v.toFixed(2)).join(', ') : `${stages.slice(0, 3).map((v) => v.toFixed(2)).join(', ')}, …, ${stages.slice(-2).map((v) => v.toFixed(2)).join(', ')}`

  return (
    <Fig2
      id="i4-2"
      number="4.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Collecting all K coupons: simulated waiting times against the exact mean K times H(K)."
      note="Histogram: how many draws were needed in each simulated run. Line: the exact mean. Bars below: the average waiting time for each new coupon; the last coupon alone takes K draws on average."
    >
      <ControlGrid>
        <SliderField label="K (number of coupons)" value={K} min={2} max={50} step={1} onChange={setK} format={(v) => String(v)} />
        <SliderField label="N (simulated runs)" value={N} min={100} max={20000} step={100} onChange={setN} format={(v) => String(v)} />
        <IntegerField label="Seed" value={seed} min={0} max={2147483647} onChange={setSeed} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={doRun}>Run</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
        Next run: {N.toLocaleString('en-US')} simulated runs of K = {K} coupons, about {Math.round(N * exact).toLocaleString('en-US')} draws in total.
      </p>
      {tooBig || N * K > I42_MAX_DRAWS ? <Status>reduce N or K (more than {I42_MAX_DRAWS.toLocaleString('en-US')} draws)</Status> : null}
      {stale ? <Status>settings changed since the last run: the histogram shows K = {run!.K}, N = {run!.N}, seed {run!.seed}; press Run to update</Status> : null}
      <div className="mt-4">
        <ChartPlot
          x={[rk - 0.5, xMax]}
          y={[0, yTop]}
          xTicks={(wd) => {
            const step = Math.max(1, Math.ceil(xMax / Math.max(3, Math.floor((wd - 70) / 48)) / 5) * 5)
            return Array.from({ length: Math.floor(xMax / step) + 1 }, (_, i) => i * step).filter((v) => v >= rk - 0.5)
          }}
          yTicks={yTicks}
          xLabel="draws T needed to see all K coupons"
          yLabel="runs"
          height={() => 260}
          label={`Histogram of the number of draws needed to collect all ${rk} coupons over the simulated runs, with the exact mean ${fmt(exactR, 2)} as a vertical line${run ? ' and the simulation mean as a second line' : '; press Run to simulate'}`}
        >
          {(c) => (
            <g>
              {bins.map((b) => {
                const x0 = c.sx(b.start - 0.5)
                const x1 = c.sx(b.start + w - 0.5)
                const h = Math.max(b.count > 0 ? 1.5 : 0, c.box.b - c.sy(b.count))
                return <rect key={b.start} x={x0} y={c.box.b - h} width={Math.max(1, x1 - x0 - 1)} height={h} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.6 }} />
              })}
              <VMark c={c} x={exactR} series="lib-c2" label={`exact ${fmt(exactR, 2)}`} dash="" />
              {run ? <VMark c={c} x={run.sim.mean} series="lib-c1" dash="5 4" label={`sim ${fmt(run.sim.mean, 2)}`} labelDy={28} anchor={run.sim.mean > exactR ? 'start' : 'end'} /> : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-[var(--lib-c1)]/60'), label: `simulated runs (bins of width ${w})` },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'exact mean K·H(K)' },
          { swatch: lineSwatch('stroke-[var(--lib-c1)]', '5 4'), label: 'simulation mean' },
        ]}
      />
      <p className="label-mono mt-5 mb-1 text-ink-muted">Average wait for each new coupon, in order (last stage highlighted)</p>
      <ChartPlot x={[0, total]} y={[0, 1]} xTicks={[0, Math.round(total)]} yTicks={[]} xLabel="draws, stage by stage" height={() => 96} label={`Stacked bar of the ${K} stage means K over K minus i, which add up to ${fmt(total, 2)}; the last stage, ${fmt(K, 2)} draws on average, is highlighted`}>
        {(c) => {
          let acc = 0
          return (
            <g>
              {stages.map((v, i) => {
                const x0 = c.sx(acc)
                acc += v
                const last = i === stages.length - 1
                return <rect key={i} x={x0} y={c.box.t + 8} width={Math.max(0.5, c.sx(acc) - x0 - (last ? 0 : 0.8))} height={c.box.b - c.box.t - 16} style={{ fill: seriesColour(last ? 'lib-c3' : i % 2 ? 'lib-c2' : 'lib-c1'), fillOpacity: last ? 0.95 : 0.7 }} />
              })}
              <HaloText x={c.sx(total - K / 2)} y={c.box.t + (c.box.b - c.box.t) / 2 + 4} anchor="middle" size={12} bold>
                {fmt(K, 2)}
              </HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        stage means K/(K − i): {stageText}
      </p>
      <StatGrid cols={3}>
        <Stat label="exact E[T] = K H_K" value={fmt(exact, 2)} />
        <Stat label="K ln K" value={fmt(approx.klnk, 2)} />
        <Stat label="K ln K + 0.5772 K" value={fmt(approx.withGamma, 2)} />
        <Stat label="last-stage mean" value={fmt(K, 2)} />
        <Stat label="simulation mean" value={run ? fmt(run.sim.mean, 2) : 'press Run'} sub={run ? `standard error ${fmt(run.sim.se, 3)}; ${run.N} runs, seed ${run.seed}` : undefined} />
        <Stat label="distance from exact" value={run && run.sim.se > 0 ? `${fmt((run.sim.mean - exactR) / run.sim.se, 2)} se` : '—'} />
      </StatGrid>
    </Fig2>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

function F45() {
  const lbl = (v: number) => v.toFixed(3)
  const rows = [40, 33, 25, 50]
  const SQ = 5.2
  const chart = (title: string, ys: number[], series: ChartColour, mean: number, other: number, name: string, otherName: string) => (
    <Panel title={title}>
      <ChartPlot
        x={[20, 55]}
        y={[0, 0.4]}
        xTicks={[25, 33, 40, 50]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
        yFormat={(v) => String(Number(v.toFixed(1)))}
        xLabel="bus size"
        height={() => 260}
        label={`${title}: bar chart of probability against bus size 25, 33, 40 and 50, with the mean ${fmt(mean, 2)} marked and the other mean ${fmt(other, 2)} as a faint line`}
      >
        {(c) => (
          <g>
            <Bars c={c} xs={[...F45_SIZES]} ys={ys} w={Math.min(30, (c.sx(1) - c.sx(0)) * 3.6)} series={series} opacity={0.75} />
            {F45_SIZES.map((s, i) => (
              <HaloText key={s} x={c.sx(s)} y={c.sy(ys[i]) - 5} anchor="middle" size={11}>
                {lbl(ys[i])}
              </HaloText>
            ))}
            <VMark c={c} x={other} series="lib-c4" label={otherName} dash="2 4" labelDy={40} anchor={other < mean ? 'end' : 'start'} />
            <VMark c={c} x={mean} series="lib-c3" label={name} labelDy={14} anchor={other < mean ? 'start' : 'end'} />
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
  return (
    <Fig
      id="f4-5"
      number="4.7"
      title="Choosing a random student versus choosing a random bus: the same four buses, two different PMFs."
      note="Left: the chance of landing on a bus is proportional to its size. Right: every bus is equally likely. The student-sampling mean is larger because large buses hold more students."
    >
      <PanelGrid>
        <div className="min-w-0">
          {chart('X: pick a random student', F45_X, 'lib-c1', F45_MEAN_X, F45_MEAN_Y, `E[X] = ${fmt(F45_MEAN_X, 2)}`, 'E[Y] = 37')}
          <ScaledSvg w={290} h={4 * 13 + 4} maxWidth={330} label="148 small squares, one per student, in four rows for the buses of 40, 33, 25 and 50 students">
            {rows.map((n, r) => (
              <g key={n}>
                <text x={0} y={r * 13 + 10} fontSize={11} className="fill-ink-muted">
                  {n}
                </text>
                {Array.from({ length: n }, (_, i) => (
                  <rect key={i} x={26 + i * (SQ + 0.8)} y={r * 13 + 2} width={SQ} height={SQ + 3} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.75 }} />
                ))}
              </g>
            ))}
          </ScaledSvg>
          <Note>All {F45_TOTAL} students, one square each, grouped by bus: a randomly chosen square lies in the bus of size s with probability s/{F45_TOTAL}.</Note>
        </div>
        {chart('Y: pick a random bus', F45_Y, 'lib-c2', F45_MEAN_Y, F45_MEAN_X, 'E[Y] = 37', `E[X] = ${fmt(F45_MEAN_X, 2)}`)}
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <F42Fig />
    case 'i4-1':
      return <I41 />
    case 'f4-3':
      return <F43 />
    case 'f4-4':
      return <F44 />
    case 'i4-2':
      return <I42 />
    case 'f4-5':
      return <F45 />
    default:
      return null
  }
}
