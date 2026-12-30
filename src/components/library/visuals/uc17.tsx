import { Ch01Visual } from './uc17/ch01'
import { Ch02Visual } from './uc17/ch02'
import { Ch03Visual } from './uc17/ch03'
import { Ch04Visual } from './uc17/ch04'
import { Ch05Visual } from './uc17/ch05'
import { Ch06Visual } from './uc17/ch06'
import { Ch07Visual } from './uc17/ch07'
import { Ch08Visual } from './uc17/ch08'
import { Ch09Visual } from './uc17/ch09'
import { Ch10Visual } from './uc17/ch10'
import { Ch11Visual } from './uc17/ch11'
import { Ch12Visual } from './uc17/ch12'
import { Ch13Visual } from './uc17/ch13'
import { Ch14Visual } from './uc17/ch14'
import { Ch15Visual } from './uc17/ch15'
import { Ch16Visual } from './uc17/ch16'
import { Ch17Visual } from './uc17/ch17'
import { Ch18Visual } from './uc17/ch18'
import { Ch19Visual } from './uc17/ch19'

/**
 * UC17 — Microeconomics (chapters 1–18: choice, markets, consumer and producer theory, trade, uncertainty, equity). Lazy chunk loaded by the
 * library chapter page; each chapter's figures live in ./uc17/chNN.tsx (pure maths in ./uc17/math-chNN.ts).
 * Chapter = the number after the f/i prefix.
 */
export default function UC17Visual({ id }: { id: string }) {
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
    case '19':
      return <Ch19Visual id={id} />
    default:
      return null
  }
}
