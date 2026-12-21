import { LongFormArticle } from '@/components/long-form/long-form-article'
import { CompaniesThatOwnCompaniesCover, CompaniesThatOwnCompaniesVisual } from '@/components/long-form/companies-that-own-companies-visuals'
import { OWNERSHIP_CHAIN_ARTICLE_SUMMARY as SUMMARY, OWNERSHIP_CHAIN_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/companies-that-own-companies.md?raw'

export function CompaniesThatOwnCompaniesPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={OWNERSHIP_CHAIN_SUBTITLE}
      kicker="Holding companies, business groups and the wedge between control and ownership"
      markdown={articleMarkdown}
      renderVisual={(id) => <CompaniesThatOwnCompaniesVisual id={id} />}
      cover={<CompaniesThatOwnCompaniesCover />}
      socialImage={{
        path: '/images/articles/companies-that-own-companies/social-card.png',
        alt: 'Social card: a small block on a lever lifting a stack of boxes, beside the title Control Multiplied, Ownership Divided.',
      }}
    />
  )
}

export default CompaniesThatOwnCompaniesPage
