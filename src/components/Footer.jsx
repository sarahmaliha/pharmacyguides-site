import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-black text-ivory/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <Link to="/" className="flex items-center w-fit hover:opacity-100 transition-opacity opacity-90">
            <img
              src="/logo-lockup.png?v=2"
              alt="PharmacyGuides by Dr. Sarah Mahmood"
              className="h-12 w-auto object-contain object-left"
              width={200}
              height={54}
            />
          </Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/" className="link-underline hover:text-teal-300 transition-colors">Home</Link>
            <Link to="/msl-coaching" className="link-underline hover:text-teal-300 transition-colors">MSL Coaching</Link>
            <Link to="/study-guides" className="link-underline hover:text-teal-300 transition-colors">Study Guides</Link>
            <Link to="/free-resources" className="link-underline hover:text-teal-300 transition-colors">Free Resources</Link>
            <Link to="/blog" className="link-underline hover:text-teal-300 transition-colors">Blog</Link>
            <Link to="/#about" className="link-underline hover:text-teal-300 transition-colors">About</Link>
            <a href="https://www.myrelayed.com/pharmacyguides" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-teal-300 transition-colors">Shop on RelayED</a>
            <a href="https://www.etsy.com/shop/PharmacyGuides" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-teal-300 transition-colors">Shop on Etsy</a>
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-ivory/40">© {new Date().getFullYear()} by PharmacyGuides, LLC</p>
          <div className="flex flex-wrap gap-6 items-center">
            <a href="https://www.tiktok.com/@pharmacytoks" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-teal-300 hover:text-teal-200 transition-colors" aria-label="TikTok">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88 6.24v-7a6.1 6.1 0 0 0 4.94 6.17 4.12 4.12 0 0 0 3.48-1.07V9.4a2.86 2.86 0 0 1 2.2-2.71V6.69z" />
              </svg>
              TikTok
            </a>
            <a href="https://www.instagram.com/pharmacytoks" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-teal-300 hover:text-teal-200 transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Instagram
            </a>
            <a href="https://www.linkedin.com/in/sarah214/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-teal-300 hover:text-teal-200 transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ivory/35">
          PharmacyGuides, LLC is an independent education and career brand. Content and coaching reflect personal views and experience only, are not affiliated with or endorsed by any current or former employer, and do not represent any pharmaceutical company. Not medical advice, tutoring, clinical instruction, or job placement. No confidential or proprietary employer information is shared here.
        </p>
      </div>
    </footer>
  )
}
