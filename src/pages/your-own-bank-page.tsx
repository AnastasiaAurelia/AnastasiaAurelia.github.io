import { LongFormArticle } from '@/components/long-form/long-form-article'
import { YourOwnBankCover, YourOwnBankVisual } from '@/components/long-form/your-own-bank-visuals'
import { OWN_BANK_ARTICLE_SUMMARY as SUMMARY, OWN_BANK_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/your-own-bank.md?raw'

export function YourOwnBankPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={OWN_BANK_SUBTITLE}
      kicker="Liquidity, policy loans and the limits of a banking metaphor"
      markdown={articleMarkdown}
      renderVisual={(id) => <YourOwnBankVisual id={id} />}
      cover={<YourOwnBankCover />}
      socialImage={{
        path: '/images/articles/your-own-bank/social-card.png',
        alt: 'Social card: an open round vault door with an empty interior, beside the title What If You Were Your Own Bank? and the line The arithmetic of borrowing from yourself.',
      }}
    />
  )
}

export default YourOwnBankPage
