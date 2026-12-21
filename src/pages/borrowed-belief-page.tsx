import { LongFormArticle } from '@/components/long-form/long-form-article'
import { BorrowedBeliefCover, BorrowedBeliefVisual } from '@/components/long-form/borrowed-belief-visuals'
import { BORROWED_BELIEF_ARTICLE_SUMMARY as SUMMARY, BORROWED_BELIEF_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/borrowed-belief.md?raw'

export function BorrowedBeliefPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={BORROWED_BELIEF_SUBTITLE}
      kicker="Bubbles, leverage and the long hangover"
      markdown={articleMarkdown}
      renderVisual={(id) => <BorrowedBeliefVisual id={id} />}
      cover={<BorrowedBeliefCover />}
      socialImage={{
        path: '/images/articles/borrowed-belief/social-card.png',
        alt: 'Borrowed Belief: an upside-down pyramid of fading bars resting on one solid bar, beside the title and the subtitle “The mathematics of bubbles, and why the debt outlives the price”.',
      }}
    />
  )
}

export default BorrowedBeliefPage
