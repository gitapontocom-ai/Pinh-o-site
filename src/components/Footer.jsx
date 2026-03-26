export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ocean border-t border-gold/15 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center bg-gold/10">
                <span className="font-serif text-gold text-2xl font-bold leading-none">P</span>
              </div>
              <span className="font-serif text-cream text-2xl">Pinhao</span>
            </div>
            <p className="font-serif italic text-gold/80 text-sm mb-5">
              Portuguese shores. Nepalese fire.
            </p>
            <p className="text-beige text-xs leading-relaxed">
              Family-owned restaurant in the heart of Lagos, bringing the Atlantic and the Himalayas to your table.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6 font-medium">
              Contact
            </h4>
            <ul className="space-y-3 text-beige text-sm">
              <li>
                <a
                  href="tel:+351282769643"
                  className="hover:text-gold transition-colors duration-300 no-underline flex items-center gap-2"
                >
                  <span className="text-gold/60">✆</span>
                  +351 282 769 643
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold/60 flex-shrink-0 mt-0.5">📍</span>
                <span>Rua do Porto de Mós, Lagos<br />8600, Algarve, Portugal</span>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors duration-300 no-underline flex items-center gap-2"
                >
                  <span className="text-gold/60">◉</span>
                  @pinhao.lagos
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6 font-medium">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between gap-6">
                <span className="text-beige">Every Day</span>
                <span className="text-cream font-medium tabular-nums">11:00 – 00:00</span>
              </li>
              <li className="text-beige/60 text-xs mt-2">
                Kitchen closes at 23:00<br />
                Bar open until midnight
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-gold/15">
              <p className="text-beige text-xs mb-3">Reservations recommended</p>
              <a href="#reserve" className="btn-gold text-xs py-3 px-6 no-underline inline-block">
                Reserve Now
              </a>
            </div>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6 font-medium">
              Find Us
            </h4>
            <div className="aspect-video overflow-hidden border border-gold/20">
              <iframe
                title="Pinhao Lagos Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.827!2d-8.6756!3d37.0993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ac4a7ba7e4041%3A0x7d4c5b59e9e6cdaa!2sLagos%2C%20Portugal!5e0!3m2!1sen!2sus!4v1609459200000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8)' }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-beige/50 text-xs">
            © {currentYear} Pinhao Restaurant · Lagos, Algarve · All rights reserved
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-beige/50 hover:text-gold text-xs transition-colors no-underline">
              Privacy Policy
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-beige/50 hover:text-gold transition-colors no-underline"
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
