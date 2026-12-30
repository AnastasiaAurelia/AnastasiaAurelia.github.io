import { Ch01Visual } from './uc12/ch01'
import { Ch02Visual } from './uc12/ch02'
import { Ch03Visual } from './uc12/ch03'
import { Ch04Visual } from './uc12/ch04'
import { Ch05Visual } from './uc12/ch05'
import { Ch06Visual } from './uc12/ch06'
import { Ch07Visual } from './uc12/ch07'
import { Ch08Visual } from './uc12/ch08'
import { Ch09Visual } from './uc12/ch09'
import { Ch10Visual } from './uc12/ch10'
import { Ch11Visual } from './uc12/ch11'

/**
 * UC12 — The Mathematics of Asset Pricing and Financial Equilibrium (leverage, utility and equilibrium,
 * efficiency and present-value prices, …). Lazy chunk loaded by the library chapter page; each chapter's figures
 * live in ./uc12/chNN.tsx (pure maths in ./uc12/math-chNN.ts). Chapter = the number after the f/i prefix.
 */
export default function UC12Visual({ id }: { id: string }) {
  const chapter = /^[fi](\d+)-/.exec(id)?.[1]
  switch (chapter) {
    case '1':
      return <Ch01Visual id={id} />
    case '2':
      return <Ch02Visual id={id} />
    case '3':
      return <Ch03Visual id={id} />
    case '4':
      return <Ch04Visual id={id} />
    case '5':
      return <Ch05Visual id={id} />
    case '6':
      return <Ch06Visual id={id} />
    case '7':
      return <Ch07Visual id={id} />
    case '8':
      return <Ch08Visual id={id} />
    case '9':
      return <Ch09Visual id={id} />
    case '10':
      return <Ch10Visual id={id} />
    case '11':
      return <Ch11Visual id={id} />
    default:
      return null
  }
}
