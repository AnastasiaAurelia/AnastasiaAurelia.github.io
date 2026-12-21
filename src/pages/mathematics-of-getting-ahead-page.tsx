import { LongFormArticle } from '@/components/long-form/long-form-article'
import { MathematicsOfGettingAheadCover, MathematicsOfGettingAheadVisual } from '@/components/long-form/mathematics-of-getting-ahead-visuals'
import { GETTING_AHEAD_ARTICLE_SUMMARY as SUMMARY, GETTING_AHEAD_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/mathematics-of-getting-ahead.md?raw'

export function MathematicsOfGettingAheadPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={GETTING_AHEAD_SUBTITLE}
      kicker="Wages, side businesses, experiments, skills and trust"
      markdown={articleMarkdown}
      renderVisual={(id) => <MathematicsOfGettingAheadVisual id={id} />}
      cover={<MathematicsOfGettingAheadCover />}
      socialImage={{
        path: '/images/articles/mathematics-of-getting-ahead/social-card.png',
        alt: 'Three rising lines on one axis: a wage that goes flat, a slow curve, and a steep line that starts below zero.',
      }}
    />
  )
}

export default MathematicsOfGettingAheadPage
