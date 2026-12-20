import { LongFormArticle } from '@/components/long-form/long-form-article'
import { EconomicForcesCover, EconomicForcesVisual } from '@/components/long-form/economic-forces-visuals'
import { INVISIBLE_FORCES_ARTICLE_SUMMARY as SUMMARY, INVISIBLE_FORCES_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/the-invisible-forces-that-run-the-world.md?raw'

export function TheInvisibleForcesThatRunTheWorldPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={INVISIBLE_FORCES_SUBTITLE}
      kicker="Economic theory, institutions and the myth of the single invisible hand"
      markdown={articleMarkdown}
      renderVisual={(id) => <EconomicForcesVisual id={id} />}
      cover={<EconomicForcesCover />}
      socialImage={{
        path: '/images/articles/the-invisible-forces-that-run-the-world/social-card.png',
        alt: 'Three overlapping circles labelled Expectations, Institutions, and Power, representing the three mechanisms that actually run a market.',
      }}
    />
  )
}

export default TheInvisibleForcesThatRunTheWorldPage
