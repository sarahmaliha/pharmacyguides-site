/**
 * Canonical site routes — shared by sitemap generation and prerender.
 * Keep this list in sync with src/App.jsx.
 */
import { BASE_URL } from '../src/site.js'

export { BASE_URL }

export const ROUTES = [
  '/',
  '/study-guides',
  '/msl-coaching',
  '/free-resources',
  '/blog',
  '/blog/top-5-appe-disease-states',
  '/blog/how-i-paid-off-pharmacy-school-loans',
  '/blog/4-career-lessons-id-give-my-younger-self',
  '/blog/retail-pharmacy-to-msl',
]

/** Higher priority for pages that drive sales / primary offers. */
export function routePriority(path) {
  if (path === '/') return '1.0'
  if (path === '/study-guides' || path === '/msl-coaching') return '0.9'
  if (path.startsWith('/blog/')) return '0.7'
  return '0.8'
}
