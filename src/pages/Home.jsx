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
    to: '/study-guides',
    tone: 'bg-dusty-50 hover:bg-dusty-100/80',
    num: 'text-dusty-400',
    arrow: 'text-teal-600',
  },
  {
    n: '02',
    title: 'MSL Coaching',
    to: '/msl-coaching',
    tone: 'bg-sage-50 hover:bg-sage-100/80',
    num: 'text-sage-400',
    arrow: 'text-teal-600',
  },
  {
    n: '03',
    title: 'Free Resources',
    to: '/free-resources',
    tone: 'bg-accent-50 hover:bg-accent-100/70',
    num: 'text-accent-400',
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
          content="PharmacyGuides by Dr. Sarah Mahmood: high-yield study guides, MSL coaching for pharmacists, and free industry pivot resources."
        />
      </Helmet>

      <Hero />

      <section className="bg-ivory px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {DOORS.map((door, i) => (
            <Reveal key={door.title} delayMs={i * 60}>
              <Link
                to={door.to}
                className={`group flex items-start justify-between gap-4 rounded-2xl ${door.tone} px-5 py-6 sm:px-6 sm:py-7 transition-colors hover:-translate-y-0.5`}
              >
                <div>
                  <p className={`text-sm font-semibold tabular-nums mb-3 ${door.num}`}>{door.n}</p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-midnight">
                    {door.title}
                  </h2>
                </div>
                <span
                  className={`mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${door.arrow}`}
                >
                  <ArrowIcon />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-28 bg-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-start gap-8 sm:gap-10">
              <div className="mx-auto sm:mx-0 flex-shrink-0 w-36 h-36 sm:w-40 sm:h-40">
                <img
                  src="/sarah-headshot.png?v=6"
                  alt="Dr. Sarah Mahmood, PharmD, RPh, founder of PharmacyGuides"
                  className="w-full h-full object-contain"
                  width={160}
                  height={160}
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="eyebrow mb-3">Meet Dr. Sarah Mahmood</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-4">
                  Built from the path I actually walked
                </h2>
                <div className="space-y-4 text-midnight-500 text-base sm:text-lg leading-relaxed max-w-2xl">
                  <p>
                    I&apos;m Dr. Sarah Mahmood, PharmD, RPh, the Traveling PharmD behind @pharmacytoks. I built PharmacyGuides because pharmacy school, boards, and career pivots are a lot, and I wanted clearer tools for the people living it.
                  </p>
                  <p>
                    My path went from clinical pharmacy into an MSL role in industry. That bridge is what this brand is about: high-yield study guides for school and licensure, free career resources, and coaching for pharmacists ready for Medical Affairs.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-3">
                  <a
                    href="https://www.tiktok.com/@pharmacytoks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-midnight-200 text-midnight-700 font-semibold text-sm hover:border-teal-400 hover:text-teal-600 transition-colors"
                  >
                    TikTok
                  </a>
                  <a
                    href="https://www.instagram.com/pharmacytoks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-midnight-200 text-midnight-700 font-semibold text-sm hover:border-teal-400 hover:text-teal-600 transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sarah214/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-midnight-200 text-midnight-700 font-semibold text-sm hover:border-teal-400 hover:text-teal-600 transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FeaturedBundle />

      <section className="relative overflow-hidden py-14 sm:py-20 bg-white">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="eyebrow mb-2">Also on the site</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight">
                  Read the blog
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-sm hover:text-teal-500 transition-colors"
              >
                All posts <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delayMs={60}>
            <p className="text-midnight-500 text-base sm:text-lg max-w-2xl leading-relaxed">
              APPE tips, loan payoff stories, career lessons, and the retail-to-MSL path: practical posts from someone who’s lived them.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-24 bg-ivory">
        <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-8 sm:mb-10">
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

      <section className="py-16 sm:py-20 bg-black text-ivory">
        <Reveal>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              Ready for your next chapter?
            </h2>
            <p className="text-ivory/55 mb-8">
              Study smarter with the guides, or join the MSL coaching interest list when you’re ready to pivot.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/msl-coaching"
                className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm hover:bg-teal-400 transition-colors"
              >
                Explore MSL Coaching
              </Link>
              <Link
                to="/study-guides"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/25 text-ivory font-semibold text-sm hover:bg-white/5 transition-colors"
              >
                Shop Study Guides
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
