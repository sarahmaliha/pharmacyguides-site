import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="bg-black text-ivory">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <p className="text-[0.7rem] sm:text-xs font-semibold uppercase tracking-[0.22em] text-teal-400 mb-6 sm:mb-8 animate-review-in">
          Education · Career Development · Empowerment
        </p>

        <h1 className="font-display text-[2.35rem] sm:text-5xl lg:text-[3.5rem] font-bold text-ivory leading-[1.12] tracking-tight max-w-3xl animate-review-in [animation-delay:80ms] opacity-0 [animation-fill-mode:forwards]">
          Study smarter.{' '}
          <span className="text-ivory/90">Pivot with purpose.</span>
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-ivory/55 leading-relaxed max-w-xl animate-review-in [animation-delay:140ms] opacity-0 [animation-fill-mode:forwards]">
          Resources and guidance to help you recognize your worth and build a career you love: study guides, MSL coaching, and free tools from Dr. Sarah.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 animate-review-in [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
          <Link
            to="/msl-coaching"
            className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm sm:text-base shadow-glow hover:bg-teal-400 transition-colors"
          >
            Explore MSL Coaching
          </Link>
          <Link
            to="/study-guides"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/25 bg-transparent text-ivory font-semibold text-sm sm:text-base hover:bg-white/5 hover:border-white/40 transition-colors"
          >
            Shop Study Guides
          </Link>
        </div>
      </div>
    </section>
  )
}
