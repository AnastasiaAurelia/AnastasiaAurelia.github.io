/**
 * Generates dist/404.html — the GitHub Pages SPA fallback — from the
 * already-built dist/index.html, run as a postbuild step (Node's native
 * TypeScript support, no bundler).
 *
 * GitHub Pages has no server-side rewrite rule, so a direct request for
 * /work/researchlens (a refresh, or a link opened in a new tab) 404s at
 * the CDN before React Router ever sees it. GitHub Pages does let a
 * static 404.html handle that instead. This file reuses the real
 * build's <head> (so the tab title/favicon/fonts are correct even
 * during the redirect) but intentionally does NOT include the app
 * bundle's <script> tag — its only job is to redirect immediately via
 * the query-string encoding trick, not to mount the app. The matching
 * "restore" half of this lives permanently in index.html and rewrites
 * the URL back to the clean path before React mounts.
 *
 * Pattern: https://github.com/rafgraph/spa-github-pages (MIT).
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'

const INDEX_PATH = 'dist/index.html'
const OUTPUT_PATH = 'dist/404.html'

// This is a GitHub *user* site (AnastasiaAurelia.github.io), served at
// the domain root — see vite.config.ts, which is the single place the
// actual repo topology lives. Zero path segments belong to the "base",
// so the whole pathname is the route to restore.
const PATH_SEGMENTS_TO_KEEP = 0

// Pre-migration project-site base. The repo used to be "anastasia-
// portfolio", served at /anastasia-portfolio/, so old bookmarked or
// indexed links (e.g. /anastasia-portfolio/work/researchlens) still
// point here. GitHub Pages only supports one site-root 404.html — there
// is no per-directory override — so any request under this prefix with
// no matching file lands here too, and needs its own branch: strip the
// legacy prefix and hand off to the *same* ?/ restore contract below,
// just retargeted at the real root. Safe to delete this branch (and
// public/anastasia-portfolio/) once traffic to the old path is negligible.
const LEGACY_PROJECT_BASE = '/anastasia-portfolio'

if (!existsSync(INDEX_PATH)) {
  console.error(`${INDEX_PATH} not found — run the build before generating the SPA fallback.`)
  process.exit(1)
}

const indexHtml = readFileSync(INDEX_PATH, 'utf8')
const headMatch = indexHtml.match(/<head>([\s\S]*?)<\/head>/i)

if (!headMatch) {
  console.error(`Could not find a <head> section in ${INDEX_PATH}.`)
  process.exit(1)
}

// Strip the bundle's <script type="module"> and its <link rel="stylesheet">
// (Vite injects both into <head>, not <body>, on a production build).
// 404.html must never try to boot the app — its body has no #root to
// mount into, and depending on it not to run before the redirect fires
// would mean relying on script-execution-order/timing between a classic
// script and a deferred module script, which isn't something to build a
// "reliable" deploy on. Its only job is the redirect below.
const head = headMatch[1]
  .replace(/\s*<script type="module"[^>]*><\/script>/i, '')
  .replace(/\s*<link rel="stylesheet" crossorigin href="[^"]*"\s*\/?>/i, '')

const redirectScript = `
    <script type="text/javascript">
      // GitHub Pages SPA fallback (redirect half). See index.html for the
      // matching restore script. Pattern: https://github.com/rafgraph/spa-github-pages
      var l = window.location;
      var legacyBase = '${LEGACY_PROJECT_BASE}';
      if (l.pathname === legacyBase || l.pathname.indexOf(legacyBase + '/') === 0) {
        // Old project-site link with no matching file (e.g. a direct hit
        // to /anastasia-portfolio/work/researchlens, not the already-
        // encoded ?/ form — that's served straight from
        // public/anastasia-portfolio/index.html and never reaches here).
        // Strip the legacy prefix and reuse the same ?/ restore contract
        // as the standard branch below, retargeted at the real root.
        var rest = l.pathname.slice(legacyBase.length).replace(/^\\//, '');
        l.replace(
          l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') + '/?/' +
          rest.replace(/&/g, '~and~') +
          (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
          l.hash
        );
      } else {
        var pathSegmentsToKeep = ${PATH_SEGMENTS_TO_KEEP};
        l.replace(
          l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
          l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
          l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
          (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
          l.hash
        );
      }
    </script>`

const fallbackHtml = `<!doctype html>
<html lang="en">
  <head>${head}${redirectScript}
  </head>
  <body></body>
</html>
`

writeFileSync(OUTPUT_PATH, fallbackHtml)
console.log(`Generated ${OUTPUT_PATH} (SPA fallback, pathSegmentsToKeep=${PATH_SEGMENTS_TO_KEEP}).`)

// Give crawler-facing routes a real HTTP entry point on Pages, so a direct
// request (or a link-preview fetcher such as LinkedIn) gets 200 instead of
// relying on the SPA 404 redirect. React still renders the final page.
// Routes may optionally provide static social metadata because many preview
// crawlers do not execute the client-side react-helmet-async update.
type EntryPoint = {
  route: string
  title?: string
  description?: string
  image?: string
}

const ENTRY_POINTS: EntryPoint[] = [
  {
    route: 'work/computer-vision-lpr',
    title: 'Computer Vision and LPR Reliability · Anastasia Aurelia',
    description:
      'Case study on hardening a license-plate-recognition computer vision pipeline for reliability under real-world conditions.',
    image: 'https://anastasiaaurelia.github.io/assets/cv-lpr/two-plane-reliability-system.png',
  },
  'work',
  'work/researchlens',
  'work/agentic-workflows',
  'articles',
  'articles/diana-nightshift-deterministic-control',
  'articles/hidden-structure-of-work',
  'articles/from-capability-to-value',
  'articles/the-binding-link',
  'articles/the-control-plane-problem',
  {
    route: 'articles/business-research-from-first-principles',
    title: 'Business Research from First Principles · Anastasia Aurelia',
    description:
      'A synthesis of forty-five books on problem framing, statistics and causal inference, market and competitive research, product feasibility, pricing and valuation, and decision science under uncertainty -- resolved into one reusable research-to-decision method, five worked cases, and original verified figures.',
  },
  {
    route: 'articles/you-will-earn-millions',
    title: 'You Will Earn Millions. Will You Keep One? · Anastasia Aurelia',
    description:
      'A median salary passes nearly $5 million through your hands over a career. The mathematics of savings rate, time, real returns, costs and behaviour -- with interactive calculators and a century of market data.',
  },
  {
    route: 'articles/your-pay-is-a-price',
    title: 'Your Pay Is a Price. Who Set It? · Anastasia Aurelia',
    description:
      'Pay is a price set by value, alternatives and share. The mathematics of bargaining zones, first offers, price leverage, elasticity and freelance rates, with interactive calculators and 2026 data.',
  },
  {
    route: 'articles/the-invisible-forces-that-run-the-world',
    title: 'The Invisible Forces That Run the World · Anastasia Aurelia',
    description:
      'Adam Smith\u2019s invisible hand is actually at least three separate mechanisms \u2014 expectations, institutions, and power \u2014 each with its own documented failure mode. Fifteen economists, five original interactive models, and two centuries of evidence.',
    image: '/images/articles/the-invisible-forces-that-run-the-world/social-card.png',
  },
  {
    route: 'articles/why-people-buy',
    title: 'Why People Buy: The Economics of the Second Sale · Anastasia Aurelia',
    description:
      'A purchase is a forecast the buyer makes under uncertainty. Fifteen sales books from 1906\u20131935, rebuilt as models of trust, funnels, acquisition cost and customer value \u2014 and, inside a simple model, the exact condition under which honest selling beats high pressure.',
    image: '/images/articles/why-people-buy/social-card.png',
  },
  {
    route: 'articles/borrowed-belief',
    title: 'Borrowed Belief: The Mathematics of Bubbles, and Why the Debt Outlives the Price · Anastasia Aurelia',
    description:
      'Why a boom built on credit ends in years of repayment: interactive models of valuation, margin, crash risk, collateral loops and balance-sheet recessions.',
    image: '/images/articles/borrowed-belief/social-card.png',
  },
  {
    route: 'articles/companies-that-own-companies',
    title: 'Control Multiplied, Ownership Divided: Why the Wealthy Own Companies That Own Companies · Anastasia Aurelia',
    description:
      'How holding companies separate control from ownership, cash from owners and risk between companies, with models of chains, deferral and tunnelling.',
    image: '/images/articles/companies-that-own-companies/social-card.png',
  },
  {
    route: 'articles/your-own-bank',
    title: 'What If You Were Your Own Bank? The Arithmetic of Borrowing From Yourself · Anastasia Aurelia',
    description:
      'An interactive look at \'infinite banking\': what a policy loan costs, how cash value is built, what banks can do that people cannot, and liquidity.',
    image: '/images/articles/your-own-bank/social-card.png',
  },
  {
    route: 'articles/mathematics-of-getting-ahead',
    title: 'The Mathematics of Getting Ahead: Hours, Leverage and the Equations Behind an Income · Anastasia Aurelia',
    description:
      'The equations behind getting ahead: the cap of hours, units and margins, free entry, the Freedom Number, presale tests, skills and long-term games.',
    image: '/images/articles/mathematics-of-getting-ahead/social-card.png',
  },
  {
    route: 'articles/when-money-works-without-you',
    title: 'When Money Works Without You: The Economics of Assets That Earn While You Sleep · Anastasia Aurelia',
    description:
      'The economics of income that arrives without your hours: churn, lifetime value, first-copy costs, royalties, decaying content and the odds of failure.',
    image: '/images/articles/when-money-works-without-you/social-card.png',
  },
  {
    route: 'articles/knowing-more-than-one-thing',
    title: 'The Unfair Advantage of Knowing More Than One Thing: Specialists, Integrators and the Arithmetic of Combination · Anastasia Aurelia',
    description:
      'Why combining skills pays only when they interact: Babbage\'s pin factory, complementarity, depth versus breadth, weakest links and the integrator.',
    image: '/images/articles/knowing-more-than-one-thing/social-card.png',
  },
  ...libraryEntryPoints(),
].map((entry) => (typeof entry === 'string' ? { route: entry } : entry))

// University Library routes come from the generated catalog: the landing page
// plus every textbook that exists (finished or in local production review).
function libraryEntryPoints(): string[] {
  type Entry = { slug: string; status: string; chapters?: { slug: string }[] }
  const file = 'src/content/library/catalog.json'
  if (!existsSync(file)) return []
  const catalog = JSON.parse(readFileSync(file, 'utf8')) as { resources: Entry[] }
  return [
    'library',
    ...catalog.resources
      .filter((r) => (r.status === 'available' || r.status === 'in_production') && r.chapters?.length)
      .flatMap((r) => [`library/${r.slug}`, ...r.chapters!.map((c) => `library/${r.slug}/${c.slug}`)]),
  ]
}

function withStaticSocialMetadata(html: string, entry: EntryPoint) {
  if (!entry.title || !entry.description) return html

  const url = `https://anastasiaaurelia.github.io/${entry.route}`
  const imageTags = entry.image
    ? `
    <meta property="og:image" content="${entry.image}" />
    <meta name="twitter:image" content="${entry.image}" />
    <meta name="twitter:card" content="summary_large_image" />`
    : '<meta name="twitter:card" content="summary" />'

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${entry.title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${entry.description}" />`,
    )
    .replace(
      '</head>',
      `    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${entry.title}" />
    <meta property="og:description" content="${entry.description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Anastasia Aurelia" />
    ${imageTags}
    <meta name="twitter:title" content="${entry.title}" />
    <meta name="twitter:description" content="${entry.description}" />
  </head>`,
    )
}

for (const entry of ENTRY_POINTS) {
  const directory = `dist/${entry.route}`
  mkdirSync(directory, { recursive: true })
  writeFileSync(`${directory}/index.html`, withStaticSocialMetadata(indexHtml, entry))
  console.log(`Generated ${directory}/index.html.`)
}
