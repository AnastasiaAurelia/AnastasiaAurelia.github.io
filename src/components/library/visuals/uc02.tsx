import { Ch01Visual } from './uc02/ch01'
import { Ch02Visual } from './uc02/ch02'
import { Ch03Visual } from './uc02/ch03'
import { Ch04Visual } from './uc02/ch04'
import { Ch05Visual } from './uc02/ch05'
import { Ch06Visual } from './uc02/ch06'
import { Ch07Visual } from './uc02/ch07'
import { Ch08Visual } from './uc02/ch08'
import { Ch09Visual } from './uc02/ch09'
import { Ch10Visual } from './uc02/ch10'
import { Ch11Visual } from './uc02/ch11'
import { Ch12Visual } from './uc02/ch12'

/**
 * UC02 — Probability (MIT 6.041-style course). Lazy chunk loaded by the library chapter page; each chapter's
 * figures live in ./uc02/chNN.tsx (pure maths in ./uc02/math-chNN.ts). Chapter = the number after the f/i prefix.
 */
export default function UC02Visual({ id }: { id: string }) {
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
    case '12':
      return <Ch12Visual id={id} />
    default:
      return null
  }
}
