import { LongFormArticle } from '@/components/long-form/long-form-article'
import { BusinessResearchVisual } from '@/components/long-form/business-research-visuals'
import {
  BUSINESS_RESEARCH_ARTICLE_SUMMARY as SUMMARY,
  BUSINESS_RESEARCH_SUBTITLE,
} from '@/content/static-articles'
import articleMarkdown from '@/content/articles/business-research-from-first-principles.md?raw'

export function BusinessResearchFromFirstPrinciplesPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={BUSINESS_RESEARCH_SUBTITLE}
      kicker="Research methodology and decision science"
      markdown={articleMarkdown}
      renderVisual={(id) => <BusinessResearchVisual id={id} />}
    />
  )
}

export default BusinessResearchFromFirstPrinciplesPage
