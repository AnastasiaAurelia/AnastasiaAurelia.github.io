import { LongFormArticle } from '@/components/long-form/long-form-article'
import { KnowingMoreThanOneThingCover, KnowingMoreThanOneThingVisual } from '@/components/long-form/knowing-more-than-one-thing-visuals'
import { MORE_THAN_ONE_THING_ARTICLE_SUMMARY as SUMMARY, MORE_THAN_ONE_THING_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/knowing-more-than-one-thing.md?raw'

export function KnowingMoreThanOneThingPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={MORE_THAN_ONE_THING_SUBTITLE}
      kicker="Babbage's principle, complementarity and the polymath as integrator"
      markdown={articleMarkdown}
      renderVisual={(id) => <KnowingMoreThanOneThingVisual id={id} />}
      cover={<KnowingMoreThanOneThingCover />}
      socialImage={{
        path: '/images/articles/knowing-more-than-one-thing/social-card.png',
        alt: 'Two overlapping squares with a highlighted overlap, beside the title: The Unfair Advantage of Knowing More Than One Thing.',
      }}
    />
  )
}

export default KnowingMoreThanOneThingPage
