import { useState, type ComponentProps } from 'react'
import { SliderField } from '@/components/long-form/chart-kit'
import { cn } from '@/lib/utils'

/**
 * A SliderField whose typed values are checked by `reject` before they are committed: a returned message is shown
 * (polite live region) and the field reverts to the last valid value instead of being clamped or rounded silently.
 * The slider itself can never leave [min, max]. Used by the chapters' "n must be a whole number …" style messages.
 */
export function RejectSlider({ reject, ...props }: { reject: (v: number) => string | null } & ComponentProps<typeof SliderField>) {
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const judge = (raw: string): boolean => {
    const v = raw.trim() === '' ? Number.NaN : Number(raw.replace(/[,\s]/g, '').replace('−', '-'))
    const msg = reject(v)
    if (msg) {
      setError(msg)
      setNonce((k) => k + 1)
      return true
    }
    return false
  }
  return (
    <div
      onBlurCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && judge(t.value)) e.stopPropagation()
      }}
      onKeyDownCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && e.key === 'Enter' && judge(t.value)) e.stopPropagation()
      }}
    >
      <SliderField
        key={nonce}
        {...props}
        onChange={(v) => {
          setError(null)
          props.onChange(v)
        }}
      />
      <p role="status" aria-live="polite" className={cn('mt-1 text-xs text-accent', !error && 'sr-only')}>
        {error ?? ''}
      </p>
    </div>
  )
}
