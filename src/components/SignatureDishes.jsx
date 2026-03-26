const dishes = [
  {
    name: 'Garlic Butter Prawns',
    price: '€39.50',
    tag: 'Most Loved',
    tagColor: 'bg-gold text-ocean',
    desc: 'Plump Atlantic prawns sizzling in rich garlic butter with a whisper of chilli and fresh parsley. Our most requested dish — order two.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    spice: '🌶',
  },
  {
    name: 'Grilled Dourada',
    price: '€15.50',
    tag: 'Atlantic Fresh',
    tagColor: 'bg-ocean-light border border-gold/30 text-gold',
    desc: 'Golden sea bream caught fresh this morning, grilled over charcoal and finished with lemon, olive oil, and Himalayan herbs. Simple. Perfect.',
    img: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600&q=80',
    spice: null,
  },
  {
    name: 'Prawn Curry',
    price: '€13.90',
    tag: 'Choose Your Fire',
    tagColor: 'bg-ocean-light border border-gold/30 text-gold',
    desc: 'Creamy Nepalese-style curry with sweet Atlantic prawns, coconut milk, tomatoes and our signature spice blend. Mild to fire — your call.',
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    spice: '🌶🌶',
  },
];

export default function SignatureDishes() {
  return (
    <section className="py-28 px-6 bg-ocean-mid relative overflow-hidden">
      {/* bg accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4 font-medium">
            Signature Dishes
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">
            Our guests never leave without these
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="card-lift bg-ocean border border-gold/10 overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/20 to-transparent" />

                {/* Tag */}
                <div className={`absolute top-4 left-4 text-xs font-semibold tracking-wider uppercase px-3 py-1.5 ${dish.tagColor}`}>
                  {dish.tag}
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 font-serif text-gold text-2xl font-medium">
                  {dish.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-serif text-xl text-cream">{dish.name}</h3>
                  {dish.spice && <span className="text-base flex-shrink-0">{dish.spice}</span>}
                </div>
                <p className="text-beige text-sm leading-relaxed mb-6">{dish.desc}</p>
                <a
                  href="#reserve"
                  className="text-gold text-xs tracking-widest uppercase font-semibold hover:text-gold-light transition-colors duration-300 no-underline flex items-center gap-2 group"
                >
                  Reserve to taste
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a href="#menu" className="btn-outline-gold text-xs no-underline inline-block">
            See Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
