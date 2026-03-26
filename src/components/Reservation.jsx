import { useState } from 'react';

export default function Reservation() {
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    guests: '',
    phone: '',
    requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const times = [
    '11:00', '12:00', '13:00', '14:00', '15:00',
    '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',
  ];

  return (
    <section id="reserve" className="py-28 px-6 bg-ocean-mid relative overflow-hidden">
      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* BG image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=1200&q=60')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-mid/80 to-ocean/90" />

      <div className="max-w-3xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4 font-medium">
            Reservations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight">
            Reserve your table<br />
            <span className="font-serif italic text-gold">with the view</span>
          </h2>
          <div className="w-16 h-px bg-gold mx-auto my-6" />
          <p className="text-beige text-sm">
            We reply within 2 hours · Limited sea-view tables available
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-20 border border-gold/25 bg-gold/5">
            <div className="text-5xl mb-6">🌊</div>
            <h3 className="font-serif text-3xl text-cream mb-4">Thank you, {form.name}!</h3>
            <p className="text-beige mb-2">Your reservation request has been received.</p>
            <p className="text-beige mb-8">We'll confirm your table within 2 hours at <span className="text-gold">{form.phone}</span>.</p>
            <div className="flex items-center justify-center gap-2 text-gold text-sm font-medium">
              <span>★ See you soon at Pinhao ★</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Name + Phone */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+351 xxx xxx xxx"
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Row 2: Date + Time + Guests */}
            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="form-input"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              <div>
                <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                  Time *
                </label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                  className="form-input appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select time</option>
                  {times.map((t) => (
                    <option key={t} value={t} style={{ background: '#0a1f1f' }}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                  Guests *
                </label>
                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  required
                  className="form-input appearance-none cursor-pointer"
                >
                  <option value="" disabled>How many?</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((n) => (
                    <option key={n} value={n} style={{ background: '#0a1f1f' }}>
                      {n} {n === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Special requests */}
            <div>
              <label className="block text-beige text-xs tracking-widest uppercase mb-2">
                Special Requests
              </label>
              <textarea
                name="requests"
                value={form.requests}
                onChange={handleChange}
                rows={3}
                placeholder="Spice level, dietary requirements, birthday celebration, sea-view table request..."
                className="form-input resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" className="btn-gold w-full text-sm py-5 tracking-[0.2em]">
                Confirm My Reservation
              </button>
            </div>

            {/* Trust line */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-beige text-xs pt-2">
              <span className="flex items-center gap-2">
                <span className="text-gold">✓</span> We reply within 2 hours
              </span>
              <span className="hidden sm:block text-gold/30">•</span>
              <span className="flex items-center gap-2">
                <span className="text-gold">✓</span> Limited sea-view tables
              </span>
              <span className="hidden sm:block text-gold/30">•</span>
              <a href="tel:+351282769643" className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors no-underline">
                <span>✆</span> +351 282 769 643
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
