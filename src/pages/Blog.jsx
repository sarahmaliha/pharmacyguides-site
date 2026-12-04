import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { blogPosts } from '../data/blogPosts'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function Blog() {
  return (
    <main className="min-h-[60vh]">
      <Helmet>
        <title>Blog | PharmacyGuides LLC</title>
        <meta
          name="description"
          content="Real talk on pharmacy school, APPEs, residency, retail, management, and industry - plus why your path doesn’t have to be linear. From Dr. Sarah at PharmacyGuides."
        />
      </Helmet>

      <PageHero
        eyebrow="Blog · Real talk from the path"
        title="The path isn’t always linear"
        description="I’ve been through pharmacy school, APPEs, residency, retail, management, and industry, and I’m still rewriting what “the right path” looks like. Honest notes from the journey, coming soon with more."
      />

      <section className="py-10 sm:py-12 bg-ivory border-b border-midnight-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[420px] sm:max-w-[520px] gap-4 sm:gap-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-midnight-100 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
              <img
                src="/blog-hero.jpg"
                alt="Pharmacist compounding in a sterile cleanroom"
                className="w-full aspect-[3/4] object-cover"
                width={280}
                height={373}
              />
            </div>
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-midnight-100 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
              <img
                src="/blog-graduation.png"
                alt="Dr. Sarah Mahmood, PharmD, RPh in graduation cap and gown"
                className="w-full aspect-[3/4] object-cover"
                width={280}
                height={373}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <p className="eyebrow mb-2">Latest</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight">Posts from the journey</h2>
            <p className="text-midnight-500 mt-2">School, loans, rotations, and the chapters after.</p>
          </div>

          <div className="space-y-5">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delayMs={i * 70}>
                <Link
                  to={post.path}
                  className="group grid grid-cols-1 md:grid-cols-[200px_1fr] gap-0 overflow-hidden lux-card"
                >
                  <div className="relative min-h-[180px] md:min-h-full overflow-hidden bg-midnight-100">
                    {post.image ? (
                      <img
                        src={post.image}
                        alt={post.imageAlt || ''}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-black" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden />
                    <p className="absolute left-4 bottom-4 text-xs font-semibold uppercase tracking-[0.14em] text-ivory">
                      {post.tag || 'Pharmacy'}
                    </p>
                  </div>

                  <div className="p-6 sm:p-8">
                    <time dateTime={post.publishedAt} className="block text-sm text-midnight-400 mb-2">
                      {formatDate(post.publishedAt)}
                    </time>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-midnight mb-3 group-hover:text-teal-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-midnight-500 text-base leading-relaxed mb-5">
                      {post.excerpt || post.description}
                    </p>
                    <span className="inline-flex items-center text-teal-600 font-semibold group-hover:text-teal-500">
                      Read the full post
                      <span className="ml-1 transition-transform group-hover:translate-x-1" aria-hidden>
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
