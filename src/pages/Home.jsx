import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import FeaturedBundle from '../components/FeaturedBundle'
import Reveal from '../components/Reveal'
import GeneralQuestionsForm from '../components/GeneralQuestionsForm'

const DOORS = [
  {
    n: '01',
    title: 'Study Guides',
    blurb: 'Made for pharmacy students: high-yield one-pagers for class, rotations, and boards.',
    to: '/study-guides',
    tone: 'bg-[#E8EEF2] hover:bg-[#DCE6EC]',
    num: 'text-dusty-500',
    arrow: 'text-teal-600',
  },
  {
    n: '02',
    title: 'MSL Coaching',
    blurb: '1:1 strategy for pharmacists ready to move into industry.',
    to: '/msl-coaching',
    tone: 'bg-[#E7EFEA] hover:bg-[#DBE8E0]',
    num: 'text-sage-500',
    arrow: 'text-teal-600',
  },
  {
    n: '03',
    title: 'Free Resources',
    blurb: 'Starter guides, career tools, and an industry roadmap when you want a head start.',
    to: '/free-resources',
    tone: 'bg-[#F3E8EE] hover:bg-[#EBDCE5]',
    num: 'text-accent-500',
    arrow: 'text-accent-500',
  },
]

function ArrowIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
    </svg>
  )
}

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash !== '#about') return
    const el = document.getElementById('about')
    if (!el) return
    const timer = setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
    return () => clearTimeout(timer)
  }, [hash])

  return (
    <>
      <Helmet>
        <title>PharmacyGuides: Study Guides, MSL Coaching & Free Resources</title>
        <meta
          name="description"
          content="PharmacyGuides by Dr. Sarah Mahmood: high-yield study guides for pharmacy students, MSL coaching for pharmacists, and free career resources."
        />
      </Helmet>

      <Hero />

      <section className="bg-ivory px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {DOORS.map((door, i) => (
            <Reveal key={door.title} delayMs={i * 60}>
              <Link
                to={door.to}
                className={`group flex flex-col justify-between min-h-[9.5rem] rounded-2xl ${door.tone} px-5 py-5 sm:px-6 sm:py-6 transition-colors hover:-translate-y-0.5`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className={`text-sm font-semibold tabular-nums ${door.num}`}>{door.n}</p>
                  <span
                    className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${door.arrow}`}
                  >
                    <ArrowIcon />
                  </span>
                </div>
                <div className="mt-6">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-midnight">
                    {door.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-midnight-500 leading-relaxed">
                    {door.blurb}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-black text-ivory py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-teal-300 mb-5">
              The standard
            </p>
            <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-ivory">
              Know your worth. Build with strategy.{' '}
              <span className="text-teal-300">Never settle for less than you deserve.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="about" className="scroll-mt-28 bg-white py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <img
                  src="/hero-graduation.jpg?v=4"
                  alt="Dr. Sarah Mahmood in doctoral graduation regalia"
                  className="w-full aspect-[3/4] object-cover object-center rounded-2xl shadow-[0_24px_50px_-28px_rgba(0,0,0,0.55)]"
                />
                <img
                  src="/blog-hero.jpg"
                  alt="Pharmacy compounding cleanroom"
                  className="w-full aspect-[3/4] object-cover rounded-2xl mt-8 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.55)]"
                />
              </div>
              <div>
                <p className="eyebrow mb-3">Meet Dr. Sarah Mahmood</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-4">
                  Built from the path I actually walked
                </h2>
                <div className="space-y-4 text-midnight-500 text-base sm:text-lg leading-relaxed">
                  <p>
                    I&apos;m Dr. Sarah Mahmood, PharmD, RPh, the Traveling PharmD behind @pharmacytoks. I built PharmacyGuides because pharmacy school, boards, and career pivots are a lot, and I wanted clearer tools for the people living it.
                  </p>
                  <p>
                    PharmacyGuides is that bridge: from student overwhelm to systems that work, and from traditional pharmacy to Medical Affairs. High-yield study guides for pharmacy school, free career resources, and coaching when you&apos;re ready for the next step.
                  </p>
                </div>
                <blockquote className="pull-quote mt-6 not-italic">
                  <span className="italic">
                    “I want you confident, strategic, and done apologizing for wanting more.”
                  </span>
                  <footer className="mt-2 text-sm font-medium text-accent-700">
                    - Dr. Sarah Mahmood
                  </footer>
                </blockquote>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="https://www.tiktok.com/@pharmacytoks" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    TikTok
                  </a>
                  <a href="https://www.instagram.com/pharmacytoks" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Instagram
                  </a>
                  <a href="https://www.linkedin.com/in/sarah214/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FeaturedBundle />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="lux-card overflow-hidden grid grid-cols-1 md:grid-cols-[220px_1fr]">
              <div className="relative min-h-[180px] md:min-h-full">
                <img
                  src="/blog-appe-preview.jpg"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/50" aria-hidden />
              </div>
              <div className="p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  <p className="eyebrow mb-3">From the journey</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-3">
                    Read the blog
                  </h2>
                  <p className="text-midnight-500 text-base sm:text-lg max-w-xl leading-relaxed">
                    APPE tips, loan payoff, career lessons, and the retail-to-MSL path: practical posts with personality.
                  </p>
                </div>
                <Link
                  to="/blog"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 shrink-0 px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm hover:bg-teal-400 transition-colors"
                >
                  All posts <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-ivory">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-7">
              <p className="eyebrow mb-2">Get in touch</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-3">
                Have a question?
              </h2>
              <p className="text-midnight-500 text-base sm:text-lg">
                Send a message and I’ll respond at my earliest convenience.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <GeneralQuestionsForm idPrefix="home-question" />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-20 bg-black text-ivory">
        <img
          src="/blog-hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/75" aria-hidden />
        <Reveal>
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-teal-300 mb-4">
              Next chapter
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold mb-4">
              Pick your next move
            </h2>
            <p className="text-ivory/85 mb-8 max-w-xl mx-auto">
              Crush class and boards with the guides, or join the MSL coaching interest list when you&apos;re ready to pivot.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/study-guides"
                className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm hover:bg-teal-400 transition-colors"
              >
                Shop Study Guides
              </Link>
              <Link
                to="/msl-coaching"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/40 text-ivory font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Explore MSL Coaching
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
