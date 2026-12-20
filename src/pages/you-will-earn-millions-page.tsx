import { LongFormArticle } from '@/components/long-form/long-form-article'
import { SalaryMillionaireCover, SalaryMillionaireVisual } from '@/components/long-form/salary-millionaire-visuals'
import {
  SALARY_MILLIONAIRE_ARTICLE_SUMMARY as SUMMARY,
  SALARY_MILLIONAIRE_SUBTITLE,
} from '@/content/static-articles'
import articleMarkdown from '@/content/articles/you-will-earn-millions.md?raw'

export function YouWillEarnMillionsPage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={SALARY_MILLIONAIRE_SUBTITLE}
      kicker="Personal finance from first principles"
      markdown={articleMarkdown}
      renderVisual={(id) => <SalaryMillionaireVisual id={id} />}
      bodyClassName="[&_table]:[overflow-wrap:normal]"
      cover={<SalaryMillionaireCover />}
      socialImage={{
        path: '/images/articles/you-will-earn-millions/social-card.png',
        alt: 'Forty bars of yearly pay with the 15% saved highlighted, growing into a balance that reaches $1 million in today\'s dollars only after 40 years.',
      }}
    />
  )
}

export default YouWillEarnMillionsPage
