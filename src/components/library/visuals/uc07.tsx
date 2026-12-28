import { Ch01Visual } from './uc07/ch01'
import { Ch02Visual } from './uc07/ch02'
import { Ch03Visual } from './uc07/ch03'
import { Ch04Visual } from './uc07/ch04'
import { Ch05Visual } from './uc07/ch05'
import { Ch06Visual } from './uc07/ch06'
import { Ch07Visual } from './uc07/ch07'
import { Ch08Visual } from './uc07/ch08'
import { Ch09Visual } from './uc07/ch09'
import { Ch10Visual } from './uc07/ch10'
import { Ch11Visual } from './uc07/ch11'
import { Ch12Visual } from './uc07/ch12'

/**
 * UC07 — Linear Programming. Lazy chunk loaded by the library chapter page; each chapter's figures live in
 * ./uc07/chNN.tsx (pure maths in ./uc07/math-chNN.ts). Chapter = the number after the f/i prefix.
 */
export default function UC07Visual({ id }: { id: string }) {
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
