import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, BandRect, ClipG, Curve, Fig, HaloText, Hint, Panel, Pt, STROKE, Seg, Status, VLine, boxSw, decimate, f, sample, tidy, type ChartCtx } from './shared'
import { DArrow, DBox, DText, DiagramFrame, LoopMark, Pipe, Sign, Valve, arrowMid, roleColour, type Pnt, type Role } from './diagram'
import { padRange } from './math-ch07'
import { CldBody, SymbolKey } from './cld'
import { BASS_NARROW } from './cld-data'
import {
  I101_DEFAULT,
  I102_DEFAULT,
  bassPoint,
  fwa,
  fwaLinear,
  i101,
  i102,
  mbAt,
  simulateMb,
  MB_BASE,
  type I101State,
  type MbParams,
  type MbRun,
} from './math-ch10'

const hh = (w: number) => Math.round(Math.min(260, Math.max(190, w * 0.4)))

/* ───────────────────────── f10-1 ───────────────────────── */

function Link({ pts, sign, role = 'muted', width = 1.4 }: { pts: Pnt[]; sign?: '+' | '−'; role?: Role; width?: number }) {
  const m = arrowMid(pts)
  return (
    <g>
      <DArrow pts={pts} role={role} width={width} />
      {sign ? <Sign x={m[0]} y={m[1]} s={sign} role={role} /> : null}
    </g>
  )
}

const BASS_KEY = [
  { sym: 'P', text: 'Potential Adopters P (stock)' },
  { sym: 'A', text: 'Adopters A (stock)' },
  { sym: 'AR', text: 'Adoption Rate AR = AA + AW (the flow from P to A)' },
  { sym: 'AA', text: 'Adoption from Advertising AA = a P' },
  { sym: 'AW', text: 'Adoption from Word of Mouth AW = c i P A / N' },
  { sym: 'a', text: 'a (input): the coefficient in AA = a P' },
  { sym: 'i', text: 'Adoption Fraction i (input)' },
  { sym: 'SC', text: 'Social Contacts SC = c P' },
  { sym: 'c', text: 'Contact rate c (input)' },
  { sym: 'CA', text: 'Contacts with Adopters CA = c P A / N' },
  { sym: 'PCA', text: 'Probability of Contact with Adopters PCA = A / N' },
  { sym: 'N', text: 'Total population N (input)' },
  { sym: 'R', text: 'reinforcing loop Word of Mouth (A, PCA, CA, AW, AR, A)' },
  { sym: 'B1, B2', text: 'balancing loops Market Saturation (through AA, or through AW)' },
]

function F101Fig() {
  return (
    <Fig id="f10-1" number="10.1" title="The Bass diffusion model: two stocks, two sources of adoption, one reinforcing and two balancing loops." evidence={['SYNTHESIS']} note="Boxes are stocks, the thick pipe is the flow, thin arrows are information with polarity signs. R reinforces; each B counteracts through the shrinking stock of potential adopters.">
      <DiagramFrame
        w={720}
        h={480}
        minWidth={700}
        maxWidth={760}
        narrow={{
          w: BASS_NARROW.w,
          h: BASS_NARROW.h,
          maxWidth: 380,
          children: (
            <CldBody
              layout={BASS_NARROW}
              under={
                <g>
                  <Pipe x1={64} x2={224} y={200} />
                  <Valve x={144} y={200} />
                  <Sign x={92} y={182} s="−" role="c2" />
                  <Sign x={204} y={182} s="+" role="c1" />
                </g>
              }
              over={
                <g>
                  <DText x={172} y={218} lines={['AR']} bold size={13} />
                  <LoopMark cx={196} cy={246} r={16} clockwise code="R" role="c1" />
                  <LoopMark cx={116} cy={148} r={16} clockwise code="B1" role="c2" />
                  <LoopMark cx={118} cy={236} r={16} clockwise={false} code="B2" role="c2" />
                </g>
              }
            />
          ),
          after: <SymbolKey title="Key to the symbols of the Bass diagram" items={BASS_KEY} />,
        }}
        label="Stock-and-flow diagram of the Bass model. The stock Potential Adopters P flows through the valve Adoption Rate AR = AA + AW into the stock Adopters A. Adoption from Advertising AA = a P is fed by P (+) and a (+); Adoption from Word of Mouth AW = c i P A / N is fed by P (+), the adoption fraction i (+), the probability of contact with adopters PCA = A / N (+) and contacts with adopters CA = c P A / N (+). Social contacts SC = c P come from P (+) and the contact rate c (+) and feed CA (+); PCA feeds CA (+); A feeds PCA (+) and N feeds PCA (−). AA and AW feed AR (+). Loop R Word of Mouth runs through A, PCA, CA, AW, AR and back to A, all links positive. Two balancing loops B1 and B2 Market Saturation run from AR (−) to P and back through AA or through AW to AR."
      >
        {/* stocks, flow */}
        <DBox x={20} y={205} w={130} h={56} lines={['Potential', 'Adopters P']} role="c1" bold />
        <DBox x={570} y={205} w={130} h={56} lines={['Adopters A']} role="c1" bold />
        <Pipe x1={150} x2={570} y={233} />
        <Valve x={360} y={233} />
        <DText x={330} y={268} lines={['Adoption Rate AR = AA + AW']} bold size={12.5} />
        <Sign x={170} y={216} s="−" role="c2" />
        <Sign x={550} y={216} s="+" role="c1" />
        {/* advertising */}
        <DText x={250} y={112} lines={['Adoption from', 'Advertising AA = a P']} size={12.5} />
        <DText x={175} y={182} lines={['a']} role="muted" size={13} italic />
        <Link pts={[[183, 172], [208, 142], [222, 130]]} sign="+" role="c2" />
        <Link pts={[[110, 203], [135, 152], [190, 120]]} sign="+" role="c2" />
        <Link pts={[[262, 130], [310, 175], [342, 216]]} sign="+" role="c2" />
        {/* word of mouth */}
        <DText x={510} y={112} lines={['Adoption from Word of Mouth', 'AW = c i P A / N']} size={12.5} />
        <DText x={668} y={60} lines={['Adoption', 'Fraction i']} role="muted" size={12.5} />
        <Link pts={[[650, 74], [618, 96], [606, 106]]} sign="+" role="c2" />
        <Link pts={[[40, 203], [200, -55], [440, 96]]} sign="+" role="c2" />
        <Link pts={[[474, 130], [420, 180], [378, 216]]} sign="+" role="c1" width={2.4} />
        <Link pts={[[590, 322], [572, 230], [560, 134]]} sign="+" />
        {/* contacts chain */}
        <DText x={150} y={372} lines={['Social Contacts', 'SC = c P']} size={12.5} />
        <DText x={40} y={445} lines={['Contact rate c']} role="muted" size={12.5} anchor="start" />
        <Link pts={[[70, 263], [78, 322], [100, 352]]} sign="+" />
        <Link pts={[[70, 436], [80, 405], [100, 386]]} sign="+" />
        <DText x={400} y={404} lines={['Contacts with Adopters', 'CA = c P A / N']} size={12.5} />
        <Link pts={[[212, 376], [270, 388], [316, 396]]} sign="+" />
        <DText x={585} y={345} lines={['Probability of Contact', 'with Adopters PCA = A / N']} size={12.5} />
        <Link pts={[[510, 360], [490, 378], [474, 390]]} sign="+" role="c1" width={2.4} />
        <Link pts={[[632, 263], [632, 296], [628, 316]]} sign="+" role="c1" width={2.4} />
        <DText x={660} y={450} lines={['Total population N']} role="muted" size={12.5} />
        <Link pts={[[660, 438], [655, 404], [645, 372]]} sign="−" />
        <Link pts={[[432, 387], [520, 300], [500, 134]]} sign="+" role="c1" width={2.4} />
        {/* loop markers */}
        <LoopMark cx={440} cy={318} r={19} clockwise code="R" role="c1" />
        <LoopMark cx={205} cy={300} r={19} clockwise={false} code="B1" role="c2" />
        <LoopMark cx={285} cy={322} r={19} clockwise={false} code="B2" role="c2" />
      </DiagramFrame>
      <div className="mt-3 rounded-sm border border-line px-3 py-2 text-sm leading-relaxed text-ink-muted">
        <span className="label-mono block pb-1 text-ink-muted">Parameters</span>N = 100 million households, a = 0.02 per year, c = 10 per year, i = 0.05 (q = c i = 0.5 per year).
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'R: word of mouth (every link positive)' },
          { swatch: boxSw(1), label: 'B1, B2: market saturation (AR drains P, which feeds AA or AW)' },
          { swatch: <span className="font-mono text-xs text-ink-muted">grey</span>, label: 'other information links, parameters' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

const T_PEAK = 6.19
const T_CROSS = 1.41

/** Light R / B tint behind the plot: R (c2) before the balance point, B (c4) after. */
function Tint({ c, t, tMax }: { c: ChartCtx; t: number | null; tMax: number }) {
  if (t === null) return <BandRect c={c} x={[0, tMax]} series="lib-c4" opacity={0.1} />
  return (
    <g>
      <BandRect c={c} x={[0, t]} series="lib-c2" opacity={0.1} />
      <BandRect c={c} x={[t, tMax]} series="lib-c4" opacity={0.1} />
    </g>
  )
}

function F102Fig() {
  const a = 0.02
  const q = 0.5
  const N = 100
  const top = useMemo(() => sample((t) => bassPoint(a, q, N, t).A, 0, 20, 240), [])
  const AR = useMemo(() => sample((t) => bassPoint(a, q, N, t).AR, 0, 20, 240), [])
  const AA = useMemo(() => sample((t) => bassPoint(a, q, N, t).AA, 0, 20, 240), [])
  const AW = useMemo(() => sample((t) => bassPoint(a, q, N, t).AW, 0, 20, 240), [])
  const xT = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  const dots: [number, number][] = [[2, 6.57], [4, 21.22], [6, 45.43], [8, 70.81], [10, 87.4], [15, 98.95], [20, 99.92]]
  return (
    <Fig id="f10-2" number="10.2" title="The base case of the Bass model: adopters follow an S, the adoption rate follows a hump, and the dominance shifts at the peak." note="Top: households that have adopted. Bottom: adoption rate and its two sources. The rate peaks (13.52 million households per year) when 48 percent of households have adopted.">
      <div className="space-y-4">
        <Panel title="Adopters A(t) (million households)">
          <ChartPlot x={[0, 20]} y={[0, 100]} xTicks={xT} yTicks={[0, 20, 40, 60, 80, 100]} yLabel="million households" height={(w) => hh(w) + 30} label="Adopters over 20 years in the base case: a = 0.02, q = 0.5, N = 100 million households. Adopters are 6.57 at year 2, 21.22 at 4, 45.43 at 6, 70.81 at 8, 87.40 at 10, 98.95 at 15 and 99.92 at 20. The adoption rate peaks at 6.19 years, when 48 million households have adopted. Before that the reinforcing loop dominates, after it the balancing loops.">
            {(c) => (
              <g>
                <Tint c={c} t={T_PEAK} tMax={20} />
                <Seg c={c} a={[0, 100]} b={[20, 100]} series="muted" dash="2 3" />
                <Seg c={c} a={[0, 48]} b={[20, 48]} series="muted" dash="6 4" />
                <VLine c={c} x={T_CROSS} series="muted" dash="2 3" />
                <VLine c={c} x={T_PEAK} series="muted" dash="2 3" />
                <Curve c={c} pts={top} series="lib-c1" width={2.4} />
                {dots.map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c1" r={4.5} open />
                ))}
                {dots.map(([x, y]) => (
                  <HaloText key={`l${x}`} x={c.sx(x) + (x === 20 ? -6 : 7)} y={c.sy(y) + 16} anchor={x === 20 ? 'end' : 'start'} series="lib-c1">
                    {f(y, 2)}
                  </HaloText>
                ))}
                <HaloText x={c.box.r - 4} y={c.sy(48) - 6} anchor="end">
                  A* = 48 at the peak rate
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(100) + 14} anchor="end" series="muted">
                  N
                </HaloText>
                <HaloText x={c.sx(T_CROSS) - 4} y={c.box.t + 14} anchor="end">
                  1.41
                </HaloText>
                <HaloText x={c.sx(T_PEAK) + 4} y={c.sy(30)}>
                  6.19
                </HaloText>
                <HaloText x={c.box.l + 6} y={c.sy(88)} series="lib-c2" bold>
                  R dominates
                </HaloText>
                <HaloText x={c.sx(T_PEAK) + 6} y={c.sy(8)} series="lib-c4" bold>
                  B dominates
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Adoption rate AR = AA + AW (million households per year)">
          <ChartPlot x={[0, 20]} y={[0, 15]} xTicks={xT} yTicks={[0, 3, 6, 9, 12, 15]} xLabel="Years" yLabel="million households / year" height={(w) => hh(w) + 40} label="Adoption rate over 20 years in the base case. Adoption from advertising falls from 2.00 at time 0 to 1.04 at 6.19 years. Adoption from word of mouth overtakes advertising at 1.41 years. The total rate peaks at 13.52 million households per year at 6.19 years.">
            {(c) => (
              <g>
                <Tint c={c} t={T_PEAK} tMax={20} />
                <VLine c={c} x={T_CROSS} series="muted" dash="2 3" />
                <VLine c={c} x={T_PEAK} series="muted" dash="2 3" />
                <Curve c={c} pts={AA} series="lib-c3" width={2.2} />
                <Curve c={c} pts={AW} series="lib-c2" width={2.2} />
                <Curve c={c} pts={AR} series="lib-c1" width={2.6} />
                <Pt c={c} x={T_PEAK} y={13.52} series="lib-c1" r={5.5} />
                <HaloText x={c.sx(T_PEAK) + 9} y={c.sy(13.52) - 2} series="lib-c1" bold>
                  13.52
                </HaloText>
                <Pt c={c} x={0} y={2} series="lib-c3" r={4.5} open />
                <HaloText x={c.sx(0) + 8} y={c.sy(2) - 7} series="lib-c3">
                  2.00
                </HaloText>
                <Pt c={c} x={T_PEAK} y={1.04} series="lib-c3" r={4.5} open />
                <HaloText x={c.sx(T_PEAK) + 8} y={c.sy(1.04) - 7} series="lib-c3">
                  1.04
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Adopters A and total adoption rate AR' },
          { swatch: lineSwatch(STROKE[2]), label: 'Adoption from advertising AA' },
          { swatch: lineSwatch(STROKE[1]), label: 'Adoption from word of mouth AW' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 't = 1.41: AW overtakes AA;  t = 6.19: dominance shifts from reinforcing to balancing' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'A* = 48 at the peak rate' },
          { swatch: boxSw(1, true), label: 'R dominates (before 6.19)' },
          { swatch: boxSw(3, true), label: 'B dominates (after 6.19)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const NO_PEAK = 'q is not larger than a: no reinforcing phase, the adoption rate falls from the start'

function I101Fig() {
  const [s, setS] = useState<I101State>(I101_DEFAULT)
  const set = <K extends keyof I101State>(k: K) => (v: I101State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i101(s), [s])
  const { a, q, N } = s
  const T = r.tMax
  const { A, AR, AA, AW, GR, GB } = useMemo(() => {
    const mk = (g: (t: number) => number) => sample(g, 0, T, 240)
    return {
      A: mk((t) => bassPoint(a, q, N, t).A),
      AR: mk((t) => bassPoint(a, q, N, t).AR),
      AA: mk((t) => bassPoint(a, q, N, t).AA),
      AW: mk((t) => bassPoint(a, q, N, t).AW),
      GR: mk((t) => bassPoint(a, q, N, t).GR),
      GB: mk((t) => bassPoint(a, q, N, t).GB),
    }
  }, [a, q, N, T])
  const arMax = Math.max(...AR.map((p) => p[1]), ...AA.map((p) => p[1]), ...AW.map((p) => p[1]))
  const arTop = Math.max(arMax * 1.15, 1e-6)
  const xT = tidy(0, T, 7)
  const pk = r.peak
  const tp = pk ? pk.t : null
  const gTop = Math.max(...GR.map((p) => p[1]), ...GB.map((p) => p[1])) * 1.1
  const gTicks = tidy(0, gTop, 4)
  return (
    <Fig id="i10-1" number="10.3" kind="Interactive" title="Bass explorer: change advertising and word of mouth and watch the S, the hump and the loop gains." note="Exact solution of dx/dt = (a + q x)(1 − x). Change q/a and watch the hump move; the curves of the two loop gains always cross at the peak of the adoption rate.">
      <ControlGrid>
        <SliderField label="Advertising effectiveness a" value={a} min={0.005} max={0.1} step={0.005} unit="1/year" onChange={set('a')} format={(v) => f(v, 3)} />
        <SliderField label="Word-of-mouth strength q = c i" value={q} min={0.05} max={1.5} step={0.05} unit="1/year" onChange={set('q')} format={(v) => f(v, 2)} />
        <SliderField label="Total population N" value={N} min={10} max={500} step={10} unit="million households" onChange={set('N')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setS(I101_DEFAULT)} />
      </ButtonRow>
      {!pk ? <Status>{NO_PEAK}.</Status> : null}
      <div className="mt-4 space-y-4">
        <Panel title="Adopters A(t) (million households)">
          <ChartPlot x={[0, T]} y={[0, N * 1.05]} xTicks={xT} yTicks={tidy(0, N * 1.05, 5)} yLabel="million households" height={(w) => hh(w) + 10} label={`Adopters over ${T} years for a = ${f(a, 3)}, q = ${f(q, 2)}, N = ${N} million households. ${pk ? `The adoption rate peaks at ${f(pk.t, 2)} years with ${f(pk.A, 1)} million adopters.` : 'No interior peak of the adoption rate.'}`}>
            {(c) => (
              <g>
                <Tint c={c} t={tp} tMax={T} />
                <Seg c={c} a={[0, N]} b={[T, N]} series="muted" dash="2 3" />
                <Curve c={c} pts={A} series="lib-c1" width={2.4} />
                {pk ? <Pt c={c} x={pk.t} y={pk.A} series="lib-c1" r={5.5} /> : null}
                <HaloText x={c.box.r - 4} y={c.sy(N) + 14} anchor="end" series="muted">
                  N = {N}
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Adoption rate AR, AA and AW (million households per year)">
          <ChartPlot x={[0, T]} y={[0, arTop]} xTicks={xT} yTicks={tidy(0, arTop, 5)} yLabel="million households / year" height={(w) => hh(w) + 10} label={`Adoption rate and its two sources over ${T} years. ${pk ? `Peak ${f(pk.AR, 2)} million households per year at ${f(pk.t, 2)} years.` : 'The rate falls from the start.'}`}>
            {(c) => (
              <g>
                <Tint c={c} t={tp} tMax={T} />
                {tp !== null ? <VLine c={c} x={tp} series="muted" dash="2 3" /> : null}
                <Curve c={c} pts={AA} series="lib-c3" width={2} />
                <Curve c={c} pts={AW} series="lib-c2" width={2} />
                <Curve c={c} pts={AR} series="lib-c1" width={2.5} />
                {pk ? <Pt c={c} x={pk.t} y={pk.AR} series="lib-c1" r={5.5} /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Loop gains: reinforcing G_R = q (1 − x), balancing G_B = a + q x (per year)">
          <ChartPlot x={[0, T]} y={[0, gTop]} xTicks={xT} yTicks={gTicks} xLabel="Years" yLabel="gain (1/year)" height={(w) => hh(w) + 30} label={`Loop gains over ${T} years. ${pk ? `The reinforcing gain starts at ${f(q, 2)} and falls; the balancing gain starts at ${f(a, 3)} and rises; they cross at the balance point, ${f(pk.t, 2)} years.` : 'The reinforcing gain stays below the balancing gain throughout; there is no balance point.'}`}>
            {(c) => (
              <g>
                <Tint c={c} t={tp} tMax={T} />
                {tp !== null ? <VLine c={c} x={tp} series="muted" dash="2 3" /> : null}
                <ClipG c={c}>
                  <Curve c={c} pts={GR} series="lib-c2" width={2.4} />
                  <Curve c={c} pts={GB} series="lib-c4" width={2.4} />
                </ClipG>
                {pk ? <Pt c={c} x={pk.t} y={a + q * pk.x} series="lib-ink" r={5.5} /> : null}
                {pk ? (
                  <HaloText x={c.sx(pk.t) + 9} y={c.sy(a + q * pk.x) - 9} bold>
                    balance point
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Adopters A, adoption rate AR' },
          { swatch: lineSwatch(STROKE[2]), label: 'AA, advertising' },
          { swatch: lineSwatch(STROKE[1]), label: 'AW, word of mouth; G_R, reinforcing gain' },
          { swatch: lineSwatch(STROKE[3]), label: 'G_B, balancing gain' },
          { swatch: boxSw(1, true), label: 'R dominates' },
          { swatch: boxSw(3, true), label: 'B dominates' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="q / a" value={f(r.ratio, 2)} emphasis />
        <Stat label="Peak time t*" value={pk ? `${f(pk.t, 2)} years` : 'no interior peak'} />
        <Stat label="Adopters at peak A*" value={pk ? `${f(pk.A, 1)} million` : '—'} />
        <Stat label="Peak adoption rate AR*" value={pk ? `${f(pk.AR, 2)} million/year` : '—'} />
        <Stat label="Time to 50 percent" value={`${f(r.t50, 2)} years`} />
        <Stat label="Time to 90 percent" value={`${f(r.t90, 2)} years`} />
        <Stat label="AW overtakes AA at" value={r.tCross !== null ? `${f(r.tCross, 2)} years` : 'never'} />
      </StatGrid>
      {!pk ? <Hint>{NO_PEAK}; the peak, the adopters at the peak, the peak rate and the crossover are not defined.</Hint> : null}
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

type Bar103 = { x: number; title: string; A: number; M: number }

/**
 * f10-3 for narrow containers: bars 80 units wide with the willing-population brackets on their right-hand sides
 * (labelled M = 40 and M = 90; the phrase "population willing to adopt" is spelled out under the bars).
 */
function F103Narrow({ bars }: { bars: Bar103[] }) {
  const y0 = 330
  const k = 2.5
  const Y = (v: number) => y0 - v * k
  const W = 80
  const xs = [32, 158]
  return (
    <g>
      <DText x={4} y={62} lines={['million households']} anchor="start" role="muted" size={12} />
      <DText x={144} y={22} lines={['price falls: willing share rises']} role="c3" bold size={12.5} />
      {[0, 20, 40, 60, 80, 100].map((v) => (
        <g key={v}>
          <line x1={26} x2={28} y1={Y(v)} y2={Y(v)} style={{ stroke: 'var(--color-ink-muted)' }} />
          <text x={23} y={Y(v) + 4} textAnchor="end" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
            {v}
          </text>
        </g>
      ))}
      <line x1={28} x2={28} y1={Y(100)} y2={y0} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
      <line x1={28} x2={284} y1={y0} y2={y0} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
      {bars.map((b, i) => {
        const x = xs[i]
        const segs: { lo: number; hi: number; role: Role; text: string }[] = [
          { lo: 0, hi: b.A, role: 'c1', text: `A = ${b.A}` },
          { lo: b.A, hi: b.M, role: 'c2', text: `P = ${b.M - b.A}` },
          { lo: b.M, hi: 100, role: 'muted', text: `N − M = ${100 - b.M}` },
        ]
        return (
          <g key={b.title}>
            {segs.map((sg) => (
              <g key={sg.text}>
                <rect x={x} y={Y(sg.hi)} width={W} height={Math.max(0, (sg.hi - sg.lo) * k)} style={{ fill: roleColour(sg.role), fillOpacity: 0.22, stroke: roleColour(sg.role) }} strokeWidth={1.75} />
                <text x={x + W / 2} y={Y((sg.lo + sg.hi) / 2) + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                  {sg.text}
                </text>
              </g>
            ))}
            <DText x={x + W / 2} y={y0 + 28} lines={b.title.split(', ')} bold size={12} />
            <path d={`M${x + W + 6},${Y(0)} h8 V${Y(b.M)} h-8`} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
            <DText x={x + W + 20} y={Y(b.M / 2)} lines={['M =', String(b.M)]} anchor="start" bold size={12} />
          </g>
        )
      })}
      <line x1={xs[0] + W} x2={xs[1]} y1={Y(40)} y2={Y(40)} style={{ stroke: 'var(--color-ink-muted)' }} strokeDasharray="4 4" />
      <DArrow pts={[[xs[0] + W + 10, Y(40) - 6], [xs[0] + W + 26, Y(90) + 40], [xs[1] - 6, Y(90) + 2]]} role="c3" width={2.4} />
      <DText x={144} y={y0 + 72} lines={['M = FWA N is the population', 'willing to adopt (A + P)']} size={12.5} />
      <DText x={144} y={y0 + 122} lines={['N = A + P + (N − M)', 'and P = M − A']} bold size={13} />
    </g>
  )
}

function F103Fig() {
  const y0 = 360
  const k = 3.3
  const Y = (v: number) => y0 - v * k
  const bars = [
    { x: 250, title: 'Price high, FWA = 0.40', A: 10, M: 40 },
    { x: 500, title: 'Price low, FWA = 0.90', A: 10, M: 90 },
  ]
  const W = 100
  return (
    <Fig id="f10-3" number="10.4" title="Three non-overlapping groups: adopters, potential adopters and those not willing, before and after a price fall." evidence={['SYNTHESIS']} note="Segment heights are millions of households. Only the willing fraction changes between the two bars; the adopters have not yet moved.">
      <DiagramFrame w={760} h={450} minWidth={680} maxWidth={780} narrow={{ w: 288, h: 500, maxWidth: 360, children: <F103Narrow bars={bars} /> }} label="Two stacked bars of 100 million households. Left bar, price high, willing fraction 0.40: adopters 10, potential adopters 30, not willing 60; the population willing to adopt is M = 40. Right bar, price low, willing fraction 0.90: adopters 10, potential adopters 80, not willing 10; M = 90. A curved arrow shows the upper line of the willing group moving from 40 to 90 when the price falls. Identities: N = A + P + (N − M) and P = M − A.">
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <g key={v}>
            <line x1={70} x2={72} y1={Y(v)} y2={Y(v)} style={{ stroke: 'var(--color-ink-muted)' }} />
            <text x={64} y={Y(v) + 4} textAnchor="end" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
              {v}
            </text>
          </g>
        ))}
        <line x1={72} x2={72} y1={Y(100)} y2={y0} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
        <line x1={72} x2={700} y1={y0} y2={y0} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
        <text transform={`translate(18 ${(Y(100) + y0) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
          million households
        </text>
        {bars.map((b, i) => {
          const segs: { lo: number; hi: number; role: Role; text: string }[] = [
            { lo: 0, hi: b.A, role: 'c1', text: `A = ${b.A}` },
            { lo: b.A, hi: b.M, role: 'c2', text: `P = ${b.M - b.A}` },
            { lo: b.M, hi: 100, role: 'muted', text: `N − M = ${100 - b.M}` },
          ]
          return (
            <g key={b.x}>
              {segs.map((sg) => (
                <g key={sg.text}>
                  <rect x={b.x} y={Y(sg.hi)} width={W} height={Math.max(0, (sg.hi - sg.lo) * k)} style={{ fill: roleColour(sg.role), fillOpacity: 0.22, stroke: roleColour(sg.role) }} strokeWidth={1.75} />
                  <text x={b.x + W / 2} y={Y((sg.lo + sg.hi) / 2) + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                    {sg.text}
                  </text>
                </g>
              ))}
              <DText x={b.x + W / 2} y={y0 + 24} lines={[b.title]} bold size={12.5} />
              {/* bracket over A + P */}
              {i === 0 ? (
                <g>
                  <path d={`M${b.x - 10},${Y(0)} h-8 V${Y(b.M)} h8`} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
                  <DText x={b.x - 26} y={Y(b.M / 2)} lines={['Population willing', 'to adopt M = FWA N', '= 40']} anchor="end" size={12.5} />
                </g>
              ) : (
                <g>
                  <path d={`M${b.x + W + 10},${Y(0)} h8 V${Y(b.M)} h-8`} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
                  <DText x={b.x + W + 26} y={Y(b.M / 2)} lines={['Population willing', 'to adopt M = 90']} anchor="start" size={12.5} />
                </g>
              )}
            </g>
          )
        })}
        <line x1={bars[0].x + W} x2={bars[1].x} y1={Y(40)} y2={Y(40)} style={{ stroke: 'var(--color-ink-muted)' }} strokeDasharray="4 4" />
        <DArrow pts={[[bars[0].x + W + 10, Y(40) - 6], [bars[0].x + W + 70, Y(90) + 40], [bars[1].x - 8, Y(90) + 2]]} role="c3" width={2.4} />
        <DText x={(bars[0].x + W + bars[1].x) / 2} y={Y(62)} lines={['price falls:', 'willing share rises']} role="c3" bold size={12.5} />
        <DText x={380} y={y0 + 66} lines={['N = A + P + (N − M)        and        P = M − A']} bold size={13.5} />
      </DiagramFrame>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'Adopters A' },
          { swatch: boxSw(1, true), label: 'Potential adopters P = M − A' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] bg-ink-muted opacity-30" />, label: 'Not willing, N − M' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

const PREF4 = 2500

function F104Fig() {
  const pts: [number, number][] = [[0, 1], [250, 0.9], [1250, 0.5], [2400, 0.04], [2500, 0], [2600, 0]]
  const solid: [number, number][] = [[-250, 1], [0, 1], [PREF4, 0], [2750, 0]]
  const dashed: [number, number][] = [[-250, fwaLinear(-250, PREF4)], [2750, fwaLinear(2750, PREF4)]]
  const xT = (w: number) => (w < 440 ? [0, 1000, 2000, 2500] : [-250, 0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500, 2750])
  const lab: Record<number, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
    0: { dx: 9, dy: -8, anchor: 'start' },
    250: { dx: 9, dy: -8, anchor: 'start' },
    1250: { dx: 9, dy: -8, anchor: 'start' },
    2400: { dx: -9, dy: -10, anchor: 'end' },
    2500: { dx: -9, dy: 20, anchor: 'end' },
    2600: { dx: 9, dy: 20, anchor: 'start' },
  }
  return (
    <Fig id="f10-4" number="10.5" title="The fraction willing to adopt falls linearly with price and is bounded between 0 and 1." note="Horizontal axis: price in dollars per unit. Vertical axis: fraction of households willing to adopt. Pref = 2500 is an illustrative value; in the assignment it is a calibration parameter.">
      <ChartPlot x={[-250, 2750]} y={[-0.1, 1.1]} xTicks={xT} yTicks={[-0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1]} xFormat={(v) => String(v)} yFormat={(v) => f(v, 1)} xLabel="Price (dollars per unit)" yLabel="fraction willing FWA" height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.62)))} label="Fraction willing to adopt against price, with reference price 2500 dollars. The dashed line (2500 − price) / 2500 runs from 1.1 at price −250 to −0.1 at price 2750. The solid bounded function equals 1 for price at or below 0, falls linearly to 0 at 2500 and equals 0 beyond. Marked points: (0, 1.00), (250, 0.90), (1250, 0.50), (2400, 0.04), (2500, 0.00), (2600, 0.00 while the dashed line is at −0.04). Bands mark price below zero as not meaningful and prices above the reference price as nobody willing.">
        {(c) => (
          <g>
            <BandRect c={c} x={[-250, 0]} series="muted" opacity={0.14} />
            <BandRect c={c} x={[PREF4, 2750]} series="muted" opacity={0.14} />
            <text transform={`translate(${(c.sx(-250) + c.sx(0)) / 2 + 4} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
              price below zero is not meaningful
            </text>
            <text transform={`translate(${(c.sx(PREF4) + c.sx(2750)) / 2 + 4} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
              above the reference price: nobody willing
            </text>
            <Curve c={c} pts={dashed} series="muted" dash="6 4" width={1.75} />
            <Curve c={c} pts={solid} series="lib-c1" width={2.6} />
            {pts.map(([x, y]) => (
              <g key={x}>
                <Pt c={c} x={x} y={y} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(x) + lab[x].dx} y={c.sy(y) + lab[x].dy} anchor={lab[x].anchor} series="lib-c1">
                  {`(${x}, ${f(fwa(x, PREF4), 2)})`}
                </HaloText>
              </g>
            ))}
            <Pt c={c} x={2600} y={-0.04} series="muted" r={4} open />
            <HaloText x={c.sx(2600) + 9} y={c.sy(-0.04) + 4} anchor="start" series="muted">
              −0.04
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'FWA = max(0, min(1, (Pref − price) / Pref))' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'unclipped (Pref − price) / Pref' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-5 / i10-2 ───────────────────────── */

/** Filled band between two series of a run, plotted against time. */
function StackBand({ c, t, lo, hi, series, opacity = 0.35 }: { c: ChartCtx; t: number[]; lo: number[]; hi: number[]; series: 'lib-c1' | 'lib-c2' | 'muted'; opacity?: number }) {
  const idx = t.map((_, i) => i).filter((i) => i % Math.max(1, Math.ceil(t.length / 400)) === 0 || i === t.length - 1)
  const up = idx.map((i) => [t[i], hi[i]] as [number, number])
  const dn = idx.map((i) => [t[i], lo[i]] as [number, number]).reverse()
  return <Area c={c} pts={[...up, ...dn]} series={series} opacity={opacity} />
}

function ModBassPlots({ run, T, Pend, ticks, topMax, arMax, priceStopsAt }: { run: MbRun; T: number; Pend: number; ticks: number[]; topMax: number; arMax: number; priceStopsAt: number | null }) {
  const { t } = run
  const AP = run.A.map((a, i) => a + run.P[i])
  const zero = t.map(() => 0)
  const Mpts = decimate(t.map((x, i) => [x, run.M[i]] as [number, number]), 500)
  const ARpts = decimate(t.map((x, i) => [x, run.AR[i]] as [number, number]), 500)
  const pricePts = decimate(t.map((x, i) => [x, run.price[i]] as [number, number]), 500)
  const pk = run.peak
  const py = (c: ChartCtx, v: number) => c.box.b - (v / 2500) * (c.box.b - c.box.t)
  const pricePath = (c: ChartCtx) => pricePts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${py(c, Math.min(2500, y)).toFixed(2)}`).join('')
  const topTicks = tidy(0, topMax, 6)
  return (
    <div className="space-y-4">
      <Panel title="Adopters, potential adopters and not willing (million households)">
        <ChartPlot x={[0, T]} y={[0, topMax]} xTicks={ticks} yTicks={topTicks} yLabel="million households" height={(w) => hh(w) + 40} label={`Stacked populations over ${T} years: adopters A, potential adopters P and those not willing N − M; their sum is the total population N. The dashed line is the willing population M. At 20 years A is ${f(mbAt(run, run.A, 20), 2)} and M is ${f(mbAt(run, run.M, 20), 2)} million households.`}>
          {(c) => (
            <g>
              <StackBand c={c} t={t} lo={zero} hi={run.A} series="lib-c1" />
              <StackBand c={c} t={t} lo={run.A} hi={AP} series="lib-c2" />
              <StackBand c={c} t={t} lo={AP} hi={run.N} series="muted" opacity={0.22} />
              <Curve c={c} pts={t.map((x, i) => [x, run.N[i]] as [number, number]).filter((_, i) => i % 4 === 0)} series="lib-ink" width={1.25} />
              <Curve c={c} pts={Mpts} series="lib-c3" dash="7 5" width={2.4} />
              {priceStopsAt !== null ? <VLine c={c} x={priceStopsAt} series="muted" dash="2 3" /> : null}
              {priceStopsAt !== null ? (
                <HaloText x={c.sx(priceStopsAt) + 5} y={c.box.t + 13} size={12}>
                  price stops falling
                </HaloText>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </Panel>
      <Panel title="Adoption rate (million households per year) and price (dollars per unit, right axis)">
        <ChartPlot x={[0, T]} y={[0, arMax]} xTicks={ticks} yTicks={tidy(0, arMax, 5)} xLabel="Years" yLabel="million households / year" padRight={58} height={(w) => hh(w) + 40} label={`Adoption rate and price over ${T} years. The adoption rate peaks at ${f(pk.AR, 2)} million households per year at ${f(pk.t, 2)} years. The price falls from 2400 dollars to ${f(Pend, 0)} dollars per unit.`}>
          {(c) => (
            <g>
              {priceStopsAt !== null ? <VLine c={c} x={priceStopsAt} series="muted" dash="2 3" /> : null}
              <Curve c={c} pts={ARpts} series="lib-c1" width={2.6} />
              {pk.AR > 1e-9 ? <Pt c={c} x={pk.t} y={pk.AR} series="lib-c1" r={5.5} /> : null}
              {pk.AR > 1e-9 ? (
                <HaloText x={c.sx(pk.t) + 9} y={c.sy(pk.AR) - 6} series="lib-c1" bold>
                  {f(pk.AR, 2)} at {f(pk.t, 2)}
                </HaloText>
              ) : null}
              <path d={pricePath(c)} className="fill-none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} strokeDasharray="2 4" />
              {[0, 500, 1000, 1500, 2000, 2500].map((v) => (
                <text key={v} x={c.box.r + 6} y={py(c, v) + 4} fontSize={11} style={{ fill: 'var(--lib-c4)' }}>
                  {v}
                </text>
              ))}
              <text transform={`translate(${c.box.r + 50} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--lib-c4)' }}>
                price ($ per unit)
              </text>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'Adopters A' },
          { swatch: boxSw(1, true), label: 'Potential adopters P' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] bg-ink-muted opacity-30" />, label: 'Not willing N − M (top edge: N)' },
          { swatch: lineSwatch(STROKE[2], '7 5'), label: 'Willing population M' },
          { swatch: lineSwatch(STROKE[0]), label: 'Adoption rate (left axis)' },
          { swatch: lineSwatch(STROKE[3], '2 4'), label: 'Price (right axis)' },
        ]}
      />
    </div>
  )
}

function F105Fig() {
  const run = useMemo(() => simulateMb({ ...MB_BASE, T: 30 }), [])
  const years = [10, 20, 30]
  return (
    <Fig id="f10-5" number="10.6" title="The modified Bass model: a moving carrying capacity, with adopters trailing the willing population." note="Top: the three populations, in millions of households; their sum is N. Bottom: adoption rate and price. Illustrative numbers, not calibrated to VCR data.">
      <ModBassPlots run={run} T={30} Pend={240} ticks={[0, 5, 10, 15, 20, 25, 30]} topMax={120} arMax={10} priceStopsAt={20} />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Values at 10, 20 and 30 years (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Marked values (million households)</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th className="px-3 py-1 text-left font-normal text-ink-muted">year</th>
              {['A', 'P', 'M', 'N'].map((h) => (
                <th key={h} className="px-3 py-1 text-right font-normal text-ink-muted">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years.map((y) => (
              <tr key={y}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{y}</th>
                {[run.A, run.P, run.M, run.N].map((s, i) => (
                  <td key={i} className="px-3 py-1 text-right font-mono">
                    {f(mbAt(run, s, y), 2)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Hint>Peak adoption rate 8.58 million households per year at year 19.75; the price stops falling at year 20.</Hint>
    </Fig>
  )
}

function I102Fig() {
  const [s, setS] = useState<MbParams>(I102_DEFAULT)
  const set = (k: keyof MbParams) => (v: number) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i102(s), [s])
  const { run } = r
  const isDefault = (Object.keys(I102_DEFAULT) as (keyof MbParams)[]).every((k) => s[k] === I102_DEFAULT[k])
  const topMax = padRange([0, ...run.N, ...run.M], { pad: 0.08 })[1]
  const arMax = Math.max(1, ...run.AR) * 1.15
  const ramp = (2400 - s.Pend) / s.L > 0 ? s.L : null
  const yr = (series: number[], y: number) => f(mbAt(run, series, y), 2)
  const peakText = r.noAdoption ? '—' : r.peakAtEnd ? 'peak not reached within 40 years' : `${f(run.peak.AR, 2)} at year ${f(run.peak.t, isDefault ? 2 : 1)}`
  const bal = run.balanceError < 1e-9 ? '0' : run.balanceError.toExponential(2)
  return (
    <Fig id="i10-2" number="10.7" kind="Interactive" title="Modified Bass explorer: price, willingness and population growth change the S-curve." note="Euler steps of 0.0625 years. Price falls linearly then stays flat; the stacked bands add up to the total population N.">
      <ControlGrid>
        <SliderField label="Final price" value={s.Pend} min={0} max={1000} step={10} unit="$ per unit" onChange={set('Pend')} format={(v) => f(v, 0)} />
        <SliderField label="Ramp length L" value={s.L} min={5} max={40} step={1} unit="years" onChange={set('L')} format={(v) => f(v, 0)} />
        <SliderField label="Reference price Pref" value={s.Pref} min={1500} max={4000} step={100} unit="$ per unit" onChange={set('Pref')} format={(v) => f(v, 0)} />
        <SliderField label="Word-of-mouth strength q" value={s.q} min={0.1} max={1.5} step={0.05} unit="1/year" onChange={set('q')} format={(v) => f(v, 2)} />
        <SliderField label="Advertising effectiveness a" value={s.a} min={0.005} max={0.1} step={0.005} unit="1/year" onChange={set('a')} format={(v) => f(v, 3)} />
        <SliderField label="Population growth g" value={s.g} min={0} max={0.04} step={0.002} unit="1/year" onChange={set('g')} format={(v) => f(v, 3)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setS(I102_DEFAULT)} />
      </ButtonRow>
      {run.overAdopted ? <Status>Over-adopted: willing population below adopters, no new adoption.</Status> : null}
      {r.startsAtZero ? <Status>Nobody willing at the start; adoption begins when price falls below Pref.</Status> : null}
      {r.noAdoption ? <Status>The price never falls below the reference price, so nobody is ever willing and nothing is adopted in 40 years.</Status> : null}
      {r.peakAtEnd ? <Status>Peak not reached within 40 years: the adoption rate is still rising at the end of the run.</Status> : null}
      <div className="mt-4">
        <ModBassPlots run={run} T={40} Pend={s.Pend} ticks={[0, 5, 10, 15, 20, 25, 30, 35, 40]} topMax={topMax} arMax={arMax} priceStopsAt={ramp !== null && ramp < 40 ? ramp : null} />
      </div>
      <StatGrid cols={3}>
        <Stat label="Peak adoption rate (million/year) and year" value={peakText} emphasis />
        <Stat label="Adopters at year 20" value={yr(run.A, 20)} />
        <Stat label="Adopters at year 30" value={yr(run.A, 30)} />
        <Stat label="Willing population M at year 20" value={yr(run.M, 20)} />
        <Stat label="Willing population M at year 30" value={yr(run.M, 30)} />
        <Stat label="Maximum potential adopters" value={`${f(run.maxP.P, 2)} at year ${f(run.maxP.t, 1)}`} />
        <Stat label="Balance error: P + A + (N − M) − N" value={bal} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'f10-5':
      return <F105Fig />
    case 'i10-2':
      return <I102Fig />
    default:
      return null
  }
}
