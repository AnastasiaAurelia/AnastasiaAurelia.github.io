import { Ch01Visual } from './uc18/ch01'
import { Ch02Visual } from './uc18/ch02'
import { Ch03Visual } from './uc18/ch03'
import { Ch04Visual } from './uc18/ch04'
import { Ch05Visual } from './uc18/ch05'
import { Ch06Visual } from './uc18/ch06'
import { Ch07Visual } from './uc18/ch07'
import { Ch08Visual } from './uc18/ch08'
import { Ch09Visual } from './uc18/ch09'
import { Ch10Visual } from './uc18/ch10'
import { Ch11Visual } from './uc18/ch11'
import { Ch12Visual } from './uc18/ch12'
import { Ch13Visual } from './uc18/ch13'
import { Ch14Visual } from './uc18/ch14'
import { Ch15Visual } from './uc18/ch15'
import { Ch16Visual } from './uc18/ch16'
import { Ch17Visual } from './uc18/ch17'

/**
 * UC18 — Macroeconomics and banking (chapters 1–17: balance sheets and leverage, moral hazard and bank monitoring,
 * maturity transformation and bank runs, liquidity shocks and supervision, collateral and amplification, measuring
 * output, goods market and multiplier, IS-LM, labor market and natural rate, aggregate supply and demand, inflation and the Phillips curve, external accounts and interest parity, exchange-rate regimes and Mundell-Fleming, fiscal policy and public debt, monetary policy and time inconsistency, the crisis through the models, economic growth and the Solow model). Lazy chunk loaded by the library chapter page; each chapter's figures live in ./uc18/chNN.tsx (pure maths
 * in ./uc18/math-chNN.ts). Chapter = the number after the f/i prefix.
 */
export default function UC18Visual({ id }: { id: string }) {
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
    default:
      return null
  }
}
