import { Ch01Visual } from './uc09/ch01'
import { Ch02Visual } from './uc09/ch02'
import { Ch03Visual } from './uc09/ch03'
import { Ch04Visual } from './uc09/ch04'
import { Ch05Visual } from './uc09/ch05'
import { Ch06Visual } from './uc09/ch06'
import { Ch07Visual } from './uc09/ch07'
import { Ch08Visual } from './uc09/ch08'

/**
 * UC09 — Business Analytics: probability, regression and optimization. Lazy chunk loaded by the library chapter
 * page; each chapter's figures live in ./uc09/chNN.tsx (pure maths in ./uc09/math-chNN.ts). Chapter = the number
 * after the f/i prefix.
 */
export default function UC09Visual({ id }: { id: string }) {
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
    default:
      return null
  }
}
