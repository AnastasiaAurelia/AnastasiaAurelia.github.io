import { Ch01Visual } from './uc01/ch01'
import { Ch02Visual } from './uc01/ch02'
import { Ch03Visual } from './uc01/ch03'
import { Ch04Visual } from './uc01/ch04'
import { Ch05Visual } from './uc01/ch05'
import { Ch06Visual } from './uc01/ch06'
import { Ch07Visual } from './uc01/ch07'
import { Ch08Visual } from './uc01/ch08'
import { Ch09Visual } from './uc01/ch09'
import { Ch10Visual } from './uc01/ch10'
import { Ch11Visual } from './uc01/ch11'
import { Ch12Visual } from './uc01/ch12'
import { Ch16Visual } from './uc01/ch16'
import { Ch17Visual } from './uc01/ch17'
import { Ch18Visual } from './uc01/ch18'
import { Ch13Visual } from './uc01/ch13'
import { Ch14Visual } from './uc01/ch14'
import { Ch15Visual } from './uc01/ch15'

/**
 * UC01 — Linear Algebra from First Principles. Lazy chunk loaded by the library chapter page; each chapter's
 * figures live in ./uc01/chNN.tsx (pure maths in ./uc01/math-chNN.ts). Chapter = the number after the f/i prefix.
 */
export default function UC01Visual({ id }: { id: string }) {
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
    case '13':
      return <Ch13Visual id={id} />
    case '14':
      return <Ch14Visual id={id} />
    case '15':
      return <Ch15Visual id={id} />
    case '16':
      return <Ch16Visual id={id} />
    case '17':
      return <Ch17Visual id={id} />
    case '18':
      return <Ch18Visual id={id} />
    default:
      return null
  }
}
