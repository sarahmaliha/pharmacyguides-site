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

      <section className="py-12 sm:py-16 bg-ivory border-b border-midnight-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 text-center">
            <p className="eyebrow mb-2">Behind the path</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight">
              Moments from the journey
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-start">
            {[
              {
                src: '/blog-hero.jpg',
                alt: 'Pharmacist compounding in a sterile cleanroom',
                object: 'object-center',
                lift: '',
              },
              {
                src: '/blog-graduation.png',
                alt: 'Dr. Sarah Mahmood, PharmD, RPh in graduation cap and gown',
                object: 'object-[center_20%]',
                lift: 'lg:mt-8',
              },
              {
                src: '/blog-event.jpg?v=4',
                alt: 'Dr. Sarah Mahmood at an industry event',
                object: 'object-[center_30%]',
                lift: '',
              },
              {
                src: '/blog-podcast.jpg',
                alt: 'Dr. Sarah Mahmood recording a podcast for The Next Dose',
                object: 'object-[center_22%]',
                lift: 'lg:mt-8',
              },
            ].map((photo) => (
              <figure
                key={photo.src}
                className={`group relative overflow-hidden rounded-[1.35rem] sm:rounded-[1.6rem] bg-midnight-100 shadow-[0_22px_50px_-28px_rgba(0,0,0,0.5)] ring-1 ring-black/5 ${photo.lift}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.04] ${photo.object}`}
                  width={360}
                  height={480}
                />
              </figure>
            ))}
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
