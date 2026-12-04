import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { TESTIMONIALS } from '../data/etsyReviews'

const REVIEW_HOLD_MS = 4500
const FADE_MS = 500

export default function FeaturedBundle() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    let timeoutId = null
    const t = setInterval(() => {
      setIsVisible(false)
      timeoutId = setTimeout(() => {
        setCurrentIndex((i) => (i + 1) % TESTIMONIALS.length)
        setIsVisible(true)
      }, FADE_MS)
    }, FADE_MS + REVIEW_HOLD_MS + FADE_MS)
    return () => {
      clearInterval(t)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  const review = TESTIMONIALS[currentIndex]

  return (
    <section
      id="ultimate-bundle-home"
      className="py-16 sm:py-24 bg-ivory border-y border-midnight-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,280px)_1fr] gap-10 lg:gap-16 items-center">
            <div className="relative mx-auto w-full max-w-[240px] lg:max-w-none">
              <img
                src="/ultimate-bundle-cover.png"
                alt="Ultimate Pharmacy Bundle 2027 Edition cover by Dr. Sarah, PharmacyGuides"
                className="relative w-full rounded-2xl shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] border border-midnight-100 object-cover"
                width={280}
                height={360}
              />
              <p className="relative mt-4 text-center">
                <span className="badge-berry">Bestseller · 2027 Edition</span>
              </p>
            </div>

            <div className="text-center lg:text-left">
              <p className="eyebrow mb-3">Created by Dr. Sarah</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mb-4 leading-tight">
                The Ultimate Pharmacy Bundle
              </h2>
              <p className="text-midnight-500 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-4">
                The bestselling study resource from the Traveling PharmD behind @pharmacytoks: high-yield disease-state one-pagers built for pharmacy school, rotations, and boards.
              </p>
              <p className="text-midnight-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                Organized, concise, and made to make studying feel lighter so you can show up more confident.
              </p>
              <Link
                to="/study-guides#ultimate-bundle"
                className="btn-shimmer inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm sm:text-base shadow-glow hover:bg-teal-400 transition-colors"
              >
                See the Ultimate Bundle
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-12 sm:mt-16 max-w-3xl mx-auto">
            <div className="lux-card px-6 sm:px-10 py-8 sm:py-9 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600/80 mb-4">
                Loved by pharmacy students
              </p>
              <div
                className="min-h-[7rem] flex flex-col justify-center transition-opacity duration-500 ease-in-out"
                style={{ opacity: isVisible ? 1 : 0 }}
                aria-live="polite"
                aria-atomic="true"
              >
                <div className="flex justify-center gap-0.5 mb-3" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <span key={j} className="text-amber-400 text-sm" aria-hidden>
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-midnight-700 italic text-sm sm:text-base leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="mt-3 text-xs sm:text-sm font-medium text-midnight-400">
                  - {review.author}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
