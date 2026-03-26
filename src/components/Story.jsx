export default function Story() {
  const highlights = [
    {
      icon: '★',
      label: '5-Star Reviews',
      desc: 'Consistently loved by travellers from around the world',
    },
    {
      icon: '🐟',
      label: 'Fresh Daily',
      desc: 'Seafood straight from the Atlantic, selected every morning',
    },
    {
      icon: '🌶',
      label: 'Spice Your Way',
      desc: 'Mild, medium, or fire — your dish, your heat',
    },
  ];

  return (
    <section id="story" className="py-28 px-6 bg-ocean relative overflow-hidden">
      {/* Subtle bg texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #d4af77 0%, transparent 50%), radial-gradient(circle at 80% 20%, #d4af77 0%, transparent 40%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Text column */}
          <div>
            <p className="text-gold text-xs tracking-[0.35em] uppercase mb-5 font-medium">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight mb-6">
              A hidden gem where the Atlantic meets the Himalayas
            </h2>
            <div className="w-14 h-px bg-gold mb-8" />
            <p className="text-beige leading-relaxed text-lg mb-6">
              Pinhao was born from love — love for the ocean, for bold flavours, and for the kind of
              hospitality that makes strangers feel like family. Our Nepalese family came to the
              Algarve and fell in love with its wild coastline and extraordinary seafood.
            </p>
            <p className="text-beige leading-relaxed mb-10">
              Every morning we select the freshest catch from the Atlantic. Then our kitchen
              transforms it with secret Himalayan spice blends passed down through generations —
              creating something entirely our own. Portuguese soul with Nepalese fire. You won't
              find it anywhere else.
            </p>

            {/* Highlight boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="border border-gold/20 bg-gold/5 p-5 hover:border-gold/40 hover:bg-gold/10 transition-all duration-300"
                >
                  <div className="text-2xl mb-3">{h.icon}</div>
                  <div className="text-gold font-semibold text-sm mb-1">{h.label}</div>
                  <div className="text-beige text-xs leading-relaxed">{h.desc}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#reserve" className="btn-gold text-xs no-underline inline-block">
                Book Your Table
              </a>
            </div>
          </div>

          {/* Image column */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Pinhao restaurant interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-ocean border border-gold/30 p-6 shadow-2xl">
              <div className="text-gold font-serif text-5xl font-bold leading-none">300+</div>
              <div className="text-beige text-sm mt-1">5-Star Reviews</div>
            </div>

            {/* Gold frame accent */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border border-gold/20 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
