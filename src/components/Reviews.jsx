import { useState } from 'react';

const reviews = [
  {
    quote: 'Best fish of our entire trip. The garlic prawns were out of this world — and the staff made us feel like family from the moment we walked in.',
    name: 'Sarah M.',
    origin: 'United Kingdom',
    stars: 5,
  },
  {
    quote: "We came twice in two days. The spicy sauce is absolutely addictive. I'm already planning my next trip to Lagos just to come back here.",
    name: 'Thomas K.',
    origin: 'Germany',
    stars: 5,
  },
  {
    quote: 'Generous portions, insanely fresh seafood, and the most incredible service. The prawn curry was the best I\'ve had outside of Nepal.',
    name: 'Priya R.',
    origin: 'Netherlands',
    stars: 5,
  },
  {
    quote: 'The ocean view + a cold Sagres + the grilled dourada = perfection. Simple, honest food done at the highest level. This place is special.',
    name: 'Marco D.',
    origin: 'Italy',
    stars: 5,
  },
  {
    quote: 'My partner and I celebrated our anniversary here. They remembered, brought a little cake, and the whole evening was magical. Thank you.',
    name: 'Claire B.',
    origin: 'France',
    stars: 5,
  },
  {
    quote: "Discovered this gem on our last day in Lagos. We were devastated we hadn't found it sooner. It's rare to find this level of food and heart in one place.",
    name: 'James & Lucy H.',
    origin: 'Ireland',
    stars: 5,
  },
];

export default function Reviews() {
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="py-28 px-6 bg-ocean relative overflow-hidden">
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 100%, #d4af77 0%, transparent 50%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4 font-medium">
            Love Notes
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">
            What our guests say
          </h2>
          <div className="w-16 h-px bg-gold mx-auto my-6" />
          <div className="flex items-center justify-center gap-3">
            <div className="flex text-gold text-xl">{'★★★★★'}</div>
            <span className="text-beige text-sm">4.8 average · 300+ reviews on Google</span>
          </div>
        </div>

        {/* Featured review */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="review-card p-10 md:p-14 relative">
            {/* Quote mark */}
            <div className="font-serif text-gold/20 text-9xl leading-none absolute top-4 left-8 select-none">
              "
            </div>
            <div className="relative">
              <div className="flex text-gold text-lg mb-6">{'★★★★★'}</div>
              <p className="font-serif italic text-cream text-xl md:text-2xl leading-relaxed mb-8">
                "{reviews[active].quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                  <span className="text-gold font-serif font-bold text-sm">
                    {reviews[active].name[0]}
                  </span>
                </div>
                <div>
                  <div className="text-cream font-medium text-sm">{reviews[active].name}</div>
                  <div className="text-beige text-xs">{reviews[active].origin}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All review dots / mini cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-14">
          {reviews.map((r, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`review-card p-4 text-left transition-all duration-300 cursor-pointer ${
                active === i ? 'border-gold/50 bg-gold/10' : 'hover:border-gold/30'
              }`}
            >
              <div className="flex text-gold text-xs mb-2">{'★★★★★'}</div>
              <p className="text-beige text-xs leading-relaxed line-clamp-3 mb-2">
                "{r.quote.substring(0, 60)}..."
              </p>
              <div className="text-gold text-xs font-medium">{r.name}</div>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-beige mb-6 text-sm">
            Ready to create your own unforgettable meal?
          </p>
          <a href="#reserve" className="btn-gold text-xs no-underline inline-block">
            Reserve Your Table
          </a>
        </div>
      </div>
    </section>
  );
}
