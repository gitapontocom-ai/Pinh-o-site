const photos = [
  {
    src: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=600&q=80',
    alt: 'Ocean view terrace',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    alt: 'Garlic butter prawns',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Restaurant ambiance',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    alt: 'Prawn curry dish',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600&q=80',
    alt: 'Grilled fish',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    alt: 'Grilled octopus',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80',
    alt: 'Candlelit dinner table',
    span: 'col-span-2',
  },
];

export default function Gallery() {
  return (
    <section className="py-28 px-6 bg-ocean-mid relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4 font-medium">
            Atmosphere
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">
            Where every meal becomes a memory
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[220px]">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`gallery-item relative overflow-hidden ${photo.span}`}
              style={{ gridColumn: photo.span.includes('col-span-2') ? 'span 2' : 'span 1',
                       gridRow: photo.span.includes('row-span-2') ? 'span 2' : 'span 1' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="gallery-img"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-cream text-xs tracking-wider uppercase">{photo.alt}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-beige hover:text-gold transition-colors duration-300 no-underline text-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
