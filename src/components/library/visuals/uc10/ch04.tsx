import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, ClipG, Curve, Fig, HaloText, Hint, Panel, Pt, STROKE, Seg, Status, VLine, boxSw, f, sample, tidy, type ChartCtx } from './shared'
import { DArrow, DText, DiagramFrame } from './diagram'
import { Cloud } from './cld'
import {
  BREAK_EVEN,
  F42,
  I42_DEFAULT,
  W41_COST,
  W41_I,
  W41_O,
  W41_REVENUE,
  W41_S,
  W41_S0,
  crossings,
  fitRate,
  i42,
  inflectionTime,
  logistic,
  runStock,
  stepPts,
  thousandsText,
  type I42State,
} from './math-ch04'

const Q = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const qEdges = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const zipQ = (v: number[]): [number, number][] => v.map((y, i) => [i, y])
const qTicks = (w: number) => (w < 380 ? [0, 2, 4, 6, 8] : Q)
const h210 = (w: number) => Math.round(Math.min(230, Math.max(180, w * 0.34)))

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const rev = useMemo(() => zipQ(W41_REVENUE), [])
  const cost = useMemo(() => zipQ(W41_COST), [])
  const [xa, xb] = useMemo(() => {
    const xs = crossings(W41_REVENUE, W41_COST)
    return [xs[0], xs[1]] as [number, number]
  }, [])
  return (
    <Fig id="f4-1" number="4.1" title="A reference mode is a set of charts on one time axis: subscribers, flows, and revenue against cost." note="Three charts share one horizon; each chart holds one kind of unit. The subscriber peak lines up with the crossing of joining and leaving, and profit exists only in the narrow band around the peak.">
      <div className="space-y-5">
        <Panel title="Subscribers S (thousand)">
          <ChartPlot x={[0, 8]} y={[100, 280]} xTicks={qTicks} yTicks={[100, 140, 180, 220, 260]} yLabel="thousand" height={h210} label="Subscribers at the end of quarters 0 to 8 in thousand: 120, 144, 172, 203, 232, 252, 260, 258, 248. The highest recorded value, 260 thousand, is at the end of quarter 6; the stock peaks where the net flow changes sign, between quarters 6 and 7.">
            {(c) => (
              <g>
                <VLine c={c} x={6.5} series="muted" dash="5 4" />
                <Curve c={c} pts={zipQ(W41_S)} series="lib-c1" />
                {W41_S.map((v, i) => (
                  <Pt key={i} c={c} x={i} y={v} series="lib-c1" r={i === 6 ? 5.5 : 3} />
                ))}
                <HaloText x={c.sx(6) - 8} y={c.sy(260) - 9} anchor="end" size={12} series="lib-c1">
                  peak 260 (quarter 6)
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Joining I and leaving O (thousand per quarter)">
          <ChartPlot x={[0, 8]} y={[0, 50]} xTicks={qTicks} yTicks={[0, 10, 20, 30, 40, 50]} yLabel="thousand / quarter" height={h210} label="Joining and leaving in thousand per quarter, drawn as steps for quarters 1 to 8. Joining: 30, 36, 42, 44, 40, 34, 28, 22. Leaving: 6, 8, 11, 15, 20, 26, 30, 32. Joining is above leaving through quarter 6 and below it from quarter 7; the two cross between quarters 6 and 7.">
            {(c) => (
              <g>
                <BandRect c={c} x={[0, 6]} series="lib-c2" opacity={0.07} />
                <VLine c={c} x={6.5} series="muted" dash="5 4" />
                <Curve c={c} pts={stepPts(qEdges, W41_I)} series="lib-c2" />
                <Curve c={c} pts={stepPts(qEdges, W41_O)} series="lib-c3" />
                <HaloText x={c.sx(6.5) + 6} y={c.box.t + 14} size={12}>
                  I = O: net flow changes sign
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Revenue 9 S and cost 1800 + 2 S (thousand dollars per month)">
          <ChartPlot x={[0, 8]} y={[1000, 2500]} xTicks={qTicks} yTicks={[1000, 1500, 2000, 2500]} xLabel="Quarter" yLabel="thousand $ / month" height={(w) => h210(w) + 22} label="Revenue and cost in thousand dollars per month at quarters 0 to 8. Revenue: 1080, 1296, 1548, 1827, 2088, 2268, 2340, 2322, 2232. Cost: 2040, 2088, 2144, 2206, 2264, 2304, 2320, 2316, 2296. Revenue exceeds cost only at quarters 6 and 7, in the band between about quarter 5.6 and 7.1, where subscribers are above 257 thousand.">
            {(c) => (
              <g>
                <BandRect c={c} x={[xa, xb]} series="lib-c3" opacity={0.18} />
                <VLine c={c} x={6.5} series="muted" dash="5 4" />
                <Curve c={c} pts={rev} series="lib-c2" />
                <Curve c={c} pts={cost} series="lib-c3" />
                <HaloText x={c.sx(xa) - 6} y={c.sy(2500) + 14} anchor="end" size={12} series="lib-c3">
                  profit band
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Subscribers S' },
          { swatch: lineSwatch(STROKE[1]), label: 'Joining I / revenue 9 S' },
          { swatch: lineSwatch(STROKE[2]), label: 'Leaving O / cost 1800 + 2 S' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'quarter 6.5: net flow changes sign' },
          { swatch: boxSw(2, true), label: `revenue above cost (S above ${f(BREAK_EVEN, 2)})` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const I41_DEFAULT = { I: [...W41_I], O: [...W41_O], S0: W41_S0 }

function I41Fig() {
  const [I, setI] = useState<number[]>(I41_DEFAULT.I)
  const [O, setO] = useState<number[]>(I41_DEFAULT.O)
  const [S0, setS0] = useState(I41_DEFAULT.S0)
  const r = useMemo(() => runStock(I, O, S0), [I, O, S0])
  const reset = () => {
    setI([...I41_DEFAULT.I])
    setO([...I41_DEFAULT.O])
    setS0(I41_DEFAULT.S0)
  }
  const setAt = (arr: number[], set: (a: number[]) => void, k: number) => (v: number) => set(arr.map((x, i) => (i === k ? v : x)))
  const sMax = Math.max(10, ...r.S)
  const yTop = Math.ceil((sMax * 1.1) / 50) * 50
  const stopAt = r.emptiedAt ?? r.S.length - 1
  const line = r.S.slice(0, stopAt + 1).map((v, i) => [i, v] as [number, number])
  const rises = r.rising
  const shade = (c: ChartCtx) =>
    rises.map((q) => <BandRect key={q} c={c} x={[q - 1, q]} series="lib-c2" opacity={0.09} />)
  return (
    <Fig id="i4-1" number="4.2" kind="Interactive" title="Test stock-flow consistency by editing joining and leaving." note="Joining and leaving are flows in thousand subscribers per quarter; the line is the stock. Change any flow and the stock follows the running sum of the difference.">
      <p className="label-mono mb-3 text-ink-muted">Joining I (thousand per quarter)</p>
      <ControlGrid>
        {I.map((v, k) => (
          <SliderField key={k} label={`Joining I${k + 1}`} value={v} min={0} max={60} step={1} unit="thousand" onChange={setAt(I, setI, k)} format={(x) => f(x, 0)} />
        ))}
      </ControlGrid>
      <p className="label-mono mb-3 mt-6 text-ink-muted">Leaving O (thousand per quarter)</p>
      <ControlGrid>
        {O.map((v, k) => (
          <SliderField key={k} label={`Leaving O${k + 1}`} value={v} min={0} max={60} step={1} unit="thousand" onChange={setAt(O, setO, k)} format={(x) => f(x, 0)} />
        ))}
      </ControlGrid>
      <div className="mt-6">
        <SliderField label="Start stock S0" value={S0} min={0} max={400} step={1} unit="thousand" onChange={setS0} format={(x) => f(x, 0)} />
      </div>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 space-y-5">
        <Panel title="Subscribers S (thousand)">
          <ChartPlot x={[0, 8]} y={[0, yTop]} xTicks={qTicks} yTicks={tidy(0, yTop, 5)} yLabel="thousand" height={h210} label={`Subscriber stock at the end of quarters 0 to 8: ${r.S.map((v) => f(v, 0)).join(', ')} thousand. ${r.peakQuarter ? `Peak ${f(r.peakValue, 0)} thousand at the end of quarter ${r.peakQuarter}.` : r.noPeak}`}>
            {(c) => (
              <g>
                {shade(c)}
                {r.peakQuarter ? <VLine c={c} x={r.peakQuarter} series="muted" dash="2 3" /> : null}
                <Curve c={c} pts={line} series="lib-c1" />
                {line.map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c1" r={3} />
                ))}
                {r.peakQuarter ? <Pt c={c} x={r.peakQuarter} y={r.peakValue} series="lib-c1" r={6} /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Joining I and leaving O (thousand per quarter)">
          <ChartPlot x={[0, 8]} y={[0, 60]} xTicks={qTicks} yTicks={[0, 20, 40, 60]} xLabel="Quarter" yLabel="thousand / quarter" height={(w) => h210(w) + 22} label={`Joining ${I.join(', ')} and leaving ${O.join(', ')} thousand per quarter in quarters 1 to 8. The stock rises in quarters ${rises.length ? rises.join(', ') : 'none'}.`}>
            {(c) => (
              <g>
                {shade(c)}
                <Curve c={c} pts={stepPts(qEdges, I)} series="lib-c2" />
                <Curve c={c} pts={stepPts(qEdges, O)} series="lib-c3" />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Stock S' },
          { swatch: lineSwatch(STROKE[1]), label: 'Joining I' },
          { swatch: lineSwatch(STROKE[2]), label: 'Leaving O' },
          { swatch: boxSw(1, true), label: 'quarters where I > O (stock rises)' },
        ]}
      />
      {r.emptiedAt ? <Status>Stock cannot be negative: leaving exceeds what is available (quarter {r.emptiedAt}). The line stops at 0.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Peak" value={r.peakQuarter ? `Peak ${f(r.peakValue, 0)} thousand at the end of quarter ${r.peakQuarter}` : r.noPeak} emphasis />
        <Stat label="Maximum net flow" value={`${f(r.maxNet, 0)} thousand per quarter`} sub={`quarter ${r.maxNetQuarter}`} />
        <Stat label="Stock rises in quarters" value={rises.length ? rises.join(', ') : 'none'} />
      </StatGrid>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label="Stock at each quarter (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">S at each quarter (thousand)</caption>
          <thead>
            <tr className="border-b border-line-strong">
              {Q.map((q) => (
                <th key={q} className="px-3 py-1 text-right font-normal text-ink-muted">
                  Q{q}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {r.S.map((v, q) => (
                <td key={q} className="px-3 py-1 text-right font-mono">
                  {f(v, 0)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42Fig() {
  const { K, S0, r } = F42
  const g = fitRate(K, S0, r, 2)
  const S = useMemo(() => sample((t) => logistic(t, K, S0, r), 0, 10, 200), [K, S0, r])
  const Ein = useMemo(() => sample((t) => S0 * Math.exp(g * t), 0, 2, 40), [S0, g])
  const Eout = useMemo(() => sample((t) => S0 * Math.exp(g * t), 2, 10, 200), [S0, g])
  const tInf = inflectionTime(K, S0, r)
  const tTop = Math.log(1200 / S0) / g
  const E = (t: number) => S0 * Math.exp(g * t)
  return (
    <Fig id="f4-2" number="4.3" title="Two years of data cannot show the limit: exponential extrapolation against the logistic curve." note="The shaded years are all the analyst saw. The fitted exponential tracks the data inside the window and diverges after it; the real curve bends at half capacity.">
      <ChartPlot x={[0, 10]} y={[0, 1200]} xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} yTicks={[0, 200, 400, 600, 800, 1000, 1200]} xLabel="Years" yLabel="users (thousand)" height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.65)))} label="Users in thousand against years 0 to 10. The logistic curve S(t) = 1000 / (1 + 99 e^(−0.9 t)) rises from 10 through 57.6 at year 2, 269.9 at year 4, half capacity 500 at its inflection at year 5.11, and 931.2 at year 8, toward K = 1000. The exponential E(t) = 10 e^(0.8754 t) fitted to the first two years tracks the curve inside the window, is 1.23 times S at year 4, leaves the chart at 1200 about year 5.5 and reaches 10,999 at year 8, 11.8 times the logistic.">
        {(c) => (
          <g>
            <BandRect c={c} x={[0, 2]} series="muted" opacity={0.14} />
            <Seg c={c} a={[0, K]} b={[10, K]} series="muted" dash="6 4" />
            <VLine c={c} x={tInf} series="muted" dash="2 3" />
            <ClipG c={c}>
              <Curve c={c} pts={Eout} series="lib-c2" dash="7 5" />
              <Curve c={c} pts={Ein} series="lib-c2" />
              <Curve c={c} pts={S} series="lib-c1" />
            </ClipG>
            {[2, 4, 8].map((t) => (
              <Pt key={t} c={c} x={t} y={logistic(t, K, S0, r)} series="lib-c1" r={4.5} />
            ))}
            <Pt c={c} x={tInf} y={500} series="lib-ink" r={5} open />
            <HaloText x={c.sx(1)} y={c.box.t + 16} anchor="middle" size={12}>
              observed
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(K) - 6} anchor="end" size={12}>
              K = 1000
            </HaloText>
            <HaloText x={c.sx(2) + 8} y={c.sy(logistic(2, K, S0, r)) - 12} size={12} series="lib-c1">
              S(2) = 57.6
            </HaloText>
            <HaloText x={c.sx(4) + 8} y={c.sy(logistic(4, K, S0, r)) + 16} size={12} series="lib-c1">
              S(4) = 269.9
            </HaloText>
            <HaloText x={c.sx(tInf) + 8} y={c.sy(500) + 16} size={12}>
              inflection: t = 5.11, S = 500
            </HaloText>
            <HaloText x={c.sx(8) - 6} y={c.sy(logistic(8, K, S0, r)) + 20} anchor="end" size={12} series="lib-c1">
              S(8) = 931.2
            </HaloText>
            <HaloText x={c.sx(4) - 8} y={c.sy(E(4)) - 10} anchor="end" size={12} series="lib-c2">
              E/S = 1.23
            </HaloText>
            <HaloText x={c.sx(8) + 8} y={c.sy(1090)} size={12} series="lib-c2">
              E/S = 11.8
            </HaloText>
            <polygon points={`${c.sx(tTop)},${c.box.t + 1} ${c.sx(tTop) - 5},${c.box.t + 11} ${c.sx(tTop) + 5},${c.box.t + 11}`} style={{ fill: 'var(--lib-c2)' }} />
            <HaloText x={c.sx(tTop) - 8} y={c.box.t + 24} anchor="end" size={12} series="lib-c2">
              E reaches 10,999 at year 8
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Logistic S(t), the true path' },
          { swatch: lineSwatch(STROKE[1]), label: 'Exponential E(t) fitted to years 0 to 2 (dashed after the window)' },
          { swatch: boxSw(0, true), label: 'observed window' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'capacity K = 1000' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

function I42Fig() {
  const [s, setS] = useState<I42State>(I42_DEFAULT)
  const set = <K extends keyof I42State>(k: K) => (v: I42State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i42(s), [s])
  const g = r.g
  const tmax = 12
  const Spts = useMemo(() => (r.valid ? sample((t) => logistic(t, s.K, s.S0, s.r), 0, tmax, 200) : []), [r.valid, s.K, s.S0, s.r])
  const Ein = useMemo(() => (r.valid ? sample((t) => s.S0 * Math.exp(g * t), 0, s.w, 40) : []), [r.valid, s.S0, g, s.w])
  const Eout = useMemo(() => (r.valid ? sample((t) => s.S0 * Math.exp(g * t), s.w, tmax, 200) : []), [r.valid, s.S0, g, s.w])
  const lg = s.log
  const yv = (v: number) => (lg ? Math.log10(Math.max(v, 1e-9)) : v)
  const lo = lg ? Math.floor(Math.log10(Math.max(0.1, s.S0))) : 0
  const hi = lg ? Math.max(Math.ceil(Math.log10(s.K * 1.2)), 3) : Math.ceil((s.K * 1.2) / 200) * 200
  const yTicks = lg ? Array.from({ length: hi - lo + 1 }, (_, i) => lo + i) : tidy(0, hi, 6)
  const plot = (pts: [number, number][]) => pts.map(([x, y]) => [x, yv(y)] as [number, number])
  const eT = r.valid ? thousandsText(r.ET, 1) : '—'
  return (
    <Fig id="i4-2" number="4.4" kind="Interactive" title="Change the observation window and see how far the extrapolation misses." note="Axes are time in years and users in thousands. Moving the window end changes only what the analyst is allowed to see; the true curve does not change.">
      <ControlGrid>
        <SliderField label="Window end w" value={s.w} min={0.5} max={8} step={0.5} unit="years" onChange={set('w')} format={(v) => f(v, 1)} />
        <SliderField label="Forecast time T" value={s.T} min={1} max={12} step={0.5} unit="years" onChange={set('T')} format={(v) => f(v, 1)} />
        <SliderField label="Capacity K" value={s.K} min={200} max={5000} step={100} unit="thousand" onChange={set('K')} format={(v) => f(v, 0)} />
        <SliderField label="Growth rate r" value={s.r} min={0.2} max={1.5} step={0.1} unit="per year" onChange={set('r')} format={(v) => f(v, 1)} />
        <SliderField label="Initial users S0" value={s.S0} min={1} max={50} step={1} unit="thousand" onChange={set('S0')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <Toggle label="Vertical axis" value={lg ? 'log' : 'linear'} onChange={(v) => set('log')(v === 'log')} options={[{ value: 'linear', label: 'Linear' }, { value: 'log', label: 'Log' }]} />
        <ResetButton onClick={() => setS(I42_DEFAULT)} />
      </ButtonRow>
      {r.valid ? (
        <div className="mt-4">
          <ChartPlot x={[0, tmax]} y={[lg ? lo : 0, lg ? hi : hi]} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={yTicks} yFormat={lg ? (v) => (10 ** v).toLocaleString('en-US') : undefined} xLabel="Years" yLabel={lg ? 'users (thousand, log scale)' : 'users (thousand)'} height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.65)))} label={`Users in thousand against years 0 to 12. True logistic curve toward K = ${s.K}; exponential fitted to the first ${s.w} years with growth rate ${f(g, 4)} per year. At T = ${s.T} years the true value is ${f(r.ST, 1)} and the extrapolation is ${eT}; ratio ${thousandsText(r.ratio, 2)}.`}>
            {(c) => (
              <g>
                <BandRect c={c} x={[0, s.w]} series="muted" opacity={0.14} />
                <Seg c={c} a={[0, yv(s.K)]} b={[tmax, yv(s.K)]} series="muted" dash="6 4" />
                <VLine c={c} x={s.T} series="lib-ink" dash="2 3" />
                <ClipG c={c}>
                  <Curve c={c} pts={plot(Eout)} series="lib-c2" dash="7 5" />
                  <Curve c={c} pts={plot(Ein)} series="lib-c2" />
                  <Curve c={c} pts={plot(Spts)} series="lib-c1" />
                </ClipG>
                <Pt c={c} x={s.T} y={yv(r.ST)} series="lib-c1" r={5} />
                {yv(r.ET) <= (lg ? hi : hi) ? <Pt c={c} x={s.T} y={yv(r.ET)} series="lib-c2" r={5} /> : null}
                <HaloText x={c.box.r - 4} y={c.sy(yv(s.K)) - 6} anchor="end" size={12}>
                  K = {s.K}
                </HaloText>
                <HaloText x={Math.min(c.sx(s.T) + 6, c.box.r - 60)} y={c.box.b - 8} size={12}>
                  T = {f(s.T, 1)}
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </div>
      ) : null}
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'True logistic S(t)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Fitted exponential E(t) (dashed after the window)' },
          { swatch: boxSw(0, true), label: 'observation window' },
          { swatch: lineSwatch('stroke-ink', '2 3'), label: 'forecast time T' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'capacity K' },
        ]}
      />
      {!r.valid ? <Status>{r.note}</Status> : null}
      {r.note && r.valid ? <Status>{r.note}</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Fitted growth rate g" value={`${f(g, 4)} per year`} />
        <Stat label="True S(T), thousand" value={f(r.ST, 1)} />
        <Stat label="Extrapolated E(T), thousand" value={eT} />
        <Stat label="Ratio E(T) / S(T)" value={r.valid ? thousandsText(r.ratio, 2) : '—'} emphasis />
        <Stat label="Inflection time ln(K/S0 − 1) / r" value={`${f(r.inflection, 2)} years`} />
      </StatGrid>
      <Hint>Defaults give g = 0.8754, S(8) = 931.2, E(8) = 10,999.0, ratio 11.81 and inflection 5.11.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

/** f4-3 for narrow containers: boundary on the left, the exogenous Income and the dashed "widen the boundary" arrow in a strip on the right, the excluded cloud below. */
function F43Narrow() {
  return (
    <g>
      <rect x={6} y={36} width={200} height={310} rx={24} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={2} strokeDasharray="10 5" />
      <DText x={106} y={54} lines={['model boundary']} role="muted" size={12.5} italic />
      <DArrow pts={[[82, 108], [128, 108]]} role="c1" width={2.6} />
      <DArrow pts={[[160, 124], [160, 188]]} role="c1" width={2.6} />
      <DArrow pts={[[134, 208], [98, 208]]} role="c1" width={2.6} />
      <DArrow pts={[[55, 192], [55, 126]]} role="c1" width={2.6} />
      <DArrow pts={[[40, 228], [24, 258], [40, 286]]} role="c2" width={2.6} />
      <DArrow pts={[[70, 286], [86, 258], [70, 228]]} role="c2" width={2.6} />
      <DArrow pts={[[224, 108], [192, 108]]} role="c4" width={2.2} />
      <DArrow pts={[[186, 206], [246, 190], [250, 128]]} role="muted" width={1.8} dashed />
      <DText x={55} y={108} lines={['Price']} size={14} bold />
      <DText x={160} y={108} lines={['Demand']} size={14} bold />
      <DText x={160} y={208} lines={['Sales']} size={14} bold />
      <DText x={55} y={208} lines={['Inventory']} size={14} bold />
      <DText x={55} y={306} lines={['Production']} size={14} bold />
      <DText x={250} y={108} lines={['Income']} role="c4" size={14} bold />
      <DText x={108} y={158} lines={['loop 1']} role="c1" size={13.5} bold />
      <DText x={134} y={262} lines={['loop 2']} role="c2" size={13.5} bold />
      <DText x={250} y={60} lines={['exogenous:', 'no arrow', 'back']} role="c4" size={12.5} />
      <DText x={250} y={262} lines={['if income', 'responds', 'to sales,', 'widen the', 'boundary']} role="muted" size={12.5} />
      <Cloud x={46} y={392} scale={1.2} />
      <DText x={90} y={392} lines={['Global economy', '(excluded)']} anchor="start" role="muted" size={12.5} />
    </g>
  )
}

function F43Fig() {
  const lab = (x: number, y: number, t: string, role: 'ink' | 'c1' | 'c2' | 'c4' = 'ink') => <DText x={x} y={y} lines={[t]} role={role} size={13.5} bold />
  return (
    <Fig id="f4-3" number="4.5" title="The model boundary encloses the variables that sit on feedback loops." evidence={['SYNTHESIS']} note="Solid arrows are the relations in Worked Example 4.6. The boundary is drawn around the loops needed to explain the pattern, not around everything important.">
      <DiagramFrame w={660} h={360} minWidth={590} maxWidth={700} narrow={{ w: 288, h: 420, maxWidth: 400, children: <F43Narrow /> }} label="Model boundary diagram. Inside a rounded boundary: Price, Demand, Sales, Inventory and Production. Price to Demand, Demand to Sales, Sales to Inventory and Inventory to Price form a four-variable feedback loop. Inventory to Production and Production to Inventory form a two-variable loop. Income, outside the boundary, has an arrow to Demand and no arrow back, so it is exogenous. A dashed arrow from Sales to Income shows what would force the boundary wider. A cloud labelled Global economy is excluded.">
        <rect x={20} y={30} width={450} height={310} rx={28} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={2} strokeDasharray="10 5" />
        <DText x={245} y={50} lines={['model boundary']} role="muted" size={12.5} italic />
        {/* 4-variable loop, clockwise: Price → Demand → Sales → Inventory → Price */}
        <DArrow pts={[[196, 96], [270, 96], [306, 96]]} role="c1" width={2.6} />
        <DArrow pts={[[370, 120], [370, 150], [370, 168]]} role="c1" width={2.6} />
        <DArrow pts={[[306, 200], [250, 200], [196, 200]]} role="c1" width={2.6} />
        <DArrow pts={[[150, 178], [150, 150], [150, 126]]} role="c1" width={2.6} />
        {/* 2-variable loop Inventory ↔ Production */}
        <DArrow pts={[[130, 224], [114, 252], [130, 276]]} role="c2" width={2.6} />
        <DArrow pts={[[170, 276], [186, 252], [170, 224]]} role="c2" width={2.6} />
        {/* exogenous input */}
        <DArrow pts={[[545, 96], [470, 96], [404, 96]]} role="c4" width={2.2} />
        <DArrow pts={[[420, 186], [500, 160], [560, 120]]} role="muted" width={1.8} dashed />
        <DText x={150} y={96} lines={['Price']} size={14} bold />
        <DText x={370} y={96} lines={['Demand']} size={14} bold />
        <DText x={370} y={200} lines={['Sales']} size={14} bold />
        <DText x={150} y={200} lines={['Inventory']} size={14} bold />
        <DText x={150} y={300} lines={['Production']} size={14} bold />
        <DText x={590} y={98} lines={['Income']} role="c4" size={14} bold />
        {lab(260, 148, 'loop 1', 'c1')}
        {lab(60, 252, 'loop 2', 'c2')}
        <Cloud x={575} y={290} scale={1.6} />
        <DText x={575} y={330} lines={['Global economy', '(excluded)']} role="muted" size={12.5} />
        <DText x={565} y={208} lines={['if income responds', 'to sales, widen', 'the boundary']} role="muted" size={12.5} anchor="middle" />
        <DText x={590} y={55} lines={['exogenous:', 'no arrow back']} role="c4" size={12.5} />
      </DiagramFrame>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'four-variable loop: Price, Demand, Sales, Inventory' },
          { swatch: lineSwatch(STROKE[1]), label: 'two-variable loop: Inventory, Production' },
          { swatch: lineSwatch(STROKE[3]), label: 'exogenous input (Income)' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'optional link: boundary would widen' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-3':
      return <F43Fig />
    default:
      return null
  }
}
