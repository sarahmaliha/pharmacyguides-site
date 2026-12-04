/**
 * Shared black page hero for interior pages.
 * Keeps Study Guides / Blog / Free Resources visually aligned with Home.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = 'left',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <section className="bg-black text-ivory">
      <div className={`max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16 lg:py-20 ${alignClass}`}>
        {eyebrow && (
          <p className="text-[0.7rem] sm:text-xs font-semibold uppercase tracking-[0.22em] text-teal-400 mb-5 sm:mb-6">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[2.1rem] sm:text-4xl lg:text-[3.15rem] font-bold text-ivory leading-[1.12] tracking-tight max-w-3xl">
          {title}
        </h1>
        {description && (
          <p
            className={`mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        )}
        {children && <div className={`mt-8 sm:mt-10 ${align === 'center' ? 'flex justify-center' : ''}`}>{children}</div>}
      </div>
    </section>
  )
}
