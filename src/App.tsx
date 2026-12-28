import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteShell } from '@/components/layout/site-shell'
import { HomePage } from '@/pages/home-page'
import { WorkIndexPage } from '@/pages/work-index-page'
import { ProjectDetailPage } from '@/pages/project-detail-page'
import { WritingIndexPage } from '@/pages/writing-index-page'
import { ArticleDetailPage } from '@/pages/article-detail-page'
import { SemiconductorSystemsGuidePage } from '@/pages/semiconductor-systems-guide-page'
import { AboutPage } from '@/pages/about-page'
import { NotFoundPage } from '@/pages/not-found-page'
import { LoadingState } from '@/components/state/query-states'

// ~16k-word code-backed article: split into its own chunk so its text
// never weighs on the initial load of every other page.
const HiddenStructureOfWorkPage = lazy(() => import('@/pages/hidden-structure-of-work-page'))
const FromCapabilityToValuePage = lazy(() => import('@/pages/from-capability-to-value-page'))
const TheBindingLinkPage = lazy(() => import('@/pages/the-binding-link-page'))
const TheControlPlaneProblemPage = lazy(() => import('@/pages/the-control-plane-problem-page'))
const ProximaBundlerGuidePage = lazy(() => import('@/pages/proxima-bundler-guide-page'))
const YouWillEarnMillionsPage = lazy(() => import('@/pages/you-will-earn-millions-page'))
const YourPayIsAPricePage = lazy(() => import('@/pages/your-pay-is-a-price-page'))
const BusinessResearchFromFirstPrinciplesPage = lazy(
  () => import('@/pages/business-research-from-first-principles-page'),
)
const TheInvisibleForcesThatRunTheWorldPage = lazy(
  () => import('@/pages/the-invisible-forces-that-run-the-world-page'),
)
const WhyPeopleBuyPage = lazy(() => import('@/pages/why-people-buy-page'))
const BorrowedBeliefPage = lazy(() => import('@/pages/borrowed-belief-page'))
const CompaniesThatOwnCompaniesPage = lazy(() => import('@/pages/companies-that-own-companies-page'))
const YourOwnBankPage = lazy(() => import('@/pages/your-own-bank-page'))
const MathematicsOfGettingAheadPage = lazy(() => import('@/pages/mathematics-of-getting-ahead-page'))
const WhenMoneyWorksWithoutYouPage = lazy(() => import('@/pages/when-money-works-without-you-page'))
const KnowingMoreThanOneThingPage = lazy(() => import('@/pages/knowing-more-than-one-thing-page'))
// University Library: three route-level chunks; chapter text and each
// course's figures load lazily inside the chapter page.
const LibraryIndexPage = lazy(() => import('@/pages/library/library-index-page'))
const LibraryCoursePage = lazy(() => import('@/pages/library/library-course-page'))
const LibraryChapterPage = lazy(() => import('@/pages/library/library-chapter-page'))

function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route index element={<HomePage />} />
        <Route path="work" element={<WorkIndexPage />} />
        <Route path="work/:slug" element={<ProjectDetailPage />} />
        <Route path="articles" element={<WritingIndexPage />} />
        <Route
          path="library"
          element={
            <Suspense fallback={<LoadingState label="Loading library" />}>
              <LibraryIndexPage />
            </Suspense>
          }
        />
        <Route
          path="library/:course"
          element={
            <Suspense fallback={<LoadingState label="Loading textbook" />}>
              <LibraryCoursePage />
            </Suspense>
          }
        />
        <Route
          path="library/:course/:chapter"
          element={
            <Suspense fallback={<LoadingState label="Loading chapter" />}>
              <LibraryChapterPage />
            </Suspense>
          }
        />
        <Route path="articles/semiconductor-systems-guide" element={<SemiconductorSystemsGuidePage />} />
        <Route
          path="articles/hidden-structure-of-work"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <HiddenStructureOfWorkPage />
            </Suspense>
          }
        />
        <Route
          path="articles/you-will-earn-millions"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <YouWillEarnMillionsPage />
            </Suspense>
          }
        />
        <Route
          path="articles/your-pay-is-a-price"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <YourPayIsAPricePage />
            </Suspense>
          }
        />
        <Route
          path="articles/borrowed-belief"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <BorrowedBeliefPage />
            </Suspense>
          }
        />
        <Route
          path="articles/companies-that-own-companies"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <CompaniesThatOwnCompaniesPage />
            </Suspense>
          }
        />
        <Route
          path="articles/your-own-bank"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <YourOwnBankPage />
            </Suspense>
          }
        />
        <Route
          path="articles/mathematics-of-getting-ahead"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <MathematicsOfGettingAheadPage />
            </Suspense>
          }
        />
        <Route
          path="articles/when-money-works-without-you"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <WhenMoneyWorksWithoutYouPage />
            </Suspense>
          }
        />
        <Route
          path="articles/knowing-more-than-one-thing"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <KnowingMoreThanOneThingPage />
            </Suspense>
          }
        />
        <Route
          path="articles/why-people-buy"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <WhyPeopleBuyPage />
            </Suspense>
          }
        />
        <Route
          path="articles/the-invisible-forces-that-run-the-world"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <TheInvisibleForcesThatRunTheWorldPage />
            </Suspense>
          }
        />
        <Route
          path="articles/business-research-from-first-principles"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <BusinessResearchFromFirstPrinciplesPage />
            </Suspense>
          }
        />
        <Route
          path="articles/from-capability-to-value"
          element={
            <Suspense fallback={null}>
              <FromCapabilityToValuePage />
            </Suspense>
          }
        />
        <Route
          path="articles/the-binding-link"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <TheBindingLinkPage />
            </Suspense>
          }
        />
        <Route
          path="articles/the-control-plane-problem"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <TheControlPlaneProblemPage />
            </Suspense>
          }
        />
        <Route
          path="articles/proxima-bundler-guide"
          element={
            <Suspense fallback={<LoadingState label="Loading article" />}>
              <ProximaBundlerGuidePage />
            </Suspense>
          }
        />
        <Route path="articles/:slug" element={<ArticleDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
