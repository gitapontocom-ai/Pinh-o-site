export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image via Unsplash */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')`,
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ocean/80 via-ocean/50 to-ocean/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-ocean/40 via-transparent to-ocean/40" />

      {/* Decorative border lines */}
      <div className="absolute top-32 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent hidden lg:block" />
      <div className="absolute bottom-24 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Small eyebrow */}
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-6 font-medium">
          Lagos · Algarve · Portugal
        </p>

        {/* Logo circle large */}
        <div className="w-20 h-20 rounded-full border-2 border-gold/60 flex items-center justify-center mx-auto mb-8 bg-gold/10">
          <span className="font-serif text-gold text-4xl font-bold leading-none">P</span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-cream tracking-tight leading-none mb-4">
          Pinhao
        </h1>

        {/* Tagline */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-12 bg-gold/60" />
          <p className="font-serif italic text-gold text-xl md:text-2xl tracking-wide">
            Portuguese shores. Nepalese fire.
          </p>
          <div className="h-px w-12 bg-gold/60" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="#reserve" className="btn-gold text-sm px-10 py-4 no-underline min-w-[220px] text-center">
            Reserve Your Table
          </a>
          <a href="#menu" className="btn-outline-gold text-sm px-10 py-4 no-underline min-w-[220px] text-center">
            Explore the Menu
          </a>
        </div>

        {/* Trust line */}
        <div className="flex items-center justify-center gap-3 text-sm text-beige">
          <span className="flex items-center gap-1.5">
            <span className="text-gold">★★★★★</span>
            <span>4.8 rating</span>
          </span>
          <span className="text-gold/40">•</span>
          <span>300+ glowing reviews</span>
          <span className="text-gold/40">•</span>
          <span>Ocean-view tables</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-beige/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  );
}
