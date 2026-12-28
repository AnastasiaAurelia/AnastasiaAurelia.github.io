import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  FnPlot,
  LegendItem,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  Ring,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  clipToWindow,
  F43_B,
  F43_B_OFF,
  F43_P,
  F43_Q,
  F43_SUM,
  F44_B,
  F44_SUM,
  F44_U,
  F44_W,
  nearest,
  SETS,
  setDef,
  testClosure,
  WINDOW,
  type SetId,
} from './math-ch04'

const C1 = 'fill-[var(--lib-c1)]'
const C2 = 'fill-[var(--lib-c2)]'
const C3 = 'fill-[var(--lib-c3)]'
const C4 = 'fill-[var(--lib-c4)]'

/* ───────────────────────── f4-1 ───────────────────────── */

function F41() {
  const plane = { x: [-4, 4] as [number, number], y: [-3, 3] as [number, number], tickStep: 1, maxHeight: 300 }
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Closure in action: one subset of the plane is a subspace, three are not."
      note="Each panel shows a subset of the plane (shaded or thick, c4) and vectors that belong to it. On the line through the origin every sum and multiple stays on the line; the shifted line misses the origin and loses p + q; the quadrant loses the negative multiple (−1)u; the two axes lose the sum u + w. One escaping combination is enough to show that a set is not a subspace."
    >
      <PanelGrid>
        <Panel
          title="Line y = x/2 through the origin: a subspace"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">u + w = (−1, −0.5), 1.5u = (3, 1.5), 0u = (0, 0): every combination stays on the line.</LegendItem>
            </LegendList>
          }
        >
          <Plane {...plane} label="The line y = x/2 with u = (2, 1), w = (−3, −1.5) and their combinations u + w, 1.5u and 0u, all on the line">
            <SeriesLine p={[0, 0]} d={[2, 1]} series="lib-c4" width={2.5} />
            <Arrow to={[2, 1]} series="lib-c1" label="u" labelOffset={[8, 16]} />
            <Arrow to={[-3, -1.5]} series="lib-c2" label="w" labelOffset={[-4, 18]} />
            <Dot at={[-1, -0.5]} className={C3} r={4} />
            <Dot at={[3, 1.5]} className={C3} r={4} />
            <Dot at={[0, 0]} className={C3} r={4} />
            <PlaneText at={[-1, -0.5]} series="lib-c3" anchor="middle" offset={[0, 20]}>u + w</PlaneText>
            <PlaneText at={[3, 1.5]} series="lib-c3" anchor="middle" offset={[-4, -10]}>1.5u</PlaneText>
            <PlaneText at={[0, 0]} series="lib-c3" anchor="end" offset={[-8, 18]}>0u = 0</PlaneText>
          </Plane>
        </Panel>
        <Panel
          title="Line y = x/2 + 1: not a subspace"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">p + q = (2, 3) is off the line (at x = 2 the line has y = 2); 0·p = (0, 0) is missing (at x = 0 the line has y = 1).</LegendItem>
            </LegendList>
          }
        >
          <Plane {...plane} label="The line y = x/2 + 1 with members p = (0, 1) and q = (2, 2); the sum p + q = (2, 3) and the origin are not on the line">
            <SeriesLine p={[0, 1]} d={[2, 1]} series="lib-c4" width={2.5} />
            <Segment a={[2, 2]} b={[2, 3]} dashed className="stroke-ink-muted" width={1.25} />
            <Dot at={[0, 1]} className={C1} r={4} />
            <Dot at={[2, 2]} className={C2} r={4} />
            <Ring at={[2, 3]} series="lib-c3" r={5} />
            <Ring at={[0, 0]} series="lib-c3" r={5} />
            <PlaneText at={[0, 1]} series="lib-c1" anchor="end" offset={[-9, -6]}>p</PlaneText>
            <PlaneText at={[2, 2]} series="lib-c2" offset={[9, 16]}>q</PlaneText>
            <PlaneText at={[2, 3]} series="lib-c3" anchor="end" offset={[-10, -4]}>p + q</PlaneText>
            <PlaneText at={[0, 0]} series="lib-c3" offset={[10, 18]}>0 missing</PlaneText>
          </Plane>
        </Panel>
        <Panel
          title="First quadrant x ≥ 0, y ≥ 0: not a subspace"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">(−1)u = (−2, −1) leaves the quadrant. Sums of members stay inside.</LegendItem>
            </LegendList>
          }
        >
          <Plane {...plane} label="The shaded first quadrant with u = (2, 1); the multiple (−1)u = (−2, −1) leaves the quadrant">
            <Poly pts={[[0, 0], [4, 0], [4, 3], [0, 3]]} series="lib-c4" opacity={0.15} width={1} />
            <Arrow to={[2, 1]} series="lib-c1" label="u" labelOffset={[8, 16]} />
            <Arrow to={[-2, -1]} series="lib-c3" dashed label="(−1)u" labelOffset={[-6, 18]} />
          </Plane>
        </Panel>
        <Panel
          title="The two axes together: not a subspace"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">u + w = (2, 1.5) is on neither axis. Multiples of u or w stay on the axes.</LegendItem>
            </LegendList>
          }
        >
          <Plane {...plane} label="The x-axis and y-axis drawn thick, with u = (2, 0) on one and w = (0, 1.5) on the other; their sum (2, 1.5) is on neither axis">
            <SeriesLine p={[0, 0]} d={[1, 0]} series="lib-c4" width={3} />
            <SeriesLine p={[0, 0]} d={[0, 1]} series="lib-c4" width={3} />
            <Segment a={[2, 0]} b={[2, 1.5]} dashed className="stroke-ink-muted" width={1.25} />
            <Segment a={[0, 1.5]} b={[2, 1.5]} dashed className="stroke-ink-muted" width={1.25} />
            <Arrow to={[2, 0]} series="lib-c1" label="u" labelOffset={[2, 18]} />
            <Arrow to={[0, 1.5]} series="lib-c2" label="w" labelOffset={[-16, 4]} />
            <Arrow to={[2, 1.5]} series="lib-c3" dashed label="u + w" labelOffset={[8, -6]} />
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const DISC_PTS: Vec2[] = Array.from({ length: 73 }, (_, i) => [2 * Math.cos((i * Math.PI) / 36), 2 * Math.sin((i * Math.PI) / 36)])

function I41() {
  const first = setDef(1).defaults
  const [setId, setSetId] = useState<SetId>(1)
  const [m, setM] = useState(first.m)
  const [k, setK] = useState(first.k)
  const [u, setU] = useState<Vec2>(first.u)
  const [v, setV] = useState<Vec2>(first.v)
  const [c, setC] = useState(first.c)
  const [d, setD] = useState(first.d)
  const [snap, setSnap] = useState(true)
  const def = setDef(setId)
  const params = { m, k }
  const res = useMemo(() => testClosure(setId, { m, k }, u, v, c, d), [setId, m, k, u, v, c, d])
  const shown = clipToWindow(res.r)
  const snapped = (p: Vec2, mm = m, kk = k): Vec2 => (snap ? nearest(setId, p, { m: mm, k: kk }) : p)
  const load = (id: SetId) => {
    const D = setDef(id).defaults
    setSetId(id)
    setM(D.m)
    setK(D.k)
    setU(D.u)
    setV(D.v)
    setC(D.c)
    setD(D.d)
  }
  const reset = () => {
    load(1)
    setSnap(true)
  }
  const changeM = (x: number) => {
    setM(x)
    if (snap) {
      setU((p) => nearest(setId, p, { m: x, k }))
      setV((p) => nearest(setId, p, { m: x, k }))
    }
  }
  const changeK = (x: number) => {
    setK(x)
    if (snap) {
      setU((p) => nearest(setId, p, { m, k: x }))
      setV((p) => nearest(setId, p, { m, k: x }))
    }
  }
  const changeSnap = (on: boolean) => {
    setSnap(on)
    if (on) {
      setU((p) => nearest(setId, p, params))
      setV((p) => nearest(setId, p, params))
    }
  }
  const yn = (b: boolean) => (b ? 'yes' : 'no')
  return (
    <Fig
      id="i4-1"
      number="4.2"
      kind="Interactive"
      title="Subspace tester: pick a set, choose two members u and v, and see whether cu + dv stays in the set."
      note="Pick a set S (shaded or thick, c4) and two members u and v; the thick arrow is cu + dv. For the lines through the origin, the whole plane and {0}, no choice of u, v, c, d escapes; for every other set the tester finds a combination that leaves S, which proves that S is not a subspace."
    >
      <ButtonRow label="Set S">
        {SETS.map((s) => (
          <ActionButton key={s.id} pressed={s.id === setId} onClick={() => load(s.id)}>
            {s.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <Plane x={[-WINDOW, WINDOW]} y={[-WINDOW, WINDOW]} tickStep={1} maxHeight={460} label={`Plane with the set "${def.label}", members u = (${fmt(u[0])}, ${fmt(u[1])}) and v = (${fmt(v[0])}, ${fmt(v[1])}) and the combination cu + dv = (${fmt(res.r[0])}, ${fmt(res.r[1])}), which is ${res.rIn ? '' : 'not '}in the set`}>
          {setId === 1 ? <SeriesLine p={[0, 0]} d={[1, m]} series="lib-c4" width={2.5} /> : null}
          {setId === 2 ? <SeriesLine p={[0, k]} d={[1, m]} series="lib-c4" width={2.5} /> : null}
          {setId === 3 ? (
            <>
              <Poly pts={[[0, 0], [6, 0], [6, 6], [0, 6]]} series="lib-c4" opacity={0.15} width={0} />
              <Segment a={[0, 0]} b={[6, 0]} className="stroke-[var(--lib-c4)]" width={2} />
              <Segment a={[0, 0]} b={[0, 6]} className="stroke-[var(--lib-c4)]" width={2} />
            </>
          ) : null}
          {setId === 4 ? (
            <>
              <SeriesLine p={[0, 0]} d={[1, 0]} series="lib-c4" width={3} />
              <SeriesLine p={[0, 0]} d={[0, 1]} series="lib-c4" width={3} />
            </>
          ) : null}
          {setId === 5 ? (
            <>
              <Poly pts={DISC_PTS} series="lib-c4" opacity={0.15} width={0} />
              <ParamPlot p={(t) => [2 * Math.cos(t), 2 * Math.sin(t)]} t={[0, 2 * Math.PI]} series="lib-c4" width={2} />
            </>
          ) : null}
          {setId === 6 ? <Dot at={[0, 0]} className={C4} r={5} /> : null}
          {setId === 7 ? <Poly pts={[[-6, -6], [6, -6], [6, 6], [-6, 6]]} series="lib-c4" opacity={0.06} width={0} /> : null}
          <Arrow to={u} series="lib-c1" label="u" labelOffset={[8, 16]} />
          <Arrow to={v} series="lib-c2" label="v" labelOffset={[-14, 16]} />
          <Arrow to={shown} series="lib-c3" width={3.5} dashed={!res.rIn} label="cu + dv" labelOffset={[8, -10]} />
          {!res.rIn ? <Ring at={shown} series="lib-c3" r={7} /> : null}
          <DragPoint at={v} onChange={(p) => setV(snapped(p))} label="Tip of v" series="lib-c2" snap={0.5} step={0.5} />
          <DragPoint at={u} onChange={(p) => setU(snapped(p))} label="Tip of u" series="lib-c1" snap={0.5} step={0.5} />
        </Plane>
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          {def.params.includes('m') ? <StrictSliderField name="m" label="m (slope)" value={m} min={-3} max={3} step={0.25} onChange={changeM} format={(x) => fmt(x, 2)} /> : null}
          {def.params.includes('k') ? <StrictSliderField name="k" label="k (intercept)" value={k} min={-3} max={3} step={0.5} onChange={changeK} format={(x) => fmt(x, 1)} /> : null}
          <StrictSliderField name="c" label="c (multiplier of u)" value={c} min={-3} max={3} step={0.1} onChange={setC} format={(x) => fmt(x, 1)} />
          <StrictSliderField name="d" label="d (multiplier of v)" value={d} min={-3} max={3} step={0.1} onChange={setD} format={(x) => fmt(x, 1)} />
        </ControlGrid>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Snap to S
          <Toggle
            label="Snap u and v to S"
            options={[
              { value: 'on', label: 'On' },
              { value: 'off', label: 'Off' },
            ]}
            value={snap ? 'on' : 'off'}
            onChange={(x) => changeSnap(x === 'on')}
          />
        </span>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>
          u = ({fmt(u[0])}, {fmt(u[1])}), v = ({fmt(v[0])}, {fmt(v[1])})
        </p>
        <p>
          cu + dv = ({fmt(res.r[0])}, {fmt(res.r[1])}){res.outsideView ? ' (outside the view)' : ''}
        </p>
        <p>
          u in S: {yn(res.uIn)} · v in S: {yn(res.vIn)} · cu + dv in S: {yn(res.rIn)}
        </p>
        <p>0 in S: {yn(res.zeroIn)}</p>
        <p className={res.verdict === 'counterexample' ? 'font-semibold text-accent' : 'font-semibold'}>{res.verdictText}</p>
        <p className="text-ink-muted">{res.fact}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42() {
  const t = [0, 1, 2, 3]
  const panel = (b: number[], inside: boolean) => (
    <Plane equal={false} aspect={0.95} maxHeight={320} x={[-0.5, 3.5]} y={[-0.5, 8.5]} tickStep={1} axisLabels={['t (minutes)', 'reading']} label={`Four readings b = (${b.join(', ')}) at t = 0, 1, 2, 3; ${inside ? 'they lie on the line b = 1 + 2t, so b is in the column space' : 'they bend upwards and no straight line passes through them, so b is not in the column space'}`}>
      {inside ? (
        <>
          <FnPlot f={(x) => (x >= -0.3 && x <= 3.3 ? 1 + 2 * x : NaN)} series="lib-c1" width={2.5} />
          <PlaneText at={[1.9, 5.2]} series="lib-c1" offset={[10, 14]}>b = 1 + 2t</PlaneText>
        </>
      ) : (
        t.slice(1).map((x) => <Segment key={x} a={[x - 1, b[x - 1]]} b={[x, b[x]]} dashed className="stroke-ink-muted" width={1.5} />)
      )}
      {t.map((x) => (
        <Dot key={x} at={[x, b[x]]} className={inside ? C3 : C4} r={5} />
      ))}
    </Plane>
  )
  return (
    <Fig
      id="f4-2"
      number="4.3"
      title="A vector in R⁴ drawn as four readings: b is in the column space of the laboratory matrix exactly when the readings lie on a straight line."
      note="Each panel draws one vector b in R⁴ as four readings taken at t = 0, 1, 2, 3. The readings (1, 3, 5, 7) lie on the line 1 + 2t, so the model reproduces them and b is in the column space; the readings (1, 2, 4, 8) bend upwards, their second differences are not zero, and no choice of coefficients fits them."
    >
      <PanelGrid>
        <Panel
          title="b = (1, 3, 5, 7): in C(A)"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">b1 − 2b2 + b3 = 1 − 6 + 5 = 0 and b2 − 2b3 + b4 = 3 − 10 + 7 = 0 → in C(A).</LegendItem>
              <LegendItem series="lib-c1">One exact fit x = (1, 2, 0); in general x = (1 − c, 2 − c, c).</LegendItem>
            </LegendList>
          }
        >
          {panel([1, 3, 5, 7], true)}
        </Panel>
        <Panel
          title="b = (1, 2, 4, 8): not in C(A)"
          footer={
            <LegendList>
              <LegendItem series="lib-c4">b1 − 2b2 + b3 = 1 − 4 + 4 = 1 and b2 − 2b3 + b4 = 2 − 8 + 8 = 2 → not in C(A).</LegendItem>
            </LegendList>
          }
        >
          {panel([1, 2, 4, 8], false)}
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43() {
  const off = 0.1 / Math.sqrt(5)
  const o: Vec2 = [2 * off, -off]
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="For A = [[1, 2], [2, 4]]: the nullspace and the solutions of Ax = b live among the inputs, the column space among the outputs."
      note="Right: every output Ax lies on the column-space line through (1, 2), so b = (4, 8) can be reached and b′ = (4, 7) cannot. Left: the inputs that reach b fill the line x1 + 2x2 = 4, parallel to the nullspace line through the origin; the difference of two solutions lies in N(A), while their sum p + q lands on x1 + 2x2 = 8 and solves Ax = 2b instead."
    >
      <PanelGrid>
        <Panel
          title="Inputs x in R²"
          footer={
            <LegendList>
              <LegendItem series="lib-c2">N(A): x1 + 2x2 = 0</LegendItem>
              <LegendItem series="lib-c3">solutions of Ax = (4, 8): x1 + 2x2 = 4, through p = (4, 0) and q = (0, 2)</LegendItem>
              <LegendItem series="lib-c2">q − p = (−4, 2) lies in N(A)</LegendItem>
              <LegendItem series="lib-c4">p + q = (4, 2) is not a solution: it lies on x1 + 2x2 = 8 (dashed) and A(p + q) = (8, 16) = 2b</LegendItem>
              <LegendItem series="lib-ink">0 is not a solution</LegendItem>
            </LegendList>
          }
        >
          <Plane x={[-3, 6]} y={[-2.5, 4.5]} tickStep={1} maxHeight={340} label="Input plane: the nullspace line x1 + 2 x2 = 0, the parallel solution line x1 + 2 x2 = 4 through p = (4, 0) and q = (0, 2), the dashed line x1 + 2 x2 = 8 holding p + q = (4, 2), and the origin">
            <SeriesLine p={[0, 0]} d={[-2, 1]} series="lib-c2" width={2.5} label="N(A)" labelAt={0.12} labelOffset={[8, -6]} />
            <SeriesLine p={[4, 0]} d={[-2, 1]} series="lib-c3" width={2.5} label="Ax = b" labelAt={0.2} labelOffset={[10, 4]} />
            <SeriesLine p={[8, 0]} d={[-2, 1]} muted dashed width={1.25} />
            <Arrow from={F43_P} to={F43_Q} series="lib-c2" dashed width={2} />
            <Dot at={F43_P} className={C3} r={5} />
            <Dot at={F43_Q} className={C3} r={5} />
            <Ring at={F43_SUM} series="lib-c4" r={5} />
            <Dot at={[0, 0]} className="fill-ink" r={4} />
            <PlaneText at={F43_P} series="lib-c3" offset={[8, 18]}>p</PlaneText>
            <PlaneText at={F43_Q} series="lib-c3" offset={[-12, -8]}>q</PlaneText>
            <PlaneText at={F43_SUM} series="lib-c4" offset={[10, 4]}>p + q</PlaneText>
            <PlaneText at={[0, 0]} offset={[8, 18]}>0</PlaneText>
          </Plane>
        </Panel>
        <Panel
          title="Outputs b in R²"
          footer={
            <LegendList>
              <LegendItem series="lib-c1">C(A): b2 = 2b1, spanned by column 1 = (1, 2) and column 2 = (2, 4)</LegendItem>
              <LegendItem series="lib-c3">b = (4, 8): reachable</LegendItem>
              <LegendItem series="lib-c4">b′ = (4, 7): unreachable (distance 1 vertically, 1/√5 ≈ 0.447 perpendicular)</LegendItem>
            </LegendList>
          }
        >
          <Plane x={[-2, 6]} y={[-1, 9]} tickStep={1} maxHeight={340} label="Output plane: the column-space line b2 = 2 b1 with the columns (1, 2) and (2, 4), the reachable point b = (4, 8) on the line and the unreachable point b′ = (4, 7) just below it">
            <SeriesLine p={[0, 0]} d={[1, 2]} series="lib-c1" width={2.5} label="C(A)" labelAt={0.35} labelOffset={[-8, -4]} labelAnchor="end" />
            <Arrow to={[1, 2]} series="lib-c1" width={3} />
            <Arrow from={o} to={[2 + o[0], 4 + o[1]]} series="lib-c1" width={1.5} />
            <PlaneText at={[1, 2]} series="lib-c1" anchor="end" offset={[-8, 14]}>col 1</PlaneText>
            <PlaneText at={[2, 4]} series="lib-c1" offset={[10, 18]}>col 2</PlaneText>
            <Dot at={F43_B} className={C3} r={5} />
            <Ring at={F43_B_OFF} series="lib-c4" r={5} />
            <PlaneText at={F43_B} series="lib-c3" anchor="end" offset={[-10, -4]}>b</PlaneText>
            <PlaneText at={F43_B_OFF} series="lib-c4" offset={[10, 18]}>b′</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44() {
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Two lines through the origin: their intersection is {0}, their union is not closed, their sum is the whole plane."
      note="The two lines (c1, c2) meet only at the origin. The vector u + w = (1, 2) belongs to neither line, so the union of the lines is not closed under addition. Their sum L1 + L2 is the whole plane: the target (3, 3) is reached by moving 2u along L1 and then w parallel to L2."
    >
      <Plane x={[-3, 5]} y={[-2, 4]} tickStep={1} maxHeight={420} label="Lines L1 (multiples of u = (2, 1)) and L2 (multiples of w = (−1, 1)) meeting only at the origin; the sum u + w = (1, 2) is on neither line; the target b = (3, 3) is reached by 2u along L1 and then w">
        <SeriesLine p={[0, 0]} d={F44_U} series="lib-c1" width={2.5} label="L1" labelAt={0.93} labelOffset={[-8, 18]} labelAnchor="end" />
        <SeriesLine p={[0, 0]} d={F44_W} series="lib-c2" width={2.5} label="L2" labelAt={0.1} labelOffset={[10, 4]} />
        <Arrow to={[4, 2]} series="lib-c1" dashed width={2} />
        <Arrow from={[4, 2]} to={F44_B} series="lib-c2" dashed width={2} />
        <Arrow to={F44_U} series="lib-c1" label="u" labelOffset={[-4, 18]} />
        <Arrow to={F44_W} series="lib-c2" label="w" labelOffset={[-18, -2]} />
        <Dot at={[0, 0]} className="fill-ink" r={4} />
        <Ring at={F44_SUM} series="lib-c4" r={5} />
        <Dot at={F44_B} className={C3} r={5} />
        <PlaneText at={[4, 2]} series="lib-c1" offset={[-6, 18]} anchor="middle">2u</PlaneText>
        <PlaneText at={[3.5, 2.5]} series="lib-c2" offset={[12, 8]}>+ w</PlaneText>
        <PlaneText at={F44_B} series="lib-c3" offset={[-10, -8]} anchor="end">b</PlaneText>
        <PlaneText at={F44_SUM} series="lib-c4" offset={[8, -8]}>u + w</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-ink">L1 ∩ L2 = {'{0}'}: the lines meet only at the origin.</LegendItem>
        <LegendItem series="lib-c4">u + w = (1, 2): in neither line, so the union is not closed.</LegendItem>
        <LegendItem series="lib-c3">b = 2u + w = (3, 3): 2u = (4, 2) along L1, then + w parallel to L2.</LegendItem>
      </LegendList>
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
    default:
      return null
  }
}
