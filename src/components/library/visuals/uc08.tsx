import { Ch01Visual } from './uc08/ch01'
import { Ch02Visual } from './uc08/ch02'
import { Ch03Visual } from './uc08/ch03'
import { Ch04Visual } from './uc08/ch04'
import { Ch05Visual } from './uc08/ch05'
import { Ch06Visual } from './uc08/ch06'
import { Ch07Visual } from './uc08/ch07'
import { Ch08Visual } from './uc08/ch08'
import { Ch09Visual } from './uc08/ch09'
import { Ch10Visual } from './uc08/ch10'
import { Ch11Visual } from './uc08/ch11'
import { Ch12Visual } from './uc08/ch12'
import { Ch13Visual } from './uc08/ch13'
import { Ch14Visual } from './uc08/ch14'
import { Ch15Visual } from './uc08/ch15'
import { Ch16Visual } from './uc08/ch16'
import { Ch17Visual } from './uc08/ch17'
import { Ch18Visual } from './uc08/ch18'
import { Ch19Visual } from './uc08/ch19'
import { Ch20Visual } from './uc08/ch20'
import { Ch21Visual } from './uc08/ch21'

/**
 * UC08 — Convex Optimization II (subgradient methods and beyond). Lazy chunk loaded by the library chapter page;
 * each chapter's figures live in ./uc08/chNN.tsx (pure maths in ./uc08/math-chNN.ts). Chapter = the number after
 * the f/i prefix.
 */
export default function UC08Visual({ id }: { id: string }) {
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
    case '20':
      return <Ch20Visual id={id} />
    case '21':
      return <Ch21Visual id={id} />
    default:
      return null
  }
}
