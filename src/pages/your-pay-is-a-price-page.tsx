import { LongFormArticle } from '@/components/long-form/long-form-article'
import { PayPriceCover, PayPriceVisual } from '@/components/long-form/pay-price-visuals'
import { PAY_PRICE_ARTICLE_SUMMARY as SUMMARY, PAY_PRICE_SUBTITLE } from '@/content/static-articles'
import articleMarkdown from '@/content/articles/your-pay-is-a-price.md?raw'

export function YourPayIsAPricePage() {
  return (
    <LongFormArticle
      summary={SUMMARY}
      subtitle={PAY_PRICE_SUBTITLE}
      kicker="Pricing, bargaining and pay from first principles"
      markdown={articleMarkdown}
      renderVisual={(id) => <PayPriceVisual id={id} />}
      bodyClassName="[&_table]:[overflow-wrap:normal]"
      cover={<PayPriceCover />}
      socialImage={{
        path: '/images/articles/your-pay-is-a-price/social-card.png',
        alt: 'A salary scale with a floor and a ceiling; the band between them is the surplus whose division is negotiated.',
      }}
    />
  )
}

export default YourPayIsAPricePage
