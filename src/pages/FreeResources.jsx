import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import CareerPath from '../components/CareerPath'
import FunctionalAreas from '../components/FunctionalAreas'
import ResourceLibrary from '../components/ResourceLibrary'
import Reveal from '../components/Reveal'
import InterestListForm from '../components/InterestListForm'

export default function FreeResources() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [hash])

  useEffect(() => {
    const sectionId =
      hash === '#your-path-to-becoming-an-msl'
        ? 'your-path-to-becoming-an-msl'
        : hash === '#functional-areas'
          ? 'functional-areas'
          : hash === '#starter-guide'
            ? 'starter-guide'
            : hash === '#industry-pivot'
              ? 'industry-pivot'
              : null
    if (sectionId) {
      const el = document.getElementById(sectionId)
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
        return () => clearTimeout(timer)
      }
    }
  }, [hash])

  return (
    <main className="min-h-[60vh]">
      <Helmet>
        <title>Free Pharmacy Resources & Industry Pivot Roadmap | PharmacyGuides</title>
        <meta
          name="description"
          content="Free pharmacy resources: industry pivot roadmap, functional areas, MSL path, networking tools, and a Starter Guide waitlist from Dr. Sarah."
        />
      </Helmet>

      <section className="py-12 sm:py-16 bg-black text-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="eyebrow-on-dark mb-3">Free Resources</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-4">
            Tools to plan your next step
          </h1>
          <p className="text-ivory/65 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Industry pivot roadmap, career resources, and free downloads with no paywall. For deeper 1:1 support, join the{' '}
            <Link to="/msl-coaching" className="link-underline text-teal-300 hover:text-teal-200">
              MSL coaching interest list
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="starter-guide" className="scroll-mt-28 py-14 sm:py-20 bg-ivory">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-8">
              <p className="eyebrow mb-2">Coming soon</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-3">
                Free Starter Guide waitlist
              </h2>
              <p className="text-midnight-500 text-base sm:text-lg">
                Get notified when the free Starter Guide drops.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <InterestListForm
              idPrefix="starter-guide"
              subject="Starter Guide waitlist"
              submitLabel="Notify me"
              successMessage="You’re on the Starter Guide waitlist. Talk soon!"
            />
          </Reveal>
        </div>
      </section>

      <section id="industry-pivot" className="scroll-mt-28">
        <div className="relative py-12 sm:py-14 bg-white border-y border-midnight-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="eyebrow mb-2">Industry Transition Roadmap</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mb-4">
              Start Your Industry Journey
            </h2>
            <p className="text-midnight-500 max-w-2xl mx-auto">
              Whether you&apos;re a pharmacy student or a practicing pharmacist, use this roadmap to{' '}
              <strong className="text-midnight-700">plan your pivot</strong> into industry roles.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/msl-coaching"
                className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold shadow-glow hover:bg-teal-400 transition-colors"
              >
                MSL Coaching Interest List
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-midnight-200 text-midnight-700 font-semibold hover:border-teal-400 hover:text-teal-600 transition-colors"
              >
                Read the blog
              </Link>
            </div>
          </div>
        </div>
        <FunctionalAreas />
        <CareerPath />
        <ResourceLibrary />
      </section>
    </main>
  )
}
