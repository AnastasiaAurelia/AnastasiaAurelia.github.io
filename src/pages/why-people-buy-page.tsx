import { LongFormArticle } from '@/components/long-form/long-form-article'
import { WhyPeopleBuyCover, WhyPeopleBuyVisual } from '@/components/long-form/why-people-buy-visuals'
import { WHY_PEOPLE_BUY_ARTICLE_SUMMARY as SUMMARY, WHY_PEOPLE_BUY_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/why-people-buy.md?raw'

export function WhyPeopleBuyPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={WHY_PEOPLE_BUY_SUBTITLE}
      kicker="Buying, persuasion and the value of a customer"
      markdown={articleMarkdown}
      renderVisual={(id) => <WhyPeopleBuyVisual id={id} />}
      cover={<WhyPeopleBuyCover />}
      socialImage={{
        path: '/images/articles/why-people-buy/social-card.png',
        alt: 'A single long receipt labelled First sale beside a receding stack of receipts labelled Every sale after.',
      }}
    />
  )
}

export default WhyPeopleBuyPage
