import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Analytics from './components/Analytics'
import Canonical from './components/Canonical'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Home = lazy(() => import('./pages/Home'))
const StudyGuides = lazy(() => import('./pages/StudyGuides'))
const FreeResources = lazy(() => import('./pages/FreeResources'))
const MslCoaching = lazy(() => import('./pages/MslCoaching'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPostAppeTopics = lazy(() => import('./pages/BlogPostAppeTopics'))
const BlogPostLoanPayoff = lazy(() => import('./pages/BlogPostLoanPayoff'))
const BlogPostCareerLessons = lazy(() => import('./pages/BlogPostCareerLessons'))
const BlogPostSample = lazy(() => import('./pages/BlogPostSample'))

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-ivory" aria-busy="true">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-200 border-t-teal-500" />
    </div>
  )
}

/** Preserve hash when redirecting old Industry Pivot deep links. */
function IndustryPivotRedirect() {
  const { hash } = useLocation()
  return <Navigate to={`/free-resources${hash || '#industry-pivot'}`} replace />
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <ScrollToTop />
      <Canonical />
      <Analytics />
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/study-guides" element={<StudyGuides />} />
            <Route path="/free-resources" element={<FreeResources />} />
            <Route path="/msl-coaching" element={<MslCoaching />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/top-5-appe-disease-states" element={<BlogPostAppeTopics />} />
            <Route path="/blog/how-i-paid-off-pharmacy-school-loans" element={<BlogPostLoanPayoff />} />
            <Route path="/blog/4-career-lessons-id-give-my-younger-self" element={<BlogPostCareerLessons />} />
            <Route path="/blog/retail-pharmacy-to-msl" element={<BlogPostSample />} />
            {/* Retired routes → permanent destinations */}
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/mentorship" element={<Navigate to="/msl-coaching" replace />} />
            <Route path="/industry-pivot" element={<IndustryPivotRedirect />} />
            <Route path="/wellness" element={<Navigate to="/" replace />} />
            <Route path="/wellness/*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  )
}
