const menuCategories = [
  {
    icon: '🥗',
    title: 'Starters',
    items: [
      { name: 'Garlic Butter Prawns', price: '€39.50' },
      { name: 'Goat Cheese & Pumpkin Jam', price: '€9.50' },
      { name: 'Prawn Pakora', price: '€11.90' },
      { name: 'Calamari Fritti', price: '€10.50' },
      { name: 'Soup of the Day', price: '€5.50' },
    ],
  },
  {
    icon: '🔥',
    title: 'From the Grill',
    items: [
      { name: 'Grilled Dourada', price: '€15.50' },
      { name: 'Mixed Fish Plate', price: '€22.90' },
      { name: 'Charcoal Octopus', price: '€18.50' },
      { name: 'Grilled Sea Bass', price: '€17.90' },
      { name: 'Tiger Prawns', price: '€24.50' },
    ],
  },
  {
    icon: '🫕',
    title: 'Curries & Cataplana',
    items: [
      { name: 'Prawn Curry', price: '€13.90' },
      { name: 'Lamb Curry', price: '€14.90' },
      { name: 'Seafood Cataplana', price: '€28.50' },
      { name: 'Vegetable Curry', price: '€11.50' },
      { name: 'Chicken Tikka', price: '€13.50' },
    ],
  },
];

export default function MenuTeaser() {
  return (
    <section id="menu" className="py-28 px-6 bg-ocean relative">
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, #d4af77 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4 font-medium">
            The Menu
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">
            Fresh. Bold. Yours.
          </h2>
          <div className="w-16 h-px bg-gold mx-auto my-6" />
          <p className="text-beige max-w-lg mx-auto">
            Every dish tells a story — of the Atlantic, of the Himalayas, and of a family
            that cooks with everything they have.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {menuCategories.map((cat) => (
            <div key={cat.title}>
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gold/20">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-serif text-xl text-gold">{cat.title}</h3>
              </div>

              {/* Items */}
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-4 group">
                    <span className="text-cream text-sm group-hover:text-gold transition-colors duration-200">
                      {item.name}
                    </span>
                    <span className="text-gold font-medium text-sm flex-shrink-0 tabular-nums">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Spice note */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 border border-gold/20 px-8 py-4 bg-gold/5">
            <span className="text-lg">🌶</span>
            <span className="text-beige text-sm">
              <span className="text-gold font-medium">Spice level:</span>{' '}
              Mild · Medium · Fire — just tell us
            </span>
            <span className="text-lg">🌶🌶🌶</span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="#reserve" className="btn-gold text-xs no-underline inline-block mr-4">
            Reserve Your Table
          </a>
          <a
            href="tel:+351282769643"
            className="text-gold text-sm hover:text-gold-light transition-colors duration-300 no-underline"
          >
            Or call us: +351 282 769 643
          </a>
        </div>
      </div>
    </section>
  );
}
