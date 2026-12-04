import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import InterestListForm from '../components/InterestListForm'

const INSTAGRAM = 'https://www.instagram.com/pharmacytoks'
const TIKTOK = 'https://www.tiktok.com/@pharmacytoks'

const FOR_YOU_IF = [
  'You’re a pharmacist ready to move into Medical Affairs / MSL roles',
  'You’ve been circling industry and want a clear, guided plan',
  'You want 1:1 coaching, not another vague “networking tip” thread',
  'You’re willing to do the work between sessions',
]

const WHAT_YOU_GET = [
  'Personalized strategy for your industry pivot',
  'Support on positioning, applications, and interviews',
  'Accountability and feedback from someone who’s made the leap',
  'A founding cohort experience when enrollment opens',
]

export default function MslCoaching() {
  return (
    <main className="min-h-[60vh] bg-black text-ivory">
      <Helmet>
        <title>MSL Coaching Interest List | PharmacyGuides</title>
        <meta
          name="description"
          content="Join the interest list for 1:1 MSL coaching with Dr. Sarah. For pharmacists ready to pivot into Medical Affairs and industry. Enrollment opens soon."
        />
      </Helmet>

      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 mb-10">
              <div className="mx-auto sm:mx-0 flex-shrink-0 w-36 h-36 sm:w-40 sm:h-40">
                <img
                  src="/sarah-headshot.png?v=6"
                  alt="Dr. Sarah, PharmD, RPh"
                  className="w-full h-full object-contain"
                  width={160}
                  height={160}
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="eyebrow-on-dark mb-3">Coming soon</p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-3">
                  MSL Coaching
                </h1>
                <p className="text-ivory/80 text-base sm:text-lg leading-relaxed">
                  1:1 coaching for pharmacists ready to pivot into Medical Affairs. Interest list and DMs only until launch.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 sm:px-7 sm:py-6 mb-10">
              <p className="text-ivory/75 leading-relaxed">
                I’ve walked the path from clinical and retail into industry as an MSL. This coaching is for pharmacists who are serious about that pivot: not for tutoring, not for job placement, and not open for enrollment yet. Join the list or DM me so you’re first in line when the founding cohort opens.
              </p>
              <p className="mt-3 text-sm font-medium text-teal-300">
                - Dr. Sarah, PharmD, RPh
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <Reveal delayMs={80}>
              <div>
                <h2 className="font-display text-xl font-bold text-ivory mb-4">This is for you if</h2>
                <ul className="space-y-3">
                  {FOR_YOU_IF.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ivory/70 text-sm sm:text-base">
                      <span
                        className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center"
                        aria-hidden
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <div>
                <h2 className="font-display text-xl font-bold text-ivory mb-4">What coaching covers</h2>
                <ul className="space-y-3">
                  {WHAT_YOU_GET.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ivory/70 text-sm sm:text-base">
                      <span
                        className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent-500/20 text-accent-300 flex items-center justify-center"
                        aria-hidden
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={140}>
            <div className="max-w-xl mx-auto mb-10">
              <div className="text-center mb-6">
                <h2 className="font-display text-2xl font-bold text-ivory mb-2">
                  Join the interest list
                </h2>
                <p className="text-ivory/75 text-sm sm:text-base">
                  No enrollment, no pricing on-site yet. You’ll hear from me when the founding cohort opens.
                </p>
              </div>
              <InterestListForm
                idPrefix="msl-coaching"
                subject="MSL Coaching interest list"
                dark
              />
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="text-center border-t border-white/10 pt-10 pb-4">
              <p className="text-ivory/75 text-sm mb-4">Prefer to reach out directly?</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark"
                >
                  DM @pharmacytoks on Instagram
                </a>
                <a
                  href={TIKTOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark"
                >
                  TikTok
                </a>
              </div>
              <p className="mt-6 text-xs text-ivory/40 max-w-lg mx-auto leading-relaxed">
                Coaching and career strategy only: not tutoring, clinical instruction, job placement, recruiting, or medical advice. Independent of any employer or pharmaceutical company. Enrollment is not open yet.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
