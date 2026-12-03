import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/msl-coaching', label: 'MSL Coaching' },
  { to: '/study-guides', label: 'Study Guides' },
  { to: '/free-resources', label: 'Free Resources' },
  { to: '/blog', label: 'Blog' },
]

function isActivePath(pathname, to) {
  if (to === '/') return pathname === '/'
  return pathname === to || pathname.startsWith(`${to}/`)
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
      <nav className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center gap-3 sm:gap-5 min-h-[4.5rem] sm:min-h-[5rem] py-2">
          <Link
            to="/"
            className="min-w-0 shrink-0 hover:opacity-90 transition-opacity"
            aria-label="PharmacyGuides by Dr. Sarah Mahmood Home"
          >
            <img
              src="/logo-lockup.png?v=2"
              alt="PharmacyGuides by Dr. Sarah Mahmood"
              className="h-11 sm:h-12 md:h-14 w-auto max-w-[min(100%,280px)] sm:max-w-[320px] object-contain object-left"
              width={320}
              height={96}
            />
          </Link>

          <div className="hidden md:flex flex-1 items-center justify-end gap-0.5 lg:gap-1 min-w-0">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-2.5 lg:px-3.5 py-2 rounded-full text-sm lg:text-[0.95rem] font-medium whitespace-nowrap transition-colors ${
                  isActivePath(location.pathname, to)
                    ? 'text-teal-200 bg-white/10 ring-1 ring-inset ring-teal-400/30'
                    : 'text-ivory/75 hover:text-ivory hover:bg-white/5'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden ml-auto p-2 rounded-lg text-ivory/80 hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-white/10">
            <div className="flex flex-col gap-0.5">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium ${
                    isActivePath(location.pathname, to)
                      ? 'text-teal-200 bg-white/10 ring-1 ring-inset ring-teal-400/30'
                      : 'text-ivory/75 hover:text-ivory hover:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
