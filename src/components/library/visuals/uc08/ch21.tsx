import { useEffect, useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, LegendItem, Plane, PlaneText, Poly, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, SegToggle, ticks } from './shared'
import { HistBars } from './plots'
import { niceTickList } from './math-late'
import { dec, rectPoly, sci, type Pt } from './math-shared'
import {
  ANNEAL_CHAINS,
  ANNEAL_DEFAULTS,
  ANNEAL_SEED,
  AnnealRun,
  DSM,
  F211 as SIM,
  NOISE_LEVELS,
  annealDensity,
  annealIssue,
  annealReadouts,
  denoised,
  densityHistogram,
  driftPath,
  dsmSample,
  exactNoisyScore,
  langevinFacts,
  langevinPath,
  levelSigmas,
  meanCurve,
  mixtureDensity,
  mixtureScore,
  normalPdf,
  simulateLangevin,
  valleyRatio,
  type AnnealParams,
} from './math-ch21'

const TXT = 'fill-ink text-[12px]'
const fmt2 = (v: number) => fmtTrim(v, 2)
const fmt3 = (v: number) => fmtTrim(v, 3)

/* ───────────────────────── f21-1 ───────────────────────── */

const PATH_SEEDS = [11, 12, 13]
const VAR_STAT = 4.129032

function F211() {
  const B = 1 - (SIM.eps * SIM.a) / 2
  const drift = useMemo(() => driftPath(SIM.x0, B, SIM.steps), [B])
  const paths = useMemo(() => PATH_SEEDS.map((s) => langevinPath(SIM.a, SIM.eps, SIM.steps, SIM.x0, s)), [])
  const hist = useMemo(() => {
    const x = simulateLangevin(SIM.a, SIM.eps, SIM.chains, SIM.chainSteps, SIM.x0, 7)
    return densityHistogram(x, -8, 8, 30)
  }, [])
  const toPts = (y: number[]): Pt[] => y.map((v, t) => [t, v])
  const tTicks = ticks(0, 60, 20, 0)
  const yTicks = ticks(-8, 12, 4, 0)
  const targetCurve = useMemo(() => sampleFn((y) => normalPdf(y, 0, 4), -8, 12, 200).map(([y, d]) => [d, y] as Pt), [])
  const statCurve = useMemo(() => sampleFn((y) => normalPdf(y, 0, VAR_STAT), -8, 12, 200).map(([y, d]) => [d, y] as Pt), [])
  return (
    <Fig
      id="f21-1"
      number="21.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Ordinary gradient descent collapses to a point; Langevin Monte Carlo spreads into a cloud slightly wider than its target."
      note="Left: gradient descent with step ε/2 slides to 0. Middle: adding the noise √ε z makes the paths fall at the same rate and then keep moving. Right: after many steps the histogram follows the exact stationary law, not the target; the difference is the discretisation bias."
    >
      <PanelGrid cols={3}>
        <Panel title="gradient descent (no noise)">
          <Plane x={[-2, 62]} y={[-8, 12]} equal={false} bare aspect={1.1} maxHeight={320} label={`Noiseless drift x_t = 10 × 0.9375^t for t = 0 to 60 on the vertical range −8 to 12: ${dec(drift[10], 4)} at t = 10 and ${dec(drift[50], 4)} at t = 50, sliding to 0.`}>
            <TickGrid xTicks={tTicks} yTicks={yTicks} xLabel="t" yLabel="x" />
            <HLine y={0} dashed={false} width={1} />
            <Curve pts={toPts(drift)} series="lib-c1" width={2} />
            {toPts(drift).filter((p) => p[0] % 5 === 0).map((p) => (
              <SDot key={p[0]} at={p} series="lib-c1" r={3.5} />
            ))}
          </Plane>
        </Panel>
        <Panel title="three Langevin paths">
          <Plane x={[-2, 62]} y={[-8, 12]} equal={false} bare aspect={1.1} maxHeight={320} label="Three seeded Langevin paths x_(t+1) = 0.9375 x_t + √0.5 z_t from x_0 = 10 for t = 0 to 60: each falls at the same rate as the noiseless drift and then keeps moving around 0.">
            <TickGrid xTicks={tTicks} yTicks={yTicks} xLabel="t" />
            <HLine y={0} dashed={false} width={1} />
            {paths.map((p, i) => (
              <Curve key={i} pts={toPts(p)} series="lib-c2" width={1.1} opacity={0.9} />
            ))}
          </Plane>
        </Panel>
        <Panel title="20000 chains at t = 400">
          <Plane x={[0, 0.24]} y={[-8, 12]} equal={false} bare aspect={1.1} maxHeight={320} label={`Histogram (30 bins on [−8, 8], density) of 20000 chains after 400 steps, with the target density N(0, 4) dashed and the exact stationary density N(0, ${VAR_STAT}) solid; both peak near 0.2 at x = 0. The variance is 4.129 against 4, 3.2 percent more.`}>
            <TickGrid xTicks={ticks(0, 0.2, 0.1, 1)} yTicks={yTicks} xLabel="density" />
            {hist.map((d, i) =>
              d > 0 ? <Poly key={i} pts={rectPoly([0, d], [-8 + i * (16 / 30), -8 + (i + 1) * (16 / 30)])} series="lib-c2" opacity={0.4} width={0.5} /> : null,
            )}
            <Curve pts={targetCurve} series="lib-c3" width={2} dashed />
            <Curve pts={statCurve} series="lib-c4" width={2} />
            <PlaneText at={[0.24, 10.5]} anchor="end" offset={[-4, 0]} className={TXT}>variance 4.129</PlaneText>
            <PlaneText at={[0.24, 8.7]} anchor="end" offset={[-4, 0]} className={TXT}>vs 4 (+3.2%)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">noiseless drift x_t = 10 × 0.9375^t (circles every 5 steps)</LegendItem>
        <LegendItem series="lib-c2">Langevin paths (three thin lines) and the histogram of 20000 chains at t = 400</LegendItem>
        <LegendItem series="lib-c3">target density N(0, 4) (dashed)</LegendItem>
        <LegendItem series="lib-c4">exact stationary density N(0, 4.129032) (solid, Theorem 21.1)</LegendItem>
        <li>variance 4.129 vs 4 (+3.2%); f(x) = x²/8, step ε = 0.5, start x₀ = 10; the simulation is seeded</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i21-1 ───────────────────────── */

const SAMPLER_DEFAULT = { a: 0.25, eps: 0.5 }
const SAMPLER_CHAINS = 5000
const SAMPLER_STEPS = 400
const HIST_LO = -8
const HIST_HI = 8
const HIST_BINS = 40

function I211() {
  const [a, setA] = useState(SAMPLER_DEFAULT.a)
  const [eps, setEps] = useState(SAMPLER_DEFAULT.eps)
  const [seed, setSeed] = useState(1)
  const f = langevinFacts(a, eps)
  const hist = useMemo(() => {
    if (f.unstable) return null
    return densityHistogram(simulateLangevin(a, eps, SAMPLER_CHAINS, SAMPLER_STEPS, 10, seed), HIST_LO, HIST_HI, HIST_BINS)
  }, [a, eps, seed, f.unstable])
  const target = useMemo(() => sampleFn((x) => normalPdf(x, 0, 1 / a), HIST_LO, HIST_HI, 240), [a])
  const stat = useMemo(() => (f.P === null ? null : sampleFn((x) => normalPdf(x, 0, f.P as number), HIST_LO, HIST_HI, 240)), [f.P])
  const peak = Math.max(0.05, ...(hist ?? [0]), ...target.map((p) => p[1]), ...(stat ?? []).map((p) => p[1]))
  const top = peak * 1.12
  const mean = useMemo(() => meanCurve(f.B, 10, 60), [f.B])
  const reset = () => {
    setA(SAMPLER_DEFAULT.a)
    setEps(SAMPLER_DEFAULT.eps)
  }
  return (
    <Fig
      id="i21-1"
      number="21.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="How the step size of a Langevin sampler trades speed against accuracy."
      note="Histogram: simulated chains after 400 steps. Dashed: the target N(0, 1/a). Solid: the exact stationary law of the discrete sampler. The two differ unless ε is small."
    >
      {f.unstable ? (
        <p role="status" aria-live="polite" className="rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          unstable: ε a ≥ 4, the chain does not converge
        </p>
      ) : (
        <>
          <Plane x={[HIST_LO, HIST_HI]} y={[0, top]} equal={false} bare aspect={0.55} maxHeight={380} label={`Histogram of ${SAMPLER_CHAINS} simulated chains after ${SAMPLER_STEPS} steps from x₀ = 10, density over [−8, 8], with the target N(0, ${dec(1 / a, 4)}) dashed and the exact stationary law N(0, ${dec(f.P as number, 4)}) solid. Precision a = ${fmt2(a)}, step ε = ${fmt2(eps)}.`}>
            <TickGrid xTicks={ticks(-8, 8, 4, 0)} yTicks={niceTickList(0, top, 4)} xLabel="x" yLabel="density" />
            <HistBars counts={hist ?? []} x0={HIST_LO} w={(HIST_HI - HIST_LO) / HIST_BINS} series="lib-c1" opacity={0.55} />
            <Curve pts={target} series="lib-c2" width={2} dashed />
            {stat ? <Curve pts={stat} series="lib-c3" width={2.25} /> : null}
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">simulated chains after 400 steps (5000 chains from x₀ = 10, seeded)</LegendItem>
            <LegendItem series="lib-c2">target N(0, 1/a) (dashed)</LegendItem>
            <LegendItem series="lib-c3">exact stationary law N(0, P) (solid)</LegendItem>
          </LegendList>
          <p className="label-mono mb-2 mt-5 text-ink-muted">the mean 10 Bᵗ, t = 0 … 60</p>
          <Plane x={[0, 60]} y={[Math.min(0, ...mean) - 0.5, Math.max(10, ...mean) + 0.5]} equal={false} bare aspect={0.3} maxHeight={170} label={`The mean of the chains 10 B^t for t = 0 to 60 with B = ${dec(f.B, 4)}: it starts at 10 and ${Math.abs(f.B) < 1 ? 'decays to 0' : 'does not decay'}.`}>
            <TickGrid xTicks={ticks(0, 60, 20, 0)} yTicks={[{ v: 0, label: '0' }, { v: 10, label: '10' }]} xLabel="t" />
            <Curve pts={mean.map((v, t) => [t, v] as Pt)} series="lib-c1" width={2} />
          </Plane>
        </>
      )}
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Precision a" value={a} min={0.1} max={4} step={0.05} onChange={setA} format={fmt2} />
          <NumField label="Step size ε" value={eps} min={0.05} max={8} step={0.05} onChange={setEps} format={fmt2} />
        </ControlGrid>
        <ButtonRow label="Sampler actions">
          <ActionButton onClick={() => setSeed((s) => s + 1)} disabled={f.unstable}>Run / Resample</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-6">
        <StatGrid cols={3}>
          <Stat label="B = 1 − ε a/2" value={dec(f.B, 4)} />
          <Stat label="stationary variance P" value={f.P === null ? 'unstable' : dec(f.P, 6)} sub={f.P === null ? 'unstable: ε a ≥ 4, the chain does not converge' : undefined} />
          <Stat label="target variance 1/a" value={dec(f.targetVariance, 4)} />
          <Stat label="bias" value={f.biasPercent === null ? 'unstable' : `${dec(f.biasPercent, 2)} %`} />
          <Stat label="steps per e-fold" value={f.stepsPerEfold === null ? '—' : dec(f.stepsPerEfold, 1)} />
        </StatGrid>
      </div>
      <Lines>{f.hugeBias ? <p>bias above 700 %</p> : null}</Lines>
    </Fig>
  )
}

/* ───────────────────────── f21-2 ───────────────────────── */

const X8: [number, number] = [-8, 8]

function F212() {
  const dens = useMemo(() => [0.5, 0.1].map((pi) => sampleFn((x) => mixtureDensity(x, pi), X8[0], X8[1], 320)), [])
  const sc = useMemo(() => [0.5, 0.1].map((pi) => sampleFn((x) => mixtureScore(x, pi), X8[0], X8[1], 640)), [])
  const band = rectPoly([-1, 1], [0, 0.5])
  const bandS = rectPoly([-1, 1], [-6, 6])
  return (
    <Fig
      id="f21-2"
      number="21.3"
      title="The score of a two-mode mixture is a straight line near each mode and changes sign steeply in the valley; the mixing weights only show up there."
      note="Top: densities. Bottom: scores. Inside each mode both weightings give the same score; the weights are visible only in the narrow valley where almost no data lie."
    >
      <p className="label-mono mb-2 text-ink-muted">density p(x)</p>
      <Plane x={X8} y={[0, 0.5]} equal={false} bare aspect={0.45} maxHeight={260} label="Densities of the mixture (1 − π) N(−4, 1) + π N(4, 1) for π = 0.5 (solid; peak 0.1995 at x = 4, value 0.000134 at 0) and π = 0.1 (dashed; peak 0.3590 at x = −4). The band |x| < 1 is the valley, holding 0.135 percent of the data.">
        <TickGrid xTicks={ticks(-8, 8, 4, 0)} yTicks={ticks(0, 0.5, 0.1, 1)} />
        <Poly pts={band} series="lib-ink" opacity={0.1} width={0} />
        <VLine x={-4} dotted />
        <VLine x={4} dotted />
        <Curve pts={dens[1]} series="lib-c2" width={2} dashed />
        <Curve pts={dens[0]} series="lib-c1" width={2.25} />
        <PlaneText at={[0, 0.46]} anchor="middle" className={TXT}>valley: 0.135 % of the data</PlaneText>
      </Plane>
      <p className="label-mono mb-2 mt-5 text-ink-muted">score s(x)</p>
      <Plane x={X8} y={[-6, 6]} equal={false} bare aspect={0.6} maxHeight={340} label="Scores s(x) = −x + 4 tanh(4x + ½ ln(π/(1 − π))). For π = 0.5 (solid): s(−1) = −2.9973, s(−0.5) = −3.3561, s(0) = 0, s(0.5) = 3.3561, s(1) = 2.9973. For π = 0.1 (dashed): s(−1) = −2.9997, s(−0.5) = −3.4838, s(0) = −3.2, s(0.5) = 2.3679, s(1) = 2.9759. Inside the modes the two scores agree; they differ only in the valley |x| < 1.">
        <TickGrid xTicks={ticks(-8, 8, 4, 0)} yTicks={ticks(-6, 6, 3, 0)} xLabel="x" />
        <Poly pts={bandS} series="lib-ink" opacity={0.1} width={0} />
        <HLine y={0} dashed={false} width={1} />
        <VLine x={-4} dotted />
        <VLine x={4} dotted />
        <Curve pts={sc[1]} series="lib-c2" width={2} dashed />
        <Curve pts={sc[0]} series="lib-c1" width={2.25} />
        <SDot at={[0, 0]} series="lib-c1" r={4.5} />
        <SDot at={[0, mixtureScore(0, 0.1)]} series="lib-c2" r={4.5} />
        <Arrow from={[2, -4.6]} to={[0.12, mixtureScore(0, 0.1) - 0.15]} series="lib-ink" width={1.5} />
        <PlaneText at={[2, -4.6]} anchor="start" offset={[4, 6]} className={TXT}>s(0) = 0 versus −3.2</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">π = 0.5 (solid)</LegendItem>
        <LegendItem series="lib-c2">π = 0.1 (dashed)</LegendItem>
        <li>grey band: the valley |x| &lt; 1, “valley: 0.135 % of the data”; dotted verticals at x = −4 and x = 4; the arrow marks s(0) = 0 versus −3.2</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f21-3 ───────────────────────── */

function F213() {
  const s = useMemo(() => dsmSample(), [])
  return (
    <Fig
      id="f21-3"
      number="21.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Fitting the score of noisy Gaussian data by predicting the noise recovers the exact score, and the score is the denoising direction."
      note="Each dot pairs a noisy point with the noise that created it (divided by σ). The best straight-line predictor of that noise is the score of the noisy density, which also tells how far to move to remove noise on average."
    >
      <Plane x={X8} y={[-4, 4]} equal={false} bare aspect={0.6} maxHeight={340} label={`${DSM.n} seeded dots: the noisy point x̃ = x + ν (x ~ N(0, 4), ν ~ N(0, 1)) on the horizontal axis against the target −ν/σ on the vertical axis. The exact score −x̃/5 has slope −0.2 (solid); the least-squares fit through the origin has slope ${dec(s.slope, 3)} (dashed). The marked point x̃ = 3 has score −0.6.`}>
        <TickGrid xTicks={ticks(-8, 8, 4, 0)} yTicks={ticks(-4, 4, 2, 0)} xLabel="x̃" yLabel="−ν/σ" />
        {s.xt.map((x, i) => (
          <SDot key={i} at={[x, s.target[i]]} series="lib-c1" r={2.6} />
        ))}
        <Curve pts={[[-8, 1.6], [8, -1.6]]} series="lib-c2" width={2.25} />
        <Curve pts={[[-8, -8 * s.slope], [8, 8 * s.slope]]} series="lib-c3" width={2} dashed />
        <SDot at={[3, exactNoisyScore(3)]} series="lib-c4" r={5.5} />
      </Plane>
      <p className="label-mono mb-2 mt-5 text-ink-muted">moving the noisy point 3 along the score</p>
      <Plane x={X8} y={[0, 1]} equal={false} bare aspect={0.2} maxHeight={110} label="A horizontal strip: the noisy point x̃ = 3 and an arrow to its posterior mean 0.8 x̃ = 2.4, which equals x̃ + σ² s(x̃).">
        <TickGrid xTicks={ticks(-8, 8, 4, 0)} yTicks={[]} xLabel="x" />
        <SDot at={[3, 0.5]} series="lib-c1" r={5} />
        <Arrow from={[3, 0.5]} to={[denoised(3), 0.5]} series="lib-c4" width={2.5} />
        <SDot at={[denoised(3), 0.5]} series="lib-c4" r={5} />
        <PlaneText at={[3.2, 0.5]} anchor="start" offset={[8, 4]} className={TXT}>3</PlaneText>
        <PlaneText at={[denoised(3), 0.5]} anchor="end" offset={[-8, 4]} className={TXT}>2.4</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">200 dots: (x̃, −ν/σ), seeded</LegendItem>
        <LegendItem series="lib-c2">exact score of N(0, 5): s(x̃) = −x̃/5 (slope −0.2)</LegendItem>
        <LegendItem series="lib-c3">{`least-squares fit through the origin (dashed): slope ${dec(s.slope, 3)}`}</LegendItem>
        <LegendItem series="lib-c4">denoising arrow: posterior mean 0.8 x̃ = 2.4 = x̃ + σ² s(x̃) for x̃ = 3</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f21-4 ───────────────────────── */

const NOISE_SERIES: ('lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' | null)[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4', null]
const fmtRatio = (v: number) => (v < 0.001 ? sci(v, 4) : dec(v, 6))
const fmtBarrier = (v: number) => (v < 0.01 ? sci(v, 4) : dec(v, 4))

function F214() {
  const curves = useMemo(() => NOISE_LEVELS.map((n) => sampleFn((x) => mixtureDensity(x, 0.5, n.v), -12, 12, 400)), [])
  return (
    <Fig
      id="f21-4"
      number="21.5"
      title="Adding noise to a two-mode mixture fills the valley until the modes merge."
      note="Each curve is the density of the data after adding Gaussian noise of standard deviation σ. The valley between the modes fills up as σ grows, and a chain can cross it."
    >
      <Plane x={[-12, 12]} y={[0, 0.21]} equal={false} bare aspect={0.6} maxHeight={380} label={`Densities of 0.5 N(−4, v) + 0.5 N(4, v) for noise levels σ = ${NOISE_LEVELS.map((n) => n.label).join(', ')} (v = 1, 2, 5, 16, 17), each of unit area. The valley-to-mode ratio p(0)/p(4) rises from ${fmtRatio(valleyRatio(1))} to ${fmtRatio(valleyRatio(17))}, passing the flat top near σ = 3.873.`}>
        <TickGrid xTicks={ticks(-12, 12, 4, 0)} yTicks={ticks(0, 0.2, 0.05, 2)} xLabel="x" />
        <VLine x={0} dotted />
        {NOISE_LEVELS.map((n, i) => (
          <Curve key={n.label} pts={curves[i]} series={NOISE_SERIES[i] ?? 'lib-ink'} muted={NOISE_SERIES[i] === null} dashed={NOISE_SERIES[i] === null} width={2.25} />
        ))}
      </Plane>
      <LegendList>
        {NOISE_LEVELS.map((n, i) =>
          NOISE_SERIES[i] ? (
            <LegendItem key={n.label} series={NOISE_SERIES[i] as 'lib-c1'}>{`σ = ${n.label}: p(0)/p(4) = ${fmtRatio(valleyRatio(n.v))}`}</LegendItem>
          ) : (
            <li key={n.label} className="flex items-baseline gap-2"><span className="inline-block h-0.5 w-5 shrink-0 bg-ink-muted" aria-hidden="true" /><span>{`σ = ${n.label} (grey, dashed): p(0)/p(4) = ${fmtRatio(valleyRatio(n.v))}`}</span></li>
          ),
        )}
        <li>dotted line: x = 0, the valley</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i21-2 ───────────────────────── */

const X12: [number, number] = [-12, 12]
const ANNEAL_BINS = 48

const keyOf = (p: AnnealParams) => `${p.sigmaMax}|${p.sigmaMin}|${p.L}|${p.T}|${p.eps0}|${p.plain}`

function I212() {
  const [p, setP] = useState<AnnealParams>(ANNEAL_DEFAULTS)
  const [version, setVersion] = useState(0)
  const [restart, setRestart] = useState(0)
  const [running, setRunning] = useState(false)
  const key = keyOf(p)
  const issue = annealIssue(p)
  const run = useMemo(() => (annealIssue(p) ? null : new AnnealRun(p, ANNEAL_CHAINS, ANNEAL_SEED + restart)), [key, restart]) // eslint-disable-line react-hooks/exhaustive-deps
  const alive = useRef(true)
  const active = useRef<AnnealRun | null>(null)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    active.current = run
    setRunning(false)
  }, [run])
  const set = <K extends keyof AnnealParams>(k: K) => (v: AnnealParams[K]) => setP((q) => ({ ...q, [k]: v }))
  const sig = useMemo(() => levelSigmas(p), [p])
  const ro = useMemo(() => annealReadouts(p), [p])
  const level = run ? run.level : 0
  const shownLevel = Math.min(Math.max(level, 1), sig.length)
  const v = 1 + sig[shownLevel - 1] ** 2
  const counts = useMemo(() => (run ? densityHistogram(run.x, X12[0], X12[1], ANNEAL_BINS) : []), [run, version]) // eslint-disable-line react-hooks/exhaustive-deps
  const target = useMemo(() => sampleFn((x) => annealDensity(x, 1), X12[0], X12[1], 400), [])
  const noisy = useMemo(() => sampleFn((x) => annealDensity(x, v), X12[0], X12[1], 400), [v])
  const top = Math.max(0.4, ...counts) * 1.1
  const stepOnce = () => {
    if (!run || run.done) return
    run.step()
    setVersion((n) => n + 1)
  }
  const runAll = () => {
    if (!run || run.done || running) return
    setRunning(true)
    const me = run
    const tick = () => {
      if (!alive.current || active.current !== me) return
      me.step()
      setVersion((n) => n + 1)
      if (me.done) setRunning(false)
      else setTimeout(tick, 0)
    }
    setTimeout(tick, 0)
  }
  const reset = () => {
    setP(ANNEAL_DEFAULTS)
    setRestart(0)
  }
  const issueText = issue ? (issue.kind === 'order' ? 'need sigma_min < sigma_max' : `step too large at level ${issue.level}: unstable`) : null
  return (
    <Fig
      id="i21-2"
      number="21.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Annealed Langevin dynamics against plain Langevin on an unbalanced two-mode target."
      note="Bars: the chains after the chosen level. Solid: the exact target. Dashed: the noisy density at that level. Large noise levels merge the modes and let the chains cross; small levels sharpen the sample."
    >
      <SegToggle label="Mode" value={p.plain ? 'plain' : 'annealed'} onChange={(m) => set('plain')(m === 'plain')} options={[{ value: 'annealed', label: 'annealed' }, { value: 'plain', label: 'plain' }]} />
      <div className="mt-4">
        <Plane x={X12} y={[0, top]} equal={false} bare aspect={0.55} maxHeight={380} label={`Histogram of ${run ? run.x.length : 0} chains after level ${level} of ${sig.length}, density on [−12, 12], over the exact target 0.8 N(−4, 1) + 0.2 N(4, 1) (solid) and the noisy density at the current level (dashed, noise σ = ${dec(sig[shownLevel - 1], 3)}). Fraction of chains with x above 0: ${run ? dec(run.rightFraction(), 3) : '—'} (target 0.2).`}>
          <TickGrid xTicks={ticks(-12, 12, 4, 0)} yTicks={niceTickList(0, top, 4)} xLabel="x" yLabel="density" />
          <HistBars counts={counts} x0={X12[0]} w={(X12[1] - X12[0]) / ANNEAL_BINS} series="lib-c1" opacity={0.55} />
          <Curve pts={noisy} series="lib-c3" width={2} dashed />
          <Curve pts={target} series="lib-c2" width={2.25} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">{`chains after level ${level} of ${sig.length}${level === 0 ? ' (initial positions)' : ''}`}</LegendItem>
        <LegendItem series="lib-c2">exact target 0.8 N(−4, 1) + 0.2 N(4, 1) (solid)</LegendItem>
        <LegendItem series="lib-c3">{`noisy density at level ${shownLevel}, σ = ${dec(sig[shownLevel - 1], 3)} (dashed)`}</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Largest noise σ_max" value={p.sigmaMax} min={1} max={20} step={0.5} onChange={set('sigmaMax')} format={fmt2} />
          <NumField label="Smallest noise σ_min" value={p.sigmaMin} min={0.05} max={1} step={0.05} onChange={set('sigmaMin')} format={fmt2} />
          <NumField label="Number of levels L" value={p.L} min={1} max={60} step={1} onChange={set('L')} format={(x) => String(Math.round(x))} />
          <NumField label="Steps per level T" value={p.T} min={1} max={200} step={1} onChange={set('T')} format={(x) => String(Math.round(x))} />
          <NumField label="Base step ε₀" value={p.eps0} min={0.001} max={0.1} step={0.001} onChange={set('eps0')} format={fmt3} />
        </ControlGrid>
        <ButtonRow label="Run controls">
          <ActionButton onClick={runAll} disabled={!!issue || running || !run || run.done}>{running ? 'Running…' : 'Run'}</ActionButton>
          <ActionButton onClick={stepOnce} disabled={!!issue || running || !run || run.done}>Step to next level</ActionButton>
          <ActionButton onClick={() => setRestart((n) => n + 1)}>Restart chains</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-6">
        <StatGrid cols={3}>
          <Stat label="level" value={`${level} of ${sig.length}`} sub={level === 0 ? 'initial chains' : `noise σ = ${dec(sig[level - 1], 3)}`} />
          <Stat label="total Langevin steps L · T" value={String(Math.round(p.L) * Math.round(p.T))} sub={`${Math.round(p.T)} steps at each of ${Math.round(p.L)} levels`} />
          <Stat label="ε₁ = ε₀ σ_max²/σ_min²" value={dec(ro.eps1, 4)} />
          <Stat label="ε_L = ε₀" value={dec(ro.epsL, 4)} />
          <Stat label="drift-to-noise √ε₀ / (2 σ_min)" value={dec(ro.driftToNoise, 4)} />
          <Stat label="barrier ratio (equal-weight reference), first level" value={fmtBarrier(ro.barrierFirst)} sub={`σ = ${dec(sig[0], 3)}`} />
          <Stat label="barrier ratio (equal-weight reference), last level" value={fmtBarrier(ro.barrierLast)} sub={`σ = ${dec(sig[sig.length - 1], 3)}`} />
          <Stat label="fraction of chains with x > 0 (target 0.2)" value={run ? dec(run.rightFraction(), 3) : '—'} emphasis />
        </StatGrid>
      </div>
      <Lines>{issueText ? <p role="status">{issueText}</p> : null}</Lines>
    </Fig>
  )
}

export function Ch21Visual({ id }: { id: string }) {
  switch (id) {
    case 'f21-1':
      return <F211 />
    case 'i21-1':
      return <I211 />
    case 'f21-2':
      return <F212 />
    case 'f21-3':
      return <F213 />
    case 'f21-4':
      return <F214 />
    case 'i21-2':
      return <I212 />
    default:
      return null
  }
}
