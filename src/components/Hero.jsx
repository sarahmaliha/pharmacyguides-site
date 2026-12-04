import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-ivory min-h-[78vh] sm:min-h-[85vh] flex items-end">
      <img
        src="/hero-graduation.jpg?v=4"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
        aria-hidden
      />

      <div className="relative w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-14 sm:pb-20 lg:pb-24">
        <p className="text-[0.7rem] sm:text-xs font-semibold uppercase tracking-[0.28em] text-teal-300 mb-5 sm:mb-6 animate-review-in">
          Dr. Sarah Mahmood · Traveling PharmD
        </p>

        <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.75rem] font-bold text-ivory leading-[1.05] tracking-tight max-w-3xl animate-review-in [animation-delay:80ms] opacity-0 [animation-fill-mode:forwards]">
          Study smarter.{' '}
          <span className="text-teal-300">Pivot with purpose.</span>
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-ivory/85 leading-relaxed max-w-xl animate-review-in [animation-delay:140ms] opacity-0 [animation-fill-mode:forwards]">
          High-yield study guides for pharmacy school, rotations, and boards, plus honest career talk and MSL coaching when you&apos;re ready for what&apos;s next. Built by the PharmD behind @pharmacytoks.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 animate-review-in [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
          <Link
            to="/study-guides"
            className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-teal-500 text-white font-semibold text-sm sm:text-base shadow-glow hover:bg-teal-400 transition-colors"
          >
            Shop Study Guides
          </Link>
          <Link
            to="/msl-coaching"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/40 bg-black/20 backdrop-blur-sm text-ivory font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-white/70 transition-colors"
          >
            Explore MSL Coaching
          </Link>
        </div>
      </div>
    </section>
  )
}
