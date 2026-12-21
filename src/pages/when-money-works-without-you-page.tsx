import { LongFormArticle } from '@/components/long-form/long-form-article'
import { WhenMoneyWorksWithoutYouCover, WhenMoneyWorksWithoutYouVisual } from '@/components/long-form/when-money-works-without-you-visuals'
import { WORKS_WITHOUT_YOU_ARTICLE_SUMMARY as SUMMARY, WORKS_WITHOUT_YOU_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/when-money-works-without-you.md?raw'

export function WhenMoneyWorksWithoutYouPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={WORKS_WITHOUT_YOU_SUBTITLE}
      kicker="Subscriptions, information goods, royalties and the price of passive income"
      markdown={articleMarkdown}
      renderVisual={(id) => <WhenMoneyWorksWithoutYouVisual id={id} />}
      cover={<WhenMoneyWorksWithoutYouCover />}
      socialImage={{
        path: '/images/articles/when-money-works-without-you/social-card.png',
        alt: 'A moon over a small tank that drips at the bottom and evaporates at the top.',
      }}
    />
  )
}

export default WhenMoneyWorksWithoutYouPage
