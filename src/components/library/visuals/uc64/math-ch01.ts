/** UC64 chapter 1 — agent-loop accounting, quadratic token growth and run reliability (pure maths, unit-tested). */

export type EventKind = 'user' | 'assistant' | 'tool_call' | 'tool_result' | 'error' | 'stop'
export type LoopStatus = 'done' | 'max_turns' | 'token_budget' | 'malformed'

export const SYSTEM_TOKENS = 300
export const USER_TOKENS = 20
export const TOOL_REPLY = 25
export const TOOL_RESULT = 60
export const FINAL_REPLY = 40
export const BAD_REPLY = 15
export const ERROR_TEXT = 30

export interface LoopEvent {
  kind: EventKind
  text: string
  /** Tokens this row adds to the history (0 for the stop marker). */
  tokens: number
  /** 1-based number of the model call whose reply this row is (rows that are replies only). */
  call?: number
}

export interface CallRecord {
  call: number
  input: number
  reply: number
}

export interface LoopRun {
  events: LoopEvent[]
  calls: CallRecord[]
  tokensUsed: number
  status: LoopStatus
  /** Both limits were exhausted when the run stopped on a limit. */
  both: boolean
}

/**
 * The scripted run of Worked example 1.2. The limits are checked at the top of every iteration, before a call:
 * calls >= maxTurns gives "max_turns" first, then tokens >= budget gives "token_budget". `malformed` replies
 * (0..3) are injected before the scripted replies; the third consecutive one stops the run with "malformed".
 */
export function simulateLoop(maxTurns: number, budget: number, malformed: number): LoopRun {
  const events: LoopEvent[] = [
    { kind: 'user', text: 'User message (system prompt 300 + user message 20)', tokens: SYSTEM_TOKENS + USER_TOKENS },
  ]
  const calls: CallRecord[] = []
  let history = SYSTEM_TOKENS + USER_TOKENS
  let used = 0
  let badLeft = Math.max(0, Math.min(3, Math.round(malformed)))
  let badRun = 0
  let toolDone = false
  let status: LoopStatus | null = null
  let both = false
  for (;;) {
    if (calls.length >= maxTurns) {
      status = 'max_turns'
      both = used >= budget
      break
    }
    if (used >= budget) {
      status = 'token_budget'
      break
    }
    const n = calls.length + 1
    if (badLeft > 0) {
      badLeft -= 1
      badRun += 1
      calls.push({ call: n, input: history, reply: BAD_REPLY })
      used += history + BAD_REPLY
      events.push({ kind: 'assistant', text: 'Malformed reply (does not parse)', tokens: BAD_REPLY, call: n })
      if (badRun >= 3) {
        status = 'malformed'
        break
      }
      events.push({ kind: 'error', text: 'Error text returned to the model', tokens: ERROR_TEXT })
      history += BAD_REPLY + ERROR_TEXT
      continue
    }
    badRun = 0
    if (!toolDone) {
      calls.push({ call: n, input: history, reply: TOOL_REPLY })
      used += history + TOOL_REPLY
      events.push({ kind: 'tool_call', text: 'Tool call read_file {"path": "test.py"}', tokens: TOOL_REPLY, call: n })
      events.push({ kind: 'tool_result', text: 'Tool result (contents of test.py)', tokens: TOOL_RESULT })
      history += TOOL_REPLY + TOOL_RESULT
      toolDone = true
      continue
    }
    calls.push({ call: n, input: history, reply: FINAL_REPLY })
    used += history + FINAL_REPLY
    events.push({ kind: 'assistant', text: 'Final answer', tokens: FINAL_REPLY, call: n })
    status = 'done'
    break
  }
  if (status !== 'done' && status !== 'malformed') {
    events.push({ kind: 'stop', text: `Stop before the next call: ${status}`, tokens: 0 })
  }
  return { events, calls, tokensUsed: used, status, both }
}

/** Calls made and tokens used once the first `shown` events have been revealed (a call counts when its reply row is shown). */
export function revealed(run: LoopRun, shown: number): { calls: CallRecord[]; tokens: number; finished: boolean } {
  let made = 0
  for (let i = 0; i < Math.min(shown, run.events.length); i++) {
    const c = run.events[i].call
    if (c !== undefined) made = Math.max(made, c)
  }
  const calls = run.calls.slice(0, made)
  return { calls, tokens: calls.reduce((s, c) => s + c.input + c.reply, 0), finished: shown >= run.events.length }
}

/** T_n = n (P + a) + (a + r) n (n - 1) / 2 — total tokens of an n-call run (Section 1.7). */
export function totalTokens(n: number, P = 320, a = 25, r = 60): number {
  return n * (P + a) + ((a + r) * n * (n - 1)) / 2
}

/** Straight line n (P + a): cost if every call paid only for its own input and reply. */
export function independentTokens(n: number, P = 320, a = 25): number {
  return n * (P + a)
}

/** q = 1 − (1 − p)^(k + 1); with correlated failures retries never help (q = p). */
export function stepSuccess(p: number, k: number, correlated: boolean): number {
  return correlated ? p : 1 - Math.pow(1 - p, k + 1)
}

export function runSuccess(p: number, n: number, k: number, correlated: boolean): number {
  return Math.pow(stepSuccess(p, k, correlated), n)
}

/** Per-step success needed for 90 % overall success over n steps with no retries. */
export function requiredP(n: number, target = 0.9): number {
  return Math.pow(target, 1 / n)
}

/** Percentage text with one decimal; below 0.05 % a worded bound instead of 0 or scientific notation. */
export function fmtSuccess(s: number): string {
  if (!Number.isFinite(s)) return '—'
  if (s < 0.0005) return 'less than 0.1 percent'
  return `${(s * 100).toFixed(1)}%`
}

// ---- f1-2 timeline: piecewise axis ----
export const TL_START = 1970
export const TL_SPLIT = 2020
export const TL_END = 2024
export const TL_LINEAR_PER_YEAR = 12
export const TL_STRETCH_PER_YEAR = 90

/** Position (px from the axis start) on the piecewise axis: 12 px/year up to 2020, 90 px/year after. */
export function timelineX(year: number): number {
  if (year <= TL_SPLIT) return (year - TL_START) * TL_LINEAR_PER_YEAR
  return (TL_SPLIT - TL_START) * TL_LINEAR_PER_YEAR + (year - TL_SPLIT) * TL_STRETCH_PER_YEAR
}

export interface Milestone {
  year: number
  label: string
  era: 1 | 2 | 3 | 4
}

export const MILESTONES: Milestone[] = [
  { year: 1973, label: 'ACTOR formalism', era: 1 },
  { year: 1980, label: 'Contract Net Protocol', era: 1 },
  { year: 1986, label: 'Society of Mind', era: 1 },
  { year: 1994, label: 'Designing Autonomous Agents', era: 2 },
  { year: 1995, label: 'Wooldridge and Jennings; Russell and Norvig', era: 2 },
  { year: 1998, label: 'Agent-environment loop (Sutton and Barto)', era: 3 },
  { year: 2015, label: 'DQN on Atari', era: 3 },
  { year: 2020, label: 'GPT-3, in-context learning', era: 4 },
  { year: 2022, label: 'MRKL; ReAct (Oct); ChatGPT (Nov 30)', era: 4 },
  { year: 2023, label: 'GPT-4 (Mar 14); BabyAGI (Mar 28); AutoGPT (Mar 30)', era: 4 },
]
