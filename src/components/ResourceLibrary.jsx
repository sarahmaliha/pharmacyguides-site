import { useState, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { RxPill } from './icons/PharmaIcons'
import { downloadGlossaryPdf } from '../utils/glossaryPdf'

const CATEGORIES = ['All', 'Study Guides', 'Industry Pivot', 'Networking']

const INITIAL_RESOURCES = [
  { id: 1, title: 'NAPLEX Core Topics Summary', category: 'Study Guides', description: 'Concise review of high-yield NAPLEX topics with key drug facts and clinical pearls.', tags: ['NAPLEX', 'Clinical'] },
  { id: 2, title: 'MPJE State Law Overview', category: 'Study Guides', description: 'State-specific pharmacy law summaries for MPJE prep and licensure.', tags: ['MPJE', 'Law'] },
  { id: 7, title: 'Functional Areas', category: 'Industry Pivot', description: 'Understand the different areas within the pharmaceutical industry where you can shine', tags: ['MSL', 'Career'] },
  { id: 3, title: 'Your Path to Becoming an MSL', category: 'Industry Pivot', description: 'A step-by-step roadmap from clinical pharmacy to Medical Science Liaison', tags: ['MSL', 'Industry'] },
  { id: 4, title: 'Industry Acronym Glossary (Free)', category: 'Industry Pivot', description: 'KPI, KOL, Medical Affairs, and 50+ terms every industry-bound pharmacist should know.', tags: ['Glossary', 'Industry'] },
  { id: 5, title: 'Linkedin Outreach Example', category: 'Networking', description: 'An example of how to connect with a recruiter/current employee on LinkedIn.', tags: ['LinkedIn', 'Networking'] },
]

const OUTREACH_EXAMPLE = `Hi [Name],

I came across your profile and noticed your path into [role/company]. As a pharmacist exploring a transition into [e.g., Medical Affairs / MSL], I’d be grateful for 10-15 minutes of your time to learn about your experience and any advice you might have for someone at my stage.

I’m happy to work around your schedule and can send a calendar link if that’s easier. Thank you for considering. I really appreciate it.

Best,
[Your name]`

const MSL_SECTION_ID = 'your-path-to-becoming-an-msl'
const FUNCTIONAL_AREAS_SECTION_ID = 'functional-areas'

function scrollToMslSection() {
  document.getElementById(MSL_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollToFunctionalAreasSection() {
  document.getElementById(FUNCTIONAL_AREAS_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const SHOP_STUDY_GUIDES_SECTION_ID = 'shop-study-guides'
const PHARMACY_LAW_MPJE_SECTION_ID = 'pharmacy-law-mpje-resources'

function scrollToShopStudyGuidesSection() {
  document.getElementById(SHOP_STUDY_GUIDES_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollToPharmacyLawMpjeSection() {
  document.getElementById(PHARMACY_LAW_MPJE_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function ResourceLibrary() {
  const { pathname } = useLocation()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [outreachModalOpen, setOutreachModalOpen] = useState(false)
  const [preparingPdf, setPreparingPdf] = useState(false)

  async function handleDownloadGlossary() {
    if (preparingPdf) return
    setPreparingPdf(true)
    try {
      await downloadGlossaryPdf()
    } catch (err) {
      console.error('Failed to generate glossary PDF', err)
    } finally {
      setPreparingPdf(false)
    }
  }
  const isOnIndustryPivotPage = pathname === '/free-resources' || pathname === '/industry-pivot'
  const isOnStudyGuidesPage = pathname === '/study-guides'

  const filtered = useMemo(() => {
    return INITIAL_RESOURCES.filter((r) => {
      const matchCategory = category === 'All' || r.category === category
      const matchSearch =
        !search.trim() ||
        [r.title, r.description, ...r.tags].some((s) =>
          s.toLowerCase().includes(search.toLowerCase())
        )
      return matchCategory && matchSearch
    })
  }, [search, category])

  return (
    <>
      {outreachModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="outreach-modal-title"
          onClick={() => setOutreachModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 id="outreach-modal-title" className="font-display font-semibold text-slate-900 text-lg">
                Example outreach message
              </h3>
              <button
                type="button"
                onClick={() => setOutreachModalOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <p className="text-slate-600 text-sm whitespace-pre-line font-medium">
                {OUTREACH_EXAMPLE}
              </p>
            </div>
          </div>
        </div>
      )}
      <section className="py-16 sm:py-24 bg-brand-mintLight/50 relative overflow-hidden">
      {/* Subtle pill pattern */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="resource-pills" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 7 27.5 L 23 27.5 A 2.5 2.5 0 0 1 23 32.5 L 7 32.5 A 2.5 2.5 0 0 1 7 27.5 Z" fill="#99f6e4" />
              <path d="M 37 7.5 L 53 7.5 A 2.5 2.5 0 0 1 53 12.5 L 37 12.5 A 2.5 2.5 0 0 1 37 7.5 Z" fill="#99f6e4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#resource-pills)" />
        </svg>
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex w-12 h-12 rounded-xl bg-teal-100 text-teal-600 items-center justify-center mx-auto mb-4" aria-hidden="true">
            <RxPill className="w-6 h-6" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Clinical and Industry Resource Vault
          </h2>
          <p className="mt-4 text-slate-600">
            Search and filter guides, templates, and tools for clinical prep and industry transition.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="search"
              placeholder="Search resources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              aria-label="Search resources"
            />
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-teal-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((resource) => (
            <article
              key={resource.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-teal-200 hover:-translate-y-1 transition-all"
            >
              <span className="inline-block px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-medium mb-3">
                {resource.category}
              </span>
              <h3 className="font-display font-semibold text-slate-900 text-lg mb-2">
                {resource.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                {resource.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {resource.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              {resource.id === 1 ? (
                isOnStudyGuidesPage ? (
                  <button
                    type="button"
                    onClick={scrollToShopStudyGuidesSection}
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </button>
                ) : (
                  <Link
                    to="/study-guides#shop-study-guides"
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </Link>
                )
              ) : resource.id === 2 ? (
                isOnStudyGuidesPage ? (
                  <button
                    type="button"
                    onClick={scrollToPharmacyLawMpjeSection}
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </button>
                ) : (
                  <Link
                    to="/study-guides#pharmacy-law-mpje-resources"
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </Link>
                )
              ) : resource.id === 3 ? (
                isOnIndustryPivotPage ? (
                  <button
                    type="button"
                    onClick={scrollToMslSection}
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </button>
                ) : (
                  <Link
                    to="/free-resources#your-path-to-becoming-an-msl"
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </Link>
                )
              ) : resource.id === 4 ? (
                <button
                  type="button"
                  onClick={handleDownloadGlossary}
                  disabled={preparingPdf}
                  className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {preparingPdf ? 'Preparing…' : 'Download Now'}
                </button>
              ) : resource.id === 5 ? (
                <button
                  type="button"
                  onClick={() => setOutreachModalOpen(true)}
                  className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                >
                  Click/Tap Here
                </button>
              ) : resource.id === 7 ? (
                isOnIndustryPivotPage ? (
                  <button
                    type="button"
                    onClick={scrollToFunctionalAreasSection}
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </button>
                ) : (
                  <Link
                    to="/free-resources#functional-areas"
                    className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                  >
                    Learn More
                  </Link>
                )
              ) : (
                <Link
                  to="/study-guides"
                  className="block w-full py-2.5 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold text-sm hover:bg-teal-50 transition-colors text-center"
                >
                  Learn More
                </Link>
              )}
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 py-12">
            No resources match your search. Try a different term or category.
          </p>
        )}
      </div>
    </section>
    </>
  )
}
